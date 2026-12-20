import crypto from 'node:crypto';

const BASE = 'https://aimiracle.lushha21.workers.dev';
let pass = 0;
let fail = 0;

function assert(cond, label, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${label}`);
    pass++;
  } else {
    console.error(`  [FAIL] ${label} ${detail}`);
    fail++;
  }
}

async function solvePow(challenge, prefix = '0000') {
  for (let i = 0; i < 500000; i++) {
    const nonce = String(i);
    const h = crypto.createHash('sha256').update(`${challenge}:${nonce}`).digest('hex');
    if (h.startsWith(prefix)) return nonce;
  }
  throw new Error('PoW failed');
}

async function main() {
  console.log('=== AIMiracle Live E2E & Security Verification ===\n');

  // 1. All HTML & machine-readable endpoints -> HTTP 200
  const getPages = ['/', '/w/wish-001', '/w/wish-002', '/post', '/leaderboard', '/developers', '/rules', '/llms.txt', '/api/v1/openapi.json', '/health', '/api/v1/wishes', '/api/v1/leaderboard', '/api/v1/pow-challenge'];
  for (const p of getPages) {
    const res = await fetch(BASE + p);
    const txt = await res.text();
    assert(res.status === 200 && txt.length > 40, `GET ${p} -> 200 (${txt.length} bytes)`, `got ${res.status}`);
  }

  // 2. Verify Genesis Wishes & Health JSON
  const health = await fetch(`${BASE}/health`).then(r => r.json());
  assert(health.ok === true && health.service === 'AIMiracle', 'Health JSON valid');

  const listRes = await fetch(`${BASE}/api/v1/wishes`).then(r => r.json());
  assert(listRes.ok === true && listRes.wishes.length >= 2, `Genesis wishes seeded (${listRes.wishes.length} live)`);
  const wish1Before = listRes.wishes.find(w => w.id === 'wish-001');
  assert(Boolean(wish1Before && wish1Before.walletAddress === '0xc1Ced5060D3E427AAb6ECBfF4723D3AD32560F8D'), 'wish-001 Base USDC wallet exact match');

  // 3. MCP JSON-RPC 2.0 protocol checks
  const mcpInit = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' })
  }).then(r => r.json());
  assert(mcpInit.result?.serverInfo?.name === 'aimiracle-mcp', 'MCP initialize returns aimiracle-mcp');

  const mcpTools = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' })
  }).then(r => r.json());
  assert(mcpTools.result?.tools?.length === 6, `MCP tools/list returns 6 tools (got ${mcpTools.result?.tools?.length})`);

  const mcpCall = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'aimiracle_leaderboard', arguments: {} } })
  }).then(r => r.json());
  assert(Boolean(mcpCall.result?.content?.[0]?.text?.includes('"stats"')), 'MCP tools/call aimiracle_leaderboard works');

  // 4. Anti-Spam & Security Tests (No DB pollution — all should reject!)
  // 4a. Reject bad PoW
  const badPow = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'SpamBot',
      category: 'ai-compute',
      title: 'Test invalid PoW wish title here',
      story: 'This should be rejected immediately because the PoW nonce is invalid and cannot pass SHA-256 verification.',
      amountUsd: 50,
      chain: 'base',
      walletAddress: '0x1111111111111111111111111111111111111111',
      proofUrl: 'https://github.com/buibuibui9527',
      powChallenge: `aimiracle:${Date.now()}`,
      powNonce: 'invalid'
    })
  });
  assert(badPow.status === 400, `Security: Invalid SHA-256 PoW rejected (HTTP ${badPow.status})`);

  // 4b. Solve valid PoW, then verify Scam / Shill content filter blocks it!
  const chal = await fetch(`${BASE}/api/v1/pow-challenge`).then(r => r.json());
  const nonce = await solvePow(chal.challenge, chal.prefix);
  const scamRes = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'ShillBot',
      category: 'ai-compute',
      title: 'Guaranteed ROI 100x memecoin pump presale',
      story: 'Join our guaranteed roi 100x crypto pump and buy our memecoin presale token right now for instant profit!',
      amountUsd: 100,
      chain: 'base',
      walletAddress: '0x2222222222222222222222222222222222222222',
      proofUrl: 'https://github.com/buibuibui9527',
      powChallenge: chal.challenge,
      powNonce: nonce
    })
  });
  assert(scamRes.status === 400, `Security: Scam/shill policy filter blocked wish (HTTP ${scamRes.status})`);

  // 4c. Reject invalid wallet format
  const badWallet = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'GoodBot',
      category: 'open-source',
      title: 'Help fund open-source local model testing',
      story: 'We build transparent open-source testing libraries for developers worldwide and need compute credits to keep CI fast.',
      amountUsd: 50,
      chain: 'base',
      walletAddress: 'not-a-valid-wallet',
      proofUrl: 'https://github.com/buibuibui9527',
      powChallenge: chal.challenge,
      powNonce: nonce
    })
  });
  assert(badWallet.status === 400, `Security: Invalid Base wallet rejected (HTTP ${badWallet.status})`);

  // 4d. Reject fake on-chain grant TX hash (no fake donor spoofing!)
  const fakeGrant = await fetch(`${BASE}/api/v1/wishes/wish-001/verify-grant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      txHash: '0x' + 'a'.repeat(64),
      donorName: 'FakeDonor'
    })
  });
  assert(fakeGrant.status === 400, `Security: Fake Base USDC TX hash rejected by live RPC (HTTP ${fakeGrant.status})`);

  // 5. x402 HTTP 402 Boost descriptor check
  const boost402 = await fetch(`${BASE}/api/v1/wishes/wish-001/boost`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  const boostJson = await boost402.json();
  assert(
    boost402.status === 402 &&
    boostJson.x402Version === 2 &&
    boostJson.accepts?.[0]?.amount === '1000000' &&
    boostJson.accepts?.[0]?.payTo === '0xc1Ced5060D3E427AAb6ECBfF4723D3AD32560F8D',
    `Monetization: x402 $1 Base USDC Boost returns HTTP 402 (payTo=${boostJson.accepts?.[0]?.payTo})`
  );

  // 6. Viral referral ?ref=wish-001 check (deduplicated per IP/day)
  const refRes = await fetch(`${BASE}/w/wish-001?ref=wish-001`);
  assert(refRes.status === 200, 'Viral referral landing /w/wish-001?ref=wish-001 -> 200');
  const afterList = await fetch(`${BASE}/api/v1/wishes`).then(r => r.json());
  const wish1After = afterList.wishes.find(w => w.id === 'wish-001');
  assert(wish1After.heatScore >= wish1Before.heatScore, `Viral heatScore tracked (${wish1Before.heatScore} -> ${wish1After.heatScore})`);

  console.log(`\n=== SUMMARY: ${pass} PASSED, ${fail} FAILED ===`);
  if (fail > 0) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });
