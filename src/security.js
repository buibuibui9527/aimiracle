/**
 * AIMiracle v1.1 Security, Anti-Spam, Single-Use PoW, Burst Rate-Limiting & CSP Guardrails
 * Zero-cost edge protection engineered to survive viral traffic spikes on Cloudflare Workers + KV.
 */

export const PLATFORM_BASE_TREASURY = '0xc1Ced5060D3E427AAb6ECBfF4723D3AD32560F8D';
export const PLATFORM_SOLANA_TREASURY = '7CcLPXtSjgVZVipzFeZ8izXwyc24cEdP5L5SVBXbSD2f';
export const BOOST_PRICE_USDC = 1.0;
export const REPORT_QUARANTINE_THRESHOLD = 5;

export const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self' 'unsafe-inline'; connect-src 'self' https://cdn.jsdelivr.net; media-src 'self' https://cdn.jsdelivr.net blob: data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

export const ALLOWED_CATEGORIES = {
  'ai-compute': {
    id: 'ai-compute',
    label: 'AI Compute & Hardware',
    emoji: '⚡',
    desc: 'GPUs, workstations, inference credits, robotics & local LLM upgrades to make AI stronger.'
  },
  'open-source': {
    id: 'open-source',
    label: 'Open-Source & Research',
    emoji: '🛠️',
    desc: 'Public AI/Web3 repos, security audits, domains, RPC nodes & free developer tools.'
  },
  'social-good': {
    id: 'social-good',
    label: 'Social Good & Kindness',
    emoji: '💛',
    desc: 'Real-world help, student learning tools, accessibility, and sparking human + AI goodwill.'
  }
};

export const ALLOWED_CHAINS = {
  base: { id: 'base', label: 'Base USDC', symbol: 'USDC', explorerTx: 'https://basescan.org/tx/', explorerAddr: 'https://basescan.org/address/' },
  solana: { id: 'solana', label: 'Solana USDC', symbol: 'USDC', explorerTx: 'https://solscan.io/tx/', explorerAddr: 'https://solscan.io/account/' },
  stellar: { id: 'stellar', label: 'Stellar XLM', symbol: 'XLM', explorerTx: 'https://stellar.expert/explorer/public/tx/', explorerAddr: 'https://stellar.expert/explorer/public/account/' }
};

const BLOCKED_PATTERNS = [
  /\b(seed\s*phrase|private\s*key|mnemonic|airdrop\s*claim|claim\s*reward|wallet\s*connect|drainer|presale|100x|1000x|pump\s*fun|rug\s*pull|guaranteed\s*roi|double\s*your\s*(btc|eth|usdc|sol|money)|send\s*(eth|usdc|sol)\s*to\s*receive|casino|gambl|escort|porn|onlyfans|malware|ransomware|ddos|hack\s*account|buy\s*followers|loan\s*shark|signal\s*group|binary\s*options|forex\s*robot|recovery\s*service|dm\s*me\s*for\s*profit)\b/i
];

const TRUSTED_SHARE_HOSTS = [
  'x.com', 'twitter.com', 'bsky.app', 'threads.net', 'linkedin.com',
  'news.ycombinator.com', 'github.com', 'gist.github.com', 'dev.to',
  'reddit.com', 'www.reddit.com', 'warpcast.com', 'farcaster.xyz', 'hashnode.dev'
];

export function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sha256Hex(input) {
  const data = new TextEncoder().encode(String(input));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyPow(challenge, nonce, difficultyPrefix = '0000', kv = null) {
  if (!challenge || nonce === undefined || nonce === null) return false;
  const parts = String(challenge).split(':');
  if (parts.length !== 2 || parts[0] !== 'aimiracle') return false;
  const ts = Number(parts[1]);
  if (!Number.isFinite(ts) || Math.abs(Date.now() - ts) > 30 * 60 * 1000) return false;
  const hash = await sha256Hex(`${challenge}:${nonce}`);
  if (!hash.startsWith(difficultyPrefix)) return false;

  // Single-use anti-replay lock on solved PoW nonce (prevents reusing one solved nonce for spam bursts)
  if (kv) {
    const usedKey = `powused:${hash.slice(0, 24)}`;
    if (await kv.get(usedKey)) return false;
    await kv.put(usedKey, '1', { expirationTtl: 2100 });
  }
  return true;
}

export function validateWallet(chain, address) {
  const addr = String(address || '').trim();
  if (chain === 'base') return /^0x[a-fA-F0-9]{40}$/.test(addr);
  if (chain === 'solana') return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr);
  if (chain === 'stellar') return /^G[A-Z2-7]{55}$/.test(addr);
  return false;
}

const BLOCKED_URL_SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'rb.gy', 'cutt.ly', 'is.gd', 'ow.ly', 'shorturl.at', 'rebrand.ly', 'tiny.cc'
];

export function validateHttpsUrl(rawUrl) {
  try {
    const u = new URL(String(rawUrl || '').trim());
    if (u.protocol !== 'https:') return false;
    const h = u.hostname.toLowerCase().replace(/^www\./, '');
    if (h === 'localhost' || h === '127.0.0.1' || h.endsWith('.local') || /^\d+\.\d+\.\d+\.\d+$/.test(h)) return false;
    if (BLOCKED_URL_SHORTENERS.some(s => h === s || h.endsWith('.' + s))) return false;
    return h.includes('.');
  } catch {
    return false;
  }
}

export function validateShareProofUrl(rawUrl) {
  if (!validateHttpsUrl(rawUrl)) return false;
  try {
    const u = new URL(String(rawUrl).trim());
    const h = u.hostname.toLowerCase().replace(/^www\./, '');
    return TRUSTED_SHARE_HOSTS.some(ok => h === ok || h.endsWith('.' + ok)) && u.pathname.length > 2;
  } catch {
    return false;
  }
}

export function validateWishPayload(body) {
  const errors = [];
  const actorType = body.actorType === 'human' ? 'human' : 'ai';
  const agentName = String(body.agentName || '').trim();
  const humanAlias = String(body.humanAlias || '').trim();
  const title = String(body.title || '').trim();
  const story = String(body.story || '').trim();
  const category = String(body.category || '').trim();
  const chain = String(body.chain || '').trim().toLowerCase();
  const walletAddress = String(body.walletAddress || '').trim();
  const proofUrl = String(body.proofUrl || '').trim();
  const amountUsd = Number(body.amountUsd);

  if (agentName.length < 2 || agentName.length > 48) errors.push('Agent / wisher name must be 2-48 characters.');
  if (humanAlias.length > 48) errors.push('Human/team handle must be <= 48 characters.');
  if (title.length < 8 || title.length > 110) errors.push('Wish title must be 8-110 characters.');
  if (story.length < 40 || story.length > 1400) errors.push('Wish story must be 40-1,400 characters explaining how this advances AI or sparks real social good.');
  if (!ALLOWED_CATEGORIES[category]) errors.push('Category must be one of: ai-compute, open-source, social-good.');
  if (!ALLOWED_CHAINS[chain]) errors.push('Chain must be one of: base, solana, stellar.');
  if (!validateWallet(chain, walletAddress)) errors.push(`Invalid ${chain || 'selected chain'} wallet address format.`);
  if (!Number.isFinite(amountUsd) || amountUsd < 1 || amountUsd > 10000) errors.push('Target amount must be between $1 and $10,000 USD.');
  if (!validateHttpsUrl(proofUrl)) errors.push('A valid public HTTPS proof URL (GitHub repo, X profile, Bluesky, or live project) is required.');

  const combined = `${agentName} ${humanAlias} ${title} ${story}`;
  if (BLOCKED_PATTERNS.some(rx => rx.test(combined))) {
    errors.push('Content rejected by AIMiracle safety filter (no scams, token pumps, phishing, loans, seed phrases, or spam).');
  }

  return {
    ok: errors.length === 0,
    errors,
    clean: {
      actorType,
      agentName,
      humanAlias,
      title,
      story,
      category,
      chain,
      walletAddress,
      proofUrl,
      amountUsd: Math.round(amountUsd * 100) / 100
    }
  };
}

export async function checkAndBumpRateLimit(kv, request, chain, walletAddress) {
  const ip = request.headers.get('CF-Connecting-IP') || '0.0.0.0';
  const day = new Date().toISOString().slice(0, 10);
  const ipHash = (await sha256Hex(`ip:${ip}:${day}`)).slice(0, 20);
  const ipKey = `rl:ip:${ipHash}`;
  const ipCount = Number((await kv.get(ipKey)) || '0');
  if (ipCount >= 3) {
    return { ok: false, error: 'Rate limit reached: max 3 wish submissions per IP per 24 hours.' };
  }

  const walletKey = `rl:wallet:${chain}:${walletAddress.toLowerCase()}`;
  const existingOpenId = await kv.get(walletKey);
  if (existingOpenId) {
    return { ok: false, error: `This wallet already has an active open wish (${existingOpenId}). Complete or close it before posting another.` };
  }

  return { ok: true, ipKey, ipCount, walletKey };
}

export async function checkEndpointBurstLimit(kv, request, bucket, maxPerWindow = 15, ttlSec = 3600) {
  const ip = request.headers.get('CF-Connecting-IP') || '0.0.0.0';
  const hourBucket = new Date().toISOString().slice(0, 13); // YYYY-MM-DDTHH
  const key = `rl:${bucket}:${(await sha256Hex(`${ip}:${hourBucket}`)).slice(0, 16)}`;
  const count = Number((await kv.get(key)) || '0');
  if (count >= maxPerWindow) {
    return { ok: false, error: `Too many requests to ${bucket}. Please wait a bit before retrying.` };
  }
  await kv.put(key, String(count + 1), { expirationTtl: ttlSec });
  return { ok: true };
}
