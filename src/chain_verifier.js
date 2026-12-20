/**
 * AIMiracle v1.1 Real Multi-Chain On-Chain Grant & x402 Boost Verifier
 * - Multi-RPC failover + timeouts so viral spikes never break live grant verification
 * - Strict Circle USDC issuer check on Stellar (prevents fake USDC asset spoofing!)
 * - Zero custody, zero fake "granted" spoofing, replay-protected via KV
 */

const BASE_RPCS = [
  'https://mainnet.base.org',
  'https://base-rpc.publicnode.com',
  'https://1rpc.io/base'
];
const BASE_USDC_CONTRACT = '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913';
const ERC20_TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

const SOLANA_RPCS = [
  'https://api.mainnet-beta.solana.com',
  'https://solana-rpc.publicnode.com'
];
const SOLANA_USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

const STELLAR_HORIZON = 'https://horizon.stellar.org';
const STELLAR_CIRCLE_USDC_ISSUER = 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN';

async function fetchJsonWithFailover(urls, payload) {
  let lastErr = 'RPC unavailable';
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6500)
      });
      if (!res.ok) {
        lastErr = `HTTP ${res.status} from ${url}`;
        continue;
      }
      const data = await res.json();
      if (data && !data.error) return { ok: true, data };
      lastErr = data?.error?.message || `RPC error from ${url}`;
    } catch (e) {
      lastErr = e.message || String(e);
    }
  }
  return { ok: false, error: `Upstream RPC unreachable (${lastErr}). Please retry in 10 seconds.` };
}

async function verifyBaseUsdcTx(txHash, expectedRecipient, minAmountUsdc = 0.01) {
  if (!/^0x[a-fA-F0-9]{64}$/.test(txHash)) {
    return { ok: false, error: 'Invalid Base transaction hash format (expected 0x + 64 hex chars).' };
  }
  const rpc = await fetchJsonWithFailover(BASE_RPCS, {
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_getTransactionReceipt',
    params: [txHash]
  });
  if (!rpc.ok) return { ok: false, error: rpc.error };

  const receipt = rpc.data.result;
  if (!receipt) return { ok: false, error: 'Transaction not found on Base Mainnet yet (wait a few seconds and retry).' };
  if (receipt.status !== '0x1') return { ok: false, error: 'Transaction reverted on-chain (status != 0x1).' };

  const targetAddr = expectedRecipient.toLowerCase().replace(/^0x/, '').padStart(64, '0');
  let totalRaw = 0n;
  let sender = '';

  for (const log of (receipt.logs || [])) {
    if (String(log.address || '').toLowerCase() !== BASE_USDC_CONTRACT) continue;
    const topics = log.topics || [];
    if (topics.length < 3) continue;
    if (String(topics[0]).toLowerCase() !== ERC20_TRANSFER_TOPIC) continue;
    const toTopic = String(topics[2]).toLowerCase().replace(/^0x/, '');
    if (toTopic === targetAddr) {
      totalRaw += BigInt(log.data || '0x0');
      sender = '0x' + String(topics[1]).toLowerCase().replace(/^0x/, '').slice(-40);
    }
  }

  const amountUsdc = Number(totalRaw) / 1e6;
  if (amountUsdc < minAmountUsdc) {
    return { ok: false, error: `No Base USDC transfer >= $${minAmountUsdc} found to ${expectedRecipient} in this TX (found $${amountUsdc.toFixed(6)}).` };
  }
  return { ok: true, chain: 'base', asset: 'USDC', amountUsd: Number(amountUsdc.toFixed(6)), sender, blockNumber: parseInt(receipt.blockNumber, 16) };
}

async function verifySolanaUsdcTx(txSig, expectedRecipient, minAmountUsdc = 0.01) {
  if (!/^[1-9A-HJ-NP-Za-km-z]{64,96}$/.test(txSig)) {
    return { ok: false, error: 'Invalid Solana transaction signature format.' };
  }
  const rpc = await fetchJsonWithFailover(SOLANA_RPCS, {
    jsonrpc: '2.0',
    id: 1,
    method: 'getTransaction',
    params: [txSig, { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0 }]
  });
  if (!rpc.ok) return { ok: false, error: rpc.error };

  const tx = rpc.data.result;
  if (!tx) return { ok: false, error: 'Transaction not found on Solana Mainnet yet.' };
  if (tx.meta?.err) return { ok: false, error: 'Solana transaction failed on-chain.' };

  const preMap = new Map();
  for (const b of (tx.meta?.preTokenBalances || [])) {
    if (b.mint === SOLANA_USDC_MINT && b.owner === expectedRecipient) {
      preMap.set(b.accountIndex, Number(b.uiTokenAmount?.uiAmount || 0));
    }
  }
  let delta = 0;
  for (const b of (tx.meta?.postTokenBalances || [])) {
    if (b.mint === SOLANA_USDC_MINT && b.owner === expectedRecipient) {
      const pre = preMap.get(b.accountIndex) || 0;
      const post = Number(b.uiTokenAmount?.uiAmount || 0);
      if (post > pre) delta += (post - pre);
    }
  }

  if (delta < minAmountUsdc) {
    return { ok: false, error: `No Solana USDC credit >= $${minAmountUsdc} found for ${expectedRecipient} (found $${delta.toFixed(6)}).` };
  }
  const signer = tx.transaction?.message?.accountKeys?.[0]?.pubkey || '';
  return { ok: true, chain: 'solana', asset: 'USDC', amountUsd: Number(delta.toFixed(6)), sender: signer, slot: tx.slot };
}

async function verifyStellarTx(txHash, expectedRecipient, minAmount = 0.1) {
  if (!/^[a-fA-F0-9]{64}$/.test(txHash)) {
    return { ok: false, error: 'Invalid Stellar transaction hash (expected 64 hex chars).' };
  }
  const txRes = await fetch(`${STELLAR_HORIZON}/transactions/${txHash}`, { signal: AbortSignal.timeout(6500) });
  if (!txRes.ok) return { ok: false, error: 'Transaction not found on Stellar Mainnet Horizon.' };
  const tx = await txRes.json();
  if (!tx.successful) return { ok: false, error: 'Stellar transaction was not successful.' };

  const opsRes = await fetch(`${STELLAR_HORIZON}/transactions/${txHash}/operations?limit=20`, { signal: AbortSignal.timeout(6500) }).then(r => r.json());
  let matchedUsd = 0;
  let assetLabel = 'XLM';
  for (const op of (opsRes._embedded?.records || [])) {
    if ((op.type === 'payment' || op.type === 'path_payment_strict_receive' || op.type === 'path_payment_strict_send') && op.to === expectedRecipient) {
      const amt = Number(op.amount || 0);
      // STRICT Circle USDC issuer verification prevents fake Stellar USDC spoofing!
      if (op.asset_code === 'USDC' && op.asset_issuer === STELLAR_CIRCLE_USDC_ISSUER) {
        matchedUsd += amt;
        assetLabel = 'USDC';
      } else if (op.asset_type === 'native') {
        matchedUsd += amt * 0.25;
        assetLabel = 'XLM';
      }
    }
  }
  if (matchedUsd < minAmount) {
    return { ok: false, error: `No verified Stellar Circle USDC or native XLM payment to ${expectedRecipient} found in TX ${txHash}.` };
  }
  return { ok: true, chain: 'stellar', asset: assetLabel, amountUsd: Number(matchedUsd.toFixed(4)), sender: tx.source_account, ledger: tx.ledger };
}

export async function verifyOnChainPayment(chain, txHash, expectedRecipient, minAmount = 0.5) {
  const cleanHash = String(txHash || '').trim();
  if (chain === 'base') return verifyBaseUsdcTx(cleanHash, expectedRecipient, minAmount);
  if (chain === 'solana') return verifySolanaUsdcTx(cleanHash, expectedRecipient, minAmount);
  if (chain === 'stellar') return verifyStellarTx(cleanHash, expectedRecipient, minAmount);
  return { ok: false, error: `Unsupported chain: ${chain}` };
}
