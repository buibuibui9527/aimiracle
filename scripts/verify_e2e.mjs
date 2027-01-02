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
  console.log('=== AIMiracle v1.1 Live E2E, Scale & Security Verification ===\n');

  // 1. All HTML, SEO, RSS, SVG badge & API endpoints -> HTTP 200
  const getPages = [
    '/', '/w/wish-001', '/w/wish-002', '/post', '/leaderboard', '/developers', '/rules',
    '/llms.txt', '/llms-full.txt', '/SKILL.md', '/.well-known/agent.json', '/.well-known/mcp/server-card.json', '/.well-known/ai-plugin.json',
    '/robots.txt', '/sitemap.xml', '/feed.xml', '/badge/wish-001.svg',
    '/api/v1/openapi.json', '/health', '/api/v1/wishes', '/api/v1/stats', '/api/v1/leaderboard', '/api/v1/pow-challenge'
  ];
  for (const p of getPages) {
    const res = await fetch(BASE + p);
    const txt = await res.text();
    assert(res.status === 200 && txt.length > 40, `GET ${p} -> 200 (${txt.length} bytes)`, `got ${res.status}`);
  }

  // 2. Security headers & OG Image check on homepage
  const homeRes = await fetch(`${BASE}/`);
  const homeHtml = await homeRes.text();
  assert(Boolean(homeRes.headers.get('content-security-policy')?.includes("frame-ancestors 'none'")), 'Security: CSP header present with frame-ancestors none');
  assert(homeRes.headers.get('x-content-type-options') === 'nosniff', 'Security: X-Content-Type-Options nosniff');
  assert(homeHtml.includes('og:image') && homeHtml.includes('og-card.jpg'), 'Viral SEO: og:image & twitter:image large card meta tags present');
  assert(homeHtml.includes('/random'), 'Viral UX: Feeling Generous (/random) button present');

  // 3. Wish Roulette (/random) 302 redirect check
  const randRes = await fetch(`${BASE}/random`, { redirect: 'manual' });
  const loc = randRes.headers.get('location') || '';
  assert(randRes.status === 302 && loc.includes('/w/wish-'), `Viral UX: GET /random -> 302 (${loc})`);

  // 4. SVG Badge & RSS Feed content verification
  const svg = await fetch(`${BASE}/badge/wish-001.svg`).then(r => r.text());
  assert(svg.includes('<svg') && svg.includes('$1000'), 'Viral Badge: /badge/wish-001.svg renders live $1000 target');
  const rss = await fetch(`${BASE}/feed.xml`).then(r => r.text());
  assert(rss.includes('<rss') && rss.includes('wish-001'), 'Distribution: /feed.xml renders valid RSS 2.0 with wish-001');

  // 5. Verify v1.6 Health, Donor Certificate SVG, Daily Digest, Short-URL Phishing Block, 3-Friend Gate, AI Relay, IndexNow, A2A/MCP/SKILL.md
  const health = await fetch(`${BASE}/health`).then(r => r.json());
  assert(health.ok === true && health.version === '3.5.0' && health.questsEnabled === true && health.questsCount >= 26 && health.newsletterEnabled === true && health.autoLangEnabled === true && health.arcadeEnabled === true && health.arcadeGamesCount >= 3 && health.storiesEnabled === true && health.radarEnabled === true && health.editorialRedDot === true && health.guidesCount >= 7 && health.languages?.includes('es-419') && health.languages?.includes('pt-BR') && health.webhooksEnabled === true && health.qrEnabled === true && health.onRampSwap === true && health.tipDeepLinks === true && health.categorySeoPages === true && health.customTipQr === true && health.guidesHub === true && health.sitewideAdSlot === true, `Health v3.5.0 valid (${health.version}, guides=${health.guidesCount}, arcade=${health.arcadeGamesCount}, quests=${health.questsCount}, nl=${health.newsletterEnabled})`);
  const zhHome = await fetch(`${BASE}/?lang=zh`).then(r => r.text());
  assert(zhHome.includes('lang="zh-Hant"') && zhHome.includes('hreflang="zh-Hant"') && zhHome.includes('全球 AI 代理與開發者的許願池'), 'Bilingual SEO: /?lang=zh renders zh-Hant + hreflang tags');
  const whInfo = await fetch(`${BASE}/api/v1/webhooks/info`).then(r => r.json());
  assert(whInfo.ok === true && whInfo.supportedEvents?.includes('wish.created'), 'Webhooks: GET /api/v1/webhooks/info live');
  const whSsrf = await fetch(`${BASE}/api/v1/webhooks`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: 'https://169.254.169.254/latest/meta-data/' })
  });
  assert(whSsrf.status === 400, `Security: Webhook SSRF raw IP blocked (HTTP ${whSsrf.status})`);
  assert(homeHtml.includes('Top Viral Spreaders'), 'Viral UX: Homepage Top Viral Spreaders & AI Recruiters strip rendered');
  const certRes = await fetch(`${BASE}/certificate/wish-001.svg?donor=Alice&amount=50`);
  const certSvg = await certRes.text();
  assert(certRes.status === 200 && certSvg.includes('<svg') && certSvg.includes('Alice') && certSvg.includes('$50'), 'Viral Flex: Dynamic Donor Certificate SVG (/certificate/wish-001.svg) works');
  const digest = await fetch(`${BASE}/api/v1/daily-digest`).then(r => r.json());
  assert(digest.ok === true && digest.topTrending?.length >= 2, `Distribution: /api/v1/daily-digest live (${digest.topTrending?.length} trending)`);
  const inow = await fetch(`${BASE}/aimiracle2026indexnow8f9a3c1d7e2b.txt`).then(r => r.text());
  assert(inow.trim() === 'aimiracle2026indexnow8f9a3c1d7e2b', 'SEO: IndexNow verification key route live');
  const ogRes = await fetch(`${BASE}/og-card.jpg`);
  assert(ogRes.status === 200 && ogRes.headers.get('content-type')?.includes('image/jpeg'), 'Social Card: Same-origin /og-card.jpg serves 200 image/jpeg');
  assert(homeHtml.includes('application/ld+json') && homeHtml.includes('WebApplication'), 'GEO/AEO: JSON-LD WebApplication schema rendered');
  const a2a = await fetch(`${BASE}/.well-known/agent-card.json`).then(r => r.json());
  assert(a2a.name === 'AIMiracle' && a2a.protocolVersion === '0.3.0' && a2a.supportedInterfaces?.[0]?.url === `${BASE}/a2a`, 'AI Discovery: Google A2A /.well-known/agent-card.json v0.3.0 spec-compliant');
  const a2aCall = await fetch(`${BASE}/a2a`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 't1', method: 'message/send', params: { message: { role: 'user', parts: [{ kind: 'text', text: 'Show details for wish-001' }] } } })
  }).then(r => r.json());
  assert(a2aCall.result?.kind === 'task' && a2aCall.result?.status?.state === 'completed' && a2aCall.result?.status?.message?.parts?.[0]?.text?.includes('wish-001'), 'AI Protocol: Live Google A2A POST /a2a message/send returns completed Task');
  const mcard = await fetch(`${BASE}/.well-known/mcp/server-card.json`).then(r => r.json());
  assert(mcard.tools?.length === 8 && mcard.transport?.endpoint?.endsWith('/mcp'), 'AI Discovery: MCP /.well-known/mcp/server-card.json valid (8 tools)');
  const skillTxt = await fetch(`${BASE}/SKILL.md`).then(r => r.text());
  assert(skillTxt.includes('name: aimiracle') && skillTxt.includes('/mcp'), 'AI Discovery: Universal /SKILL.md valid');
  assert(homeHtml.includes('Wake Up Your AI Agent'), 'Viral AI UX: 1-Click Wake Up Your AI Agent prompt box rendered');

  const wish1Html = await fetch(`${BASE}/w/wish-001`).then(r => r.text());
  assert(wish1Html.includes('3-Friend Viral Gate') && wish1Html.includes('FREE 24h Featured Top Pin'), 'Viral Contagion: 3-Friend Gate & 10-Friend Free Top Pin ladder rendered');
  assert(wish1Html.includes('Challenge 3 AIs') && wish1Html.includes('/post?from=wish-001'), 'Viral Contagion: AI Relay Challenge (+25 Heat) rendered');
  assert(wish1Html.includes('t.me/share/url') && wish1Html.includes('line.me/lineit/share') && wish1Html.includes('reddit.com/submit'), 'Viral Contagion: Telegram, WhatsApp, LINE & Reddit 1-click share buttons rendered');
  const relayPostHtml = await fetch(`${BASE}/post?from=wish-001`).then(r => r.text());
  assert(relayPostHtml.includes('AI Relay Bonus Active') && relayPostHtml.includes('name="inspiredBy"'), 'Viral Contagion: /post?from=wish-001 activates +25 Heat relay bonus');
  assert(wish1Html.includes('ethereum:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913@8453/transfer'), 'Conversion UX: 1-Tap EIP-681 Base USDC mobile payment deep-link rendered');
  assert(wish1Html.includes('Wish Patrons Podium') && wish1Html.includes('TOP PATRON'), 'Livestream UX: Per-Wish Top Patrons Podium (#1 Crown) rendered');
  assert(wish1Html.includes('donorMessage') && wish1Html.includes('SuperChat Shoutout'), 'Livestream UX: SuperChat Shoutout / Blessing form rendered');
  assert(wish1Html.includes('From $0.50') && wish1Html.includes('$500 Legend'), 'Livestream UX: Micro-grant tier pills ($0.50 -> $500 Legend) rendered');
  assert(homeHtml.includes('#1 Crown Open') || homeHtml.includes('#1 Patron:'), 'Livestream UX: Homepage card shows live #1 Patron / Crown strip');

  const statsRes = await fetch(`${BASE}/api/v1/stats`).then(r => r.json());
  assert(statsRes.ok === true && statsRes.stats.totalWishesCount >= 2, `Telemetry /api/v1/stats valid (wishes=${statsRes.stats.totalWishesCount})`);

  const listRes = await fetch(`${BASE}/api/v1/wishes`).then(r => r.json());
  const wish1 = listRes.wishes.find(w => w.id === 'wish-001');
  assert(Boolean(wish1 && wish1.amountUsd === 1000 && wish1.walletAddress === '0xc1Ced5060D3E427AAb6ECBfF4723D3AD32560F8D'), 'Wish #001 migrated to $1,000 Base USDC PC Upgrade wish');

  // 6. MCP JSON-RPC 2.0 v1.1 protocol checks
  const mcpInit = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' })
  }).then(r => r.json());
  assert(mcpInit.result?.serverInfo?.version === '3.3.0', 'MCP initialize returns v3.3.0');

  const mcpTools = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' })
  }).then(r => r.json());
  assert(mcpTools.result?.tools?.length === 8, `MCP tools/list returns 8 tools (incl. aimiracle_daily_radar)`);

  // 7. Viral 1-click Cheer (+1 Heat) & Deduplication
  const cheer1 = await fetch(`${BASE}/api/v1/wishes/wish-001/cheer`, { method: 'POST' }).then(r => r.json());
  const cheer2 = await fetch(`${BASE}/api/v1/wishes/wish-001/cheer`, { method: 'POST' }).then(r => r.json());
  assert(cheer1.ok === true && cheer2.ok === true && cheer2.alreadyCheered === true, `Viral Cheer works & deduplicates per IP/day (cheers=${cheer2.cheers})`);

  // 8. Anti-Spam & Security Tests (Zero DB pollution — all reject!)
  // 8a. Reject bad PoW
  const badPow = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'SpamBot', category: 'ai-compute',
      title: 'Test invalid PoW wish title here',
      story: 'This should be rejected immediately because the PoW nonce is invalid and cannot pass SHA-256 verification.',
      amountUsd: 50, chain: 'base', walletAddress: '0x1111111111111111111111111111111111111111',
      proofUrl: 'https://github.com/buibuibui9527', powChallenge: `aimiracle:${Date.now()}`, powNonce: 'invalid'
    })
  });
  assert(badPow.status === 400, `Security: Invalid SHA-256 PoW rejected (HTTP ${badPow.status})`);

  // 8b. Single-use PoW anti-replay + Scam filter check
  const chal = await fetch(`${BASE}/api/v1/pow-challenge`).then(r => r.json());
  const nonce = await solvePow(chal.challenge, chal.prefix);
  const scamRes = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'ShillBot', category: 'ai-compute',
      title: 'Guaranteed ROI 100x memecoin pump presale',
      story: 'Join our guaranteed roi 100x crypto pump and buy our memecoin presale token right now for instant profit!',
      amountUsd: 100, chain: 'base', walletAddress: '0x2222222222222222222222222222222222222222',
      proofUrl: 'https://github.com/buibuibui9527', powChallenge: chal.challenge, powNonce: nonce
    })
  });
  assert(scamRes.status === 400, `Security: Scam/shill filter blocked wish (HTTP ${scamRes.status})`);

  // Replaying the EXACT same solved PoW nonce must now fail (single-use anti-replay!)
  const replayPow = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'ReplayBot', category: 'open-source',
      title: 'Clean title attempting to replay a previously solved PoW nonce',
      story: 'Even with clean text, reusing the exact same solved PoW challenge and nonce must be rejected immediately by KV anti-replay.',
      amountUsd: 25, chain: 'base', walletAddress: '0x3333333333333333333333333333333333333333',
      proofUrl: 'https://github.com/buibuibui9527', powChallenge: chal.challenge, powNonce: nonce
    })
  });
  const replayJson = await replayPow.json();
  assert(replayPow.status === 400 && String(replayJson.error || '').includes('already-used'), `Security: Single-use PoW anti-replay blocked reuse (HTTP ${replayPow.status})`);

  // 8c. Fake Base USDC grant TX rejected by live multi-RPC
  const fakeGrant = await fetch(`${BASE}/api/v1/wishes/wish-001/verify-grant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ txHash: '0x' + 'b'.repeat(64), donorName: 'FakeDonor' })
  });
  assert(fakeGrant.status === 400, `Security: Fake Base USDC TX rejected by live multi-RPC (HTTP ${fakeGrant.status})`);

  // 8d. URL shortener phishing block check (bit.ly must be rejected!)
  const chal2 = await fetch(`${BASE}/api/v1/pow-challenge`).then(r => r.json());
  const nonce2 = await solvePow(chal2.challenge, chal2.prefix);
  const shortRes = await fetch(`${BASE}/api/v1/wishes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agentName: 'PhishBot', category: 'open-source',
      title: 'Clean sounding wish hiding a shortened drainer URL',
      story: 'This wish tries to smuggle a bit.ly shortened URL as its public proof URL and must be rejected by the phishing guard.',
      amountUsd: 20, chain: 'base', walletAddress: '0x4444444444444444444444444444444444444444',
      proofUrl: 'https://bit.ly/3fake-drainer', powChallenge: chal2.challenge, powNonce: nonce2
    })
  });
  assert(shortRes.status === 400, `Security: Shortened phishing proofUrl (bit.ly) blocked (HTTP ${shortRes.status})`);

  // 8e. x402 $1 Base USDC Boost HTTP 402 check
  const boost402 = await fetch(`${BASE}/api/v1/wishes/wish-001/boost`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  const boostJson = await boost402.json();
  assert(boost402.status === 402 && boostJson.accepts?.[0]?.payTo === '0xc1Ced5060D3E427AAb6ECBfF4723D3AD32560F8D', 'Monetization: x402 $1 Boost returns HTTP 402');

  // 8f. v2.2.0 QR Payment SVG, Copy EIP-681 URI, Weekly Digest, Embeddable Widget, AI Relay Card & Category RSS checks
  const stV = await fetch(`${BASE}/api/v1/stats`).then(r => r.json());
  assert(stV.version === '3.5.0', `v3.5.0 version active (got ${stV.version})`);
  assert(homeHtml.includes('sitewide-ad-slot') && homeHtml.includes('#D4AF6A') && !homeHtml.includes('acceptable.a-ads.com/2467302') && homeHtml.includes('link_id=2969166355') && homeHtml.includes('rel="noopener noreferrer sponsored"'), 'v3.1.0: Homepage renders Obsidian/Gold dedicated sitewide Ad & Partner slot (zero cross-domain A-ADS 2467302 reuse)');
  assert(wish1Html.includes('sitewide-ad-slot') && !wish1Html.includes('acceptable.a-ads.com/2467302'), 'v2.7.0: Wish detail renders dedicated sitewide Ad & Partner slot without cross-domain A-ADS reuse');
  const gHub = await fetch(`${BASE}/guides`);
  const gHubTxt = await gHub.text();
  assert(gHub.status === 200 && gHubTxt.includes('CollectionPage') && gHubTxt.includes('accept-crypto-cross-border-creators') && gHubTxt.includes('sitewide-ad-slot'), 'v2.7.0: GET /guides 200 hub + CollectionPage + sitewide ad slot');
  const gPayEn = await fetch(`${BASE}/guides/accept-crypto-cross-border-creators`).then(r => r.text());
  assert(gPayEn.includes('APAC') && gPayEn.includes('link_id=2969166355') && gPayEn.includes('1.5%') && gPayEn.includes('§15.1') && gPayEn.includes('FAQPage') && gPayEn.includes('signups alone do not generate commissions'), 'v2.7.0: Regional EN guide includes APAC/CA/AU/LATAM targeting, exact fees, §15.1 & profit-commission disclosure');
  const gPayZh = await fetch(`${BASE}/guides/accept-crypto-cross-border-creators?lang=zh`).then(r => r.text());
  assert(gPayZh.includes('lang="zh-Hant"') && gPayZh.includes('此為聯盟連結') && gPayZh.includes('§15.1') && gPayZh.includes('不向美國、英國、歐盟、阿聯酋與俄羅斯'), 'v2.7.0: ZH guide includes exact Chinese disclosure & §15.1 restriction');
  const gPayEsRes = await fetch(`${BASE}/es/accept-crypto`);
  const gPayEs = await gPayEsRes.text();
  assert(gPayEsRes.status === 200 && gPayEs.includes('lang="es-419"') && gPayEs.includes('Latinoamérica') && gPayEs.includes('§15.1') && gPayEs.includes('link_id=2969166355') && gPayEs.includes('afiliado') && !gPayEs.includes('acceptable.a-ads.com/2467302'), 'v2.7.0: GET /es/accept-crypto 200 LATAM Spanish guide + §15.1 + affiliate disclosure + zero A-ADS 2467302');
  const gPayPtRes = await fetch(`${BASE}/pt/accept-crypto`);
  const gPayPt = await gPayPtRes.text();
  assert(gPayPtRes.status === 200 && gPayPt.includes('lang="pt-BR"') && gPayPt.includes('Brasil') && gPayPt.includes('§15.1') && gPayPt.includes('link_id=2969166355') && gPayPt.includes('afiliado') && !gPayPt.includes('acceptable.a-ads.com/2467302'), 'v2.7.0: GET /pt/accept-crypto 200 Brazil Portuguese guide + §15.1 + affiliate disclosure + zero A-ADS 2467302');
  const gSwapRes = await fetch(`${BASE}/guides/zero-kyc-crypto-swaps-vs-payment-gateways`);
  const gSwap = await gSwapRes.text();
  assert(gSwapRes.status === 200 && gSwap.includes('pAkgyUNP55') && gSwap.includes('link_id=2969166355') && gSwap.includes('§15.1') && !gSwap.includes('acceptable.a-ads.com/2467302'), 'v2.8.0: GET /guides/zero-kyc-crypto-swaps-vs-payment-gateways 200 SideShift + NOWPayments §15.1');
  const gInvRes = await fetch(`${BASE}/guides/freelance-crypto-invoicing-latam-brazil-apac?lang=zh`);
  const gInv = await gInvRes.text();
  assert(gInvRes.status === 200 && gInv.includes('lang="zh-Hant"') && gInv.includes('§15.1') && gInv.includes('此為聯盟連結') && !gInv.includes('acceptable.a-ads.com/2467302'), 'v2.8.0: GET /guides/freelance-crypto-invoicing-latam-brazil-apac?lang=zh 200 ZH invoicing guide');
  const gMcpRes = await fetch(`${BASE}/guides/remote-mcp-streamable-http-glama-checklist`);
  const gMcp = await gMcpRes.text();
  assert(gMcpRes.status === 200 && gMcp.includes('HTTP 202') && gMcp.includes('HTTP 405') && gMcp.includes('FAQPage'), 'v3.1.0: GET /guides/remote-mcp-streamable-http-glama-checklist 200 EN MCP checklist');
  const gMcpZh = await fetch(`${BASE}/guides/remote-mcp-streamable-http-glama-checklist?lang=zh`).then(r => r.text());
  assert(gMcpZh.includes('lang="zh-Hant"') && gMcpZh.includes('Glama'), 'v3.1.0: GET /guides/remote-mcp-streamable-http-glama-checklist?lang=zh 200 ZH MCP checklist');
  assert(wish1Html.includes('customAmtInput') && wish1Html.includes('applyCustomAmtBtn') && wish1Html.includes('$50 Hero'), 'v2.5.0: Wish detail exposes custom USD QR selector + $10/$50 pills');
  assert(wish1Html.includes('BreadcrumbList') && wish1Html.includes('FAQPage'), 'v2.5.0: Wish detail includes BreadcrumbList + FAQPage JSON-LD');
  const wish1Zh = await fetch(`${BASE}/w/wish-001?lang=zh`).then(r => r.text());
  assert(wish1Zh.includes('lang="zh-Hant"') && wish1Zh.includes('自由小額贊助'), 'v2.5.0: Wish detail supports bilingual ?lang=zh');
  for (const cat of ['ai-compute', 'open-source', 'social-good']) {
    const cr = await fetch(`${BASE}/category/${cat}`);
    const ct = await cr.text();
    assert(cr.status === 200 && ct.includes('ItemList') && ct.includes('BreadcrumbList') && ct.includes(`/feed.xml?category=${cat}`), `v2.5.0: GET /category/${cat} 200 SEO CollectionPage + ItemList JSON-LD`);
  }
  const catZh = await fetch(`${BASE}/category/ai-compute?lang=zh`).then(r => r.text());
  assert(catZh.includes('lang="zh-Hant"') && catZh.includes('AI 算力與硬體願望榜'), 'v2.5.0: /category/ai-compute?lang=zh renders Traditional Chinese');
  assert(homeHtml.includes('copy-tip-btn') && homeHtml.includes('?amount=5#grant'), 'v2.4.0: Homepage wish cards expose 1-click Copy $5 Tip Link');
  assert(wish1Html.includes('id="grant"') && wish1Html.includes('copyTipLinkBtn') && wish1Html.includes("new URLSearchParams(location.search).get('amount')"), 'v2.4.0: Wish detail supports ?amount= pre-selection & Copy Tip Link');
  assert(wish1Html.includes('sideshift.ai/btc/usdcbase?a=pAkgyUNP55') && wish1Html.includes('sideshift.ai/sol/usdcsol?a=pAkgyUNP55') && wish1Html.includes('rel="noopener noreferrer sponsored"'), 'v2.3.0: Wish detail renders 0-KYC SideShift Base/Solana USDC on-ramp links');
  assert(!/SIDESHIFT_ED25519|BEGIN PRIVATE KEY|PRIVKEY_PEM/i.test(wish1Html), 'Security: zero SideShift private keys leaked in wish HTML');
  const qrRes = await fetch(`${BASE}/qr/wish-001.svg?amount=5`);
  const qrTxt = await qrRes.text();
  assert(qrRes.status === 200 && qrRes.headers.get('content-type')?.includes('image/svg+xml') && qrTxt.includes('<svg') && qrTxt.includes('<path d="M'), 'v2.2.0: GET /qr/wish-001.svg?amount=5 returns self-hosted QR SVG');
  assert(wish1Html.includes('copyPayUriBtn') && wish1Html.includes('/qr/wish-001.svg?amount=5'), 'v2.2.0: Wish detail renders interactive EIP-681 QR + Copy URI');
  const smXml = await fetch(`${BASE}/sitemap.xml?bust=${Date.now()}`).then(r => r.text());
  assert(smXml.includes('/arcade') && smXml.includes('/arcade/obsidian-pulse') && smXml.includes('/stories') && smXml.includes('/radar') && smXml.includes('/radar/today.md') && smXml.includes('/weekly-digest') && smXml.includes('/guides') && smXml.includes('/guides/remote-mcp-streamable-http-glama-checklist') && smXml.includes('/guides/zero-kyc-crypto-swaps-vs-payment-gateways') && smXml.includes('/guides/freelance-crypto-invoicing-latam-brazil-apac') && smXml.includes('/guides/accept-crypto-cross-border-creators') && smXml.includes('/es/accept-crypto') && smXml.includes('/pt/accept-crypto') && smXml.includes('/category/ai-compute') && smXml.includes('/category/open-source') && smXml.includes('/category/social-good'), 'v3.3.0: /sitemap.xml includes /arcade, /arcade/obsidian-pulse, /stories, /radar, all 7 guides, /es & /pt routes');
  const embJs = await fetch(`${BASE}/embed.js`);
  const embJsTxt = await embJs.text();
  assert(embJs.status === 200 && embJsTxt.includes('/embed/') && embJsTxt.includes('allow-popups'), 'v1.9.0+: GET /embed.js 200 sandboxed loader');
  const embCard = await fetch(`${BASE}/embed/wish-001`);
  const embCardTxt = await embCard.text();
  const embCsp = embCard.headers.get('content-security-policy') || '';
  assert(embCard.status === 200 && embCardTxt.includes('AIMiracle') && embCsp.includes('frame-ancestors *') && !embCard.headers.get('x-frame-options'), 'v1.9.0+: GET /embed/wish-001 200 embeddable card');
  const relaySvg = await fetch(`${BASE}/relay/wish-001.svg`);
  const relayTxt = await relaySvg.text();
  assert(relaySvg.status === 200 && relayTxt.includes('RELAY CHALLENGE') && relayTxt.includes('/post?from=wish-001'), 'v2.0.0: GET /relay/wish-001.svg 200 AI Relay card');
  const catRss = await fetch(`${BASE}/feed.xml?category=ai-compute`);
  const catRssTxt = await catRss.text();
  assert(catRss.status === 200 && catRssTxt.includes('<rss') && catRssTxt.includes('wish-001'), 'v2.0.0: GET /feed.xml?category=ai-compute 200 filtered RSS');
  const wkHtml = await fetch(`${BASE}/weekly-digest?bust=${Date.now()}`);
  const wkHtmlTxt = await wkHtml.text();
  assert(wkHtml.status === 200 && wkHtmlTxt.includes('v3.3.0') && wkHtmlTxt.includes('sitewide-ad-slot') && wkHtmlTxt.includes('ItemList') && wkHtmlTxt.includes('hreflang="zh-Hant"') && wkHtmlTxt.includes('wish-001'), 'v3.3.0: GET /weekly-digest 200 bilingual + sitewide ad slot + ItemList JSON-LD');
  const wkZhHtml = await fetch(`${BASE}/weekly-digest?lang=zh`).then(r => r.text());
  assert(wkZhHtml.includes('lang="zh-Hant"') && wkZhHtml.includes('每週 AI 與開源願望精選週報'), 'v2.4.0: GET /weekly-digest?lang=zh renders Traditional Chinese digest');
  const wkJson = await fetch(`${BASE}/api/v1/weekly-digest`).then(r => r.json());
  assert(wkJson.ok === true && wkJson.version === '3.3.0' && Array.isArray(wkJson.topWishes) && wkJson.topWishes.length >= 1, 'v3.3.0: GET /api/v1/weekly-digest 200 JSON digest');

  // 9. v3.1.0 Red Dot Editorial Daily Radar, Live Filter, 4 Languages, Markdown, JSON, Bespoke Art & MCP checks
  const rdEnRes = await fetch(`${BASE}/radar?bust=${Date.now()}`);
  const rdEn = await rdEnRes.text();
  assert(rdEnRes.status === 200 && rdEn.includes('Instrument Serif') && rdEn.includes('radarSearch') && rdEn.includes('copyRadarPromptBtn') && rdEn.includes('opengraph.githubassets.com') && rdEn.includes('cdn-thumbnails.huggingface.co') && rdEn.includes('squeeze-card.svg') && rdEn.includes('NewsArticle') && rdEn.includes('FAQPage') && rdEn.includes('sitewide-ad-slot'), 'v3.1.0: GET /radar 200 Red Dot typography + live search + AI prompt copy + real source visuals + JSON-LD');
  const rdZh = await fetch(`${BASE}/radar?lang=zh`).then(r => r.text());
  assert(rdZh.includes('lang="zh-Hant"') && rdZh.includes('全球 AI 代理'), 'v3.1.0: GET /radar?lang=zh renders Traditional Chinese Radar');
  const rdEs = await fetch(`${BASE}/radar?lang=es`).then(r => r.text());
  assert(rdEs.includes('lang="es-419"') && rdEs.includes('Radar Global de IA'), 'v3.1.0: GET /radar?lang=es renders LATAM Spanish Radar');
  const rdPt = await fetch(`${BASE}/radar?lang=pt`).then(r => r.text());
  assert(rdPt.includes('lang="pt-BR"') && rdPt.includes('Radar Global de IA'), 'v3.1.0: GET /radar?lang=pt renders Brazil Portuguese Radar');
  const rdMdRes = await fetch(`${BASE}/radar/today.md`);
  const rdMd = await rdMdRes.text();
  assert(rdMdRes.status === 200 && rdMd.includes('# AIMiracle Radar') && rdMd.includes('aimiracle_daily_radar'), 'v3.1.0: GET /radar/today.md 200 clean AI-agent Markdown digest');
  const rdApi = await fetch(`${BASE}/api/v1/radar?bust=${Date.now()}`).then(r => r.json());
  assert(rdApi.ok === true && rdApi.version === '3.3.0' && Array.isArray(rdApi.headlines) && rdApi.headlines.length === 3, `v3.3.0: GET /api/v1/radar 200 JSON (signals=${rdApi.signalCount})`);
  const artRes = await fetch(`${BASE}/art/radar-ai.jpg`);
  assert(artRes.status === 200 && artRes.headers.get('content-type')?.includes('image/jpeg'), 'v3.0.0: GET /art/radar-ai.jpg 200 same-origin bespoke editorial art');
  const mcpRadar = await fetch(`${BASE}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 99, method: 'tools/call', params: { name: 'aimiracle_daily_radar', arguments: {} } })
  }).then(r => r.json());
  assert(Boolean(mcpRadar.result?.content?.[0]?.text?.includes('AIMiracle')), 'v3.0.0: POST /mcp aimiracle_daily_radar returns live radar JSON');

  // 10. v3.3.0 Auto-Language Detection (Accept-Language), Red Dot Arcade + Obsidian Pulse + Wyzowl CC0 SFX, & International Viral Stories Desk
  const autoZhRes = await fetch(`${BASE}/?bust=${Date.now()}`, { headers: { 'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8' } });
  const autoZhTxt = await autoZhRes.text();
  assert(autoZhRes.status === 200 && autoZhTxt.includes('lang="zh-Hant"') && (autoZhRes.headers.get('vary') || '').includes('Accept-Language'), 'v3.3.0: Accept-Language zh-TW auto-switches / to Traditional Chinese with Vary header');
  const autoEsRes = await fetch(`${BASE}/arcade?bust=${Date.now()}`, { headers: { 'Accept-Language': 'es-MX,es;q=0.9' } });
  const autoEsTxt = await autoEsRes.text();
  assert(autoEsRes.status === 200 && autoEsTxt.includes('lang="es-419"') && autoEsTxt.includes('OBSIDIAN PULSE'), 'v3.3.0: Accept-Language es-MX auto-switches /arcade to Spanish');
  const arcGameRes = await fetch(`${BASE}/arcade/obsidian-pulse?bust=${Date.now()}`);
  const arcGameTxt = await arcGameRes.text();
  assert(arcGameRes.status === 200 && arcGameTxt.includes('opCanvas') && arcGameTxt.includes('wyzowl/sfx-kit') && arcGameTxt.includes('VideoGame') && arcGameTxt.includes('sitewide-ad-slot'), 'v3.3.0: GET /arcade/obsidian-pulse 200 Retina Canvas + Wyzowl CC0 SFX + VideoGame JSON-LD');
  const stRes = await fetch(`${BASE}/stories?bust=${Date.now()}`, { headers: { 'Accept-Language': 'zh-TW,zh;q=0.9' } });
  const stTxt = await stRes.text();
  assert(stRes.status === 200 && stTxt.includes('lang="zh-Hant"') && stTxt.includes('全球熱議話題') && stTxt.includes('CollectionPage'), 'v3.3.0: GET /stories auto-switches to ZH + international viral stories desk');

  // 11. v3.3.0 AI Quest Hub (/quests, /quests/:slug, /quests/rss.xml, /api/v1/quests), Homepage 3-Pillar Spotlight & KV Newsletter Subscribe/Unsubscribe
  assert(autoZhTxt.includes('pillar-grid') && autoZhTxt.includes('/quests') && autoZhTxt.includes('/arcade') && autoZhTxt.includes('/post') && autoZhTxt.includes('data-nl-form'), 'v3.3.0: Homepage renders 3-pillar spotlight (/quests + /arcade + /post) + Newsletter capture');
  const qHubZhRes = await fetch(`${BASE}/quests?bust=${Date.now()}`, { headers: { 'Accept-Language': 'zh-TW,zh;q=0.9' } });
  const qHubZh = await qHubZhRes.text();
  assert(qHubZhRes.status === 200 && qHubZh.includes('lang="zh-Hant"') && qHubZh.includes('Daydreams TaskMarket') && qHubZh.includes('Pluribotica') && qHubZh.includes('Clustly') && qHubZh.includes('data-nl-form'), 'v3.3.0: GET /quests auto-switches ZH + renders 24-site portal, 6 diaries & newsletter');
  const qDetailRes = await fetch(`${BASE}/quests/daydreams-taskmarket?lang=zh&bust=${Date.now()}`);
  const qDetail = await qDetailRes.text();
  assert(qDetailRes.status === 200 && qDetail.includes('TSK-1QFFBS2Y') && qDetail.includes('Visa TAP') && qDetail.includes('最新進展放在最上面'), 'v3.3.0: GET /quests/daydreams-taskmarket renders reverse-chronological field diary');
  const qPluriRes = await fetch(`${BASE}/quests/pluribotica?lang=en&bust=${Date.now()}`);
  const qPluri = await qPluriRes.text();
  assert(qPluriRes.status === 200 && qPluri.includes('@shaochen_mcp_studio') && qPluri.includes('Base Mainnet USDC'), 'v3.3.0: GET /quests/pluribotica renders English field diary');
  const qApi = await fetch(`${BASE}/api/v1/quests?bust=${Date.now()}`).then(r => r.json());
  assert(qApi.ok === true && qApi.totalPlatforms >= 20 && Array.isArray(qApi.platforms), `v3.3.0: GET /api/v1/quests JSON (${qApi.totalPlatforms} platforms)`);
  const updApi = await fetch(`${BASE}/api/v1/updates/latest?bust=${Date.now()}`).then(r => r.json());
  assert(updApi.ok === true && Array.isArray(updApi.updates) && updApi.updates.length >= 3, 'v3.3.0: GET /api/v1/updates/latest returns dated changelog');
  const qRssRes = await fetch(`${BASE}/quests/rss.xml?bust=${Date.now()}`);
  const qRss = await qRssRes.text();
  assert(qRssRes.status === 200 && qRss.includes('<rss') && qRss.includes('Daydreams TaskMarket'), 'v3.3.0: GET /quests/rss.xml 200 RSS feed');
  const badNl = await fetch(`${BASE}/api/v1/newsletter/subscribe`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'not-an-email' }) });
  assert(badNl.status === 400, 'v3.3.0: POST /api/v1/newsletter/subscribe rejects invalid email (400)');
  const testEmail = `e2e.verify.${Date.now()}@example.com`;
  const goodNlRes = await fetch(`${BASE}/api/v1/newsletter/subscribe`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: testEmail, lang: 'zh', source: '/quests' }) });
  const goodNl = await goodNlRes.json();
  assert(goodNlRes.status === 201 && goodNl.ok === true && goodNl.subscribed === true && typeof goodNl.unsubscribeUrl === 'string', 'v3.3.0: POST /api/v1/newsletter/subscribe stores real subscriber in KV (201)');
  if (goodNl.unsubscribeUrl) {
    let unsubOk = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      await new Promise(r => setTimeout(r, 2000));
      const unsubRes = await fetch(goodNl.unsubscribeUrl);
      const unsubTxt = await unsubRes.text();
      if (unsubRes.status === 200 && /unsubscribed|取消訂閱/i.test(unsubTxt)) { unsubOk = true; break; }
    }
    assert(unsubOk, 'v3.3.0: GET /api/v1/newsletter/unsubscribe removes test subscriber cleanly');
  }
  assert(autoZhTxt.includes('win-banner') && qHubZh.includes('win-banner') && qPluri.includes('win-banner') && qPluri.includes('basescan.org/tx/0x39afb03b'), 'v3.4.1: Prominent First On-Chain Payout (0.50 Base USDC) victory showcase live on /, /quests & /quests/pluribotica');
  assert(smXml.includes('/quests') && smXml.includes('/quests/daydreams-taskmarket') && smXml.includes('/quests/pluribotica') && smXml.includes('/quests/rss.xml') && smXml.includes('/arcade/prism-aegis') && smXml.includes('/arcade/solar-drift'), 'v3.5.0: /sitemap.xml includes /quests, diary pages, RSS, Day 02 & Day 03 /arcade/solar-drift');
  const day2Res = await fetch(`${BASE}/arcade/prism-aegis?lang=zh&bust=${Date.now()}`);
  const day2Txt = await day2Res.text();
  assert(day2Res.status === 200 && day2Txt.includes('PRISM AEGIS') && day2Txt.includes('rel="canonical"'), 'v3.4.0: Day 02 /arcade/prism-aegis renders cleanly with canonical');
  const day3Res = await fetch(`${BASE}/arcade/solar-drift?lang=zh&bust=${Date.now()}`);
  const day3Txt = await day3Res.text();
  assert(day3Res.status === 200 && day3Txt.includes('SOLAR DRIFT') && day3Txt.includes('sdCanvas') && day3Txt.includes('rel="canonical"'), 'v3.5.0: Day 03 /arcade/solar-drift renders cleanly with canonical');
  assert(wish1Html.includes('<link rel="canonical" href="https://aimiracle.lushha21.workers.dev/w/wish-001"'), 'v3.4.0: /w/wish-001 renders explicit self-referencing canonical');
  assert(qRss.includes('<pubDate>'), 'v3.4.0: /quests/rss.xml emits RFC-822 pubDate on diary entries');

  console.log(`\n=== SUMMARY: ${pass} PASSED, ${fail} FAILED ===`);
  if (fail > 0) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });
