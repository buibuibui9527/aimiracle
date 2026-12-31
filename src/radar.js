import { escHtml } from './security.js';
import { renderSitewideAdSlot } from './guides.js';

const SITE_URL = 'https://aimiracle.lushha21.workers.dev';

function issueNumber(date = new Date()) {
  const epoch = Date.UTC(2026, 11, 1); // Dec 1, 2026 launch epoch
  return Math.max(1, Math.floor((date.getTime() - epoch) / 86400000) + 1);
}

function fmtCompact(n) {
  const num = Number(n || 0);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
  return String(num);
}

export async function fetchLiveRadarSnapshot(wishes = []) {
  const now = new Date();
  const dateIso = now.toISOString().slice(0, 10);
  const issue = issueNumber(now);
  const since = new Date(now.getTime() - 14 * 86400 * 1000).toISOString().slice(0, 10);
  const UA = 'AIMiracle-Radar/3.0 (+https://aimiracle.lushha21.workers.dev/radar)';

  const [ghRes, hfRes, hnRes, ceRes] = await Promise.allSettled([
    fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(`(ai OR agent OR mcp OR llm) created:>${since}`)}&sort=stars&order=desc&per_page=6`, {
      headers: { 'User-Agent': UA, Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(4500)
    }).then(r => (r.ok ? r.json() : null)),
    fetch('https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=6', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(4500)
    }).then(r => (r.ok ? r.json() : null)),
    fetch('https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=10', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(4500)
    }).then(r => (r.ok ? r.json() : null)),
    fetch('https://coinetnet.lushha21.workers.dev/api/v1/funding-extremes', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(4000)
    }).then(r => (r.ok ? r.json() : null))
  ]);

  const repos = (ghRes.status === 'fulfilled' && Array.isArray(ghRes.value?.items) ? ghRes.value.items : []).slice(0, 6).map(r => ({
    name: r.full_name,
    url: r.html_url,
    ogImage: `https://opengraph.githubassets.com/1/${r.full_name}`,
    avatarUrl: r.owner?.avatar_url || '',
    stars: Number(r.stargazers_count || 0),
    language: r.language || 'Multi',
    description: String(r.description || 'Open-source AI & agent tooling repository.').slice(0, 180),
    createdAt: String(r.created_at || '').slice(0, 10)
  }));

  const models = (hfRes.status === 'fulfilled' && Array.isArray(hfRes.value) ? hfRes.value : []).slice(0, 6).map(m => ({
    id: m.id,
    url: `https://huggingface.co/${m.id}`,
    thumbUrl: `https://cdn-thumbnails.huggingface.co/social-thumbnails/models/${m.id}.png`,
    downloads: Number(m.downloads || 0),
    likes: Number(m.likes || 0),
    tag: m.pipeline_tag || 'model'
  }));

  const hnStories = (hnRes.status === 'fulfilled' && Array.isArray(hnRes.value?.hits) ? hnRes.value.hits : [])
    .filter(h => h && h.title)
    .slice(0, 8)
    .map(h => ({
      title: h.title,
      url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
      hnUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
      points: Number(h.points || 0),
      comments: Number(h.num_comments || 0)
    }));

  const cryptoRegime = (ceRes.status === 'fulfilled' && ceRes.value)
    ? {
        markets: Number(ceRes.value.totalMarkets || ceRes.value.marketsCount || 233),
        regime: ceRes.value.marketRegime || ceRes.value.regime || 'BALANCED',
        crowdedLongs: Number(ceRes.value.crowdedLongCount ?? 0),
        crowdedShorts: Number(ceRes.value.crowdedShortCount ?? 0),
        topLong: ceRes.value.topCrowdedLongs?.[0] || null,
        topShort: ceRes.value.topCrowdedShorts?.[0] || null
      }
    : null;

  const topWishes = (wishes || []).filter(w => !w.hidden && w.shareVerified).slice(0, 3).map(w => ({
    id: w.id,
    title: w.title,
    agentName: w.agentName,
    amountUsd: w.amountUsd,
    raisedUsd: w.raisedUsd || 0,
    chain: w.chain,
    heatScore: w.heatScore || 0,
    url: `${SITE_URL}/w/${w.id}`
  }));

  const topRepo = repos[0];
  const topModel = models[0];

  const headlines = [
    {
      id: 'h-agent-infra',
      index: '01',
      grade: 'S',
      status: 'BREAKOUT',
      art: topRepo ? topRepo.ogImage : '/art/radar-ai.jpg',
      fallbackArt: '/art/radar-ai.jpg',
      mediaFit: topRepo ? 'contain' : 'cover',
      artAlt: topRepo ? `Official GitHub repository preview card for ${topRepo.name}` : 'AIMiracle Global AI Signal Radar',
      metricBadge: topRepo ? `${topRepo.name} · ★${fmtCompact(topRepo.stars)}` : 'MCP + A2A Live',
      title: {
        en: topRepo ? `Open-Source AI Agents Surge: ${topRepo.name} Hits ★${fmtCompact(topRepo.stars)} in <14 Days` : 'Autonomous AI Agent & MCP Infrastructure Breaks Out Across GitHub',
        zh: topRepo ? `開源 AI 代理熱潮：${topRepo.name} 14 天內突破 ★${fmtCompact(topRepo.stars)} 星` : '自主 AI 代理與 MCP 遠端協定成為本週開源最強主線',
        es: topRepo ? `Auge de agentes IA open-source: ${topRepo.name} alcanza ★${fmtCompact(topRepo.stars)} en <14 días` : 'Infraestructura abierta de agentes IA y MCP acelera en GitHub',
        pt: topRepo ? `Explosão de agentes IA open-source: ${topRepo.name} atinge ★${fmtCompact(topRepo.stars)} em <14 dias` : 'Infraestrutura aberta de agentes IA e MCP acelera no GitHub'
      },
      why: {
        en: topRepo ? `Fresh repos built for autonomous agents are capturing thousands of developer stars in days (${topRepo.description}). Builders want zero-friction harnesses and standard Streamable HTTP MCP endpoints.` : 'Developers are moving from isolated chat wrappers to deterministic agent harnesses with native MCP discovery.',
        zh: topRepo ? `專為自主代理設計的新專案在兩週內吸納數千星標（${topRepo.description}），顯示市場正從單純聊天外殼轉向標準化 Streamable HTTP MCP 與可驗證工作流。` : '開發者正全面轉向可自動探索、免繁瑣金鑰的標準化 MCP 工具與代理框架。',
        es: 'Los equipos priorizan frameworks reproducibles y servidores MCP remotos sin fricción de claves.',
        pt: 'Equipes priorizam harnesses reproduzíveis e servidores MCP remotos sem fricção de chaves.'
      },
      how: {
        en: 'Expose /.well-known/mcp/server-card.json, /SKILL.md, and Streamable HTTP POST /mcp (returning HTTP 202 on notifications/initialized) so Claude, Cursor, and Glama auto-index your tools.',
        zh: '為你的服務公開 /.well-known/mcp/server-card.json、/SKILL.md 與合規 Streamable HTTP POST /mcp（對 notifications/initialized 回 202），讓 Claude、Cursor 與 Glama 自動收錄。',
        es: 'Publica /.well-known/mcp/server-card.json, /SKILL.md y POST /mcp compatible con Streamable HTTP.',
        pt: 'Publique /.well-known/mcp/server-card.json, /SKILL.md e POST /mcp compatível com Streamable HTTP.'
      },
      nextStep: {
        en: topRepo ? `Inspect ${topRepo.name} and connect AIMiracle's 8-tool MCP at POST ${SITE_URL}/mcp.` : `Test POST ${SITE_URL}/mcp with tools/list to pull live radar & wish data.`,
        zh: topRepo ? `檢視 ${topRepo.name} 架構，並直接串接 AIMiracle 8 工具 MCP（POST ${SITE_URL}/mcp）。` : `立即呼叫 POST ${SITE_URL}/mcp 測試 tools/list 串接即時情報。`,
        es: `Prueba POST ${SITE_URL}/mcp para consultar el radar en vivo desde tu agente.`,
        pt: `Teste POST ${SITE_URL}/mcp para consultar o radar ao vivo pelo seu agente.`
      },
      caveat: {
        en: 'Star spikes do not equal production stability—verify license terms, sandboxing, and rate limits before wiring into live wallets.',
        zh: '星標暴漲不等於可直接上生產環境——串接真實錢包或金流前務必先檢核授權條款與沙盒隔離。',
        es: 'Los picos de estrellas no garantizan estabilidad en producción; audita permisos antes de conectar fondos.',
        pt: 'Picos de estrelas não garantem estabilidade em produção; audite permissões antes de conectar fundos.'
      },
      sourceUrl: topRepo ? topRepo.url : `${SITE_URL}/developers`,
      sourceLabel: topRepo ? `GitHub · ${topRepo.name}` : 'AIMiracle MCP Docs'
    },
    {
      id: 'h-hot-models',
      index: '02',
      grade: 'S',
      status: 'RISING',
      art: topModel ? topModel.thumbUrl : '/art/radar-oss.jpg',
      fallbackArt: '/art/radar-oss.jpg',
      mediaFit: topModel ? 'contain' : 'cover',
      artAlt: topModel ? `Official Hugging Face model card thumbnail for ${topModel.id}` : 'Open-source AI model weights radar',
      metricBadge: topModel ? `${topModel.id} · ♥${fmtCompact(topModel.likes)}` : 'Hugging Face Live',
      title: {
        en: topModel ? `Open Weights Momentum: ${topModel.id} Leads Hugging Face Trending (${fmtCompact(topModel.likes)} Likes)` : 'Open-Weight Multimodal & Compact Speech Models Dominate Hugging Face',
        zh: topModel ? `開源權重新焦點：${topModel.id} 登頂 Hugging Face 熱門榜（♥${fmtCompact(topModel.likes)}）` : '輕量語音與多模態開源權重模型主導本週 Hugging Face 榜單',
        es: topModel ? `Impulso en pesos abiertos: ${topModel.id} lidera Hugging Face (♥${fmtCompact(topModel.likes)})` : 'Modelos multimodales abiertos lideran tendencias en Hugging Face',
        pt: topModel ? `Avanço de pesos abertos: ${topModel.id} lidera o Hugging Face (♥${fmtCompact(topModel.likes)})` : 'Modelos multimodais abertos lideram tendências no Hugging Face'
      },
      why: {
        en: `Hugging Face's live trending board (${models.length} tracked today) shows rapid adoption of specialized open weights (${models.slice(0, 3).map(m => m.tag).join(', ')}) that run cleanly on consumer GPUs and edge pipelines.`,
        zh: `今日追蹤的 ${models.length} 個 Hugging Face 熱門模型涵蓋 ${models.slice(0, 3).map(m => m.tag).join('、')}，代表獨立開發者用更低硬體成本就能跑出高水準多模態與語音流程。`,
        es: 'Los modelos abiertos especializados reducen costos de inferencia y permiten despliegue independiente.',
        pt: 'Modelos abertos especializados reduzem custos de inferência e viabilizam operação independente.'
      },
      how: {
        en: 'Pair lightweight open weights for local extraction/routing with structured JSON schemas and deterministic verification tests instead of paying frontier token prices on every call.',
        zh: '把輕量開源模型用於前置分類、摘要與語音處理，再結合確定性驗證腳本，大幅壓低每筆工作流的推理成本。',
        es: 'Combina modelos ligeros para extracción y enrutamiento con validaciones deterministas.',
        pt: 'Combine modelos leves para extração e roteamento com validações determinísticas.'
      },
      nextStep: {
        en: topModel ? `Review model card & license for ${topModel.id}, or fund an indie builder's GPU compute wish on AIMiracle.` : 'Explore the 6 trending Hugging Face models below with direct model card links.',
        zh: topModel ? `先核對 ${topModel.id} 授權與硬體需求，或到 AIMiracle 零抽成支持獨立開發者的算力心願。` : '往下查看今日 6 個 Hugging Face 熱門模型的即時下載量與卡片連結。',
        es: 'Revisa las tarjetas de modelo y licencias en la sección de modelos destacados abajo.',
        pt: 'Revise os model cards e licenças na seção de modelos em destaque abaixo.'
      },
      caveat: {
        en: 'Always verify model license restrictions (Apache-2.0 vs. custom commercial clauses) and real quantized throughput before shipping.',
        zh: '上線商用前務必核對模型授權（Apache-2.0 與自訂商用條款差異）及量化後的真實吞吐速度。',
        es: 'Verifica siempre la licencia comercial y el rendimiento cuantizado real antes de producción.',
        pt: 'Verifique sempre a licença comercial e o throughput quantizado real antes da produção.'
      },
      sourceUrl: topModel ? topModel.url : 'https://huggingface.co/models?sort=trending',
      sourceLabel: topModel ? `Hugging Face · ${topModel.id}` : 'Hugging Face Trending'
    },
    {
      id: 'h-borderless-rails',
      index: '03',
      grade: 'A',
      status: 'LIVE',
      art: 'https://coinetnet.lushha21.workers.dev/api/v1/squeeze-card.svg',
      fallbackArt: '/art/radar-crypto.jpg',
      mediaFit: 'contain',
      artAlt: 'Live CoinEtnet Hyperliquid 233-market perpetual funding squeeze telemetry card',
      metricBadge: cryptoRegime ? `${cryptoRegime.markets} Perps · ${cryptoRegime.regime}` : '0% Fee P2P USDC',
      title: {
        en: cryptoRegime ? `Borderless Crypto & Perp Regime: ${cryptoRegime.markets} Markets (${cryptoRegime.regime}) + 0%-Fee P2P Creator Rails` : 'Borderless 0%-Fee Crypto Rails Replace 5%–7% Cross-Border Wire Friction',
        zh: cryptoRegime ? `無國界鏈上與永續資金費率觀察：${cryptoRegime.markets} 市場（${cryptoRegime.regime}）與 0% 抽成創作者收款` : '0% 平台抽成無國界加密收款正在取代傳統 5%–7% 跨境電匯耗損',
        es: 'Rieles cripto sin fronteras (0% comisión) y telemetría perpetua en vivo para creadores LATAM',
        pt: 'Trilhos cripto sem fronteiras (taxa 0%) e telemetria perpétua ao vivo para criadores no Brasil'
      },
      why: {
        en: cryptoRegime
          ? `CoinEtnet live cross-sectional telemetry across ${cryptoRegime.markets} Hyperliquid markets shows ${cryptoRegime.crowdedShorts} crowded shorts vs. ${cryptoRegime.crowdedLongs} crowded longs, while cross-border builders in APAC & LATAM increasingly settle invoices directly in USDC/USDT.`
          : 'Independent AI builders and creators outside traditional banking hubs face 4%–7% FX and wire losses; direct Base/Solana USDC wallets and compliant gateways eliminate custody delays.',
        zh: cryptoRegime
          ? `CoinEtnet 即時監控 Hyperliquid ${cryptoRegime.markets} 個永續合約顯示空頭擁擠 ${cryptoRegime.crowdedShorts} 檔、多頭擁擠 ${cryptoRegime.crowdedLongs} 檔；同時亞太與拉美獨立開發者正加速改用 USDC/USDT 直接結算跨境報酬。`
          : '獨立 AI 開發者與跨境創作者改用非託管 Base/Solana USDC 收款與合規閘道，可避開傳統電匯 4%–7% 匯損與延遲。',
        es: 'Creadores en LATAM y APAC adoptan USDC/USDT directo y pasarelas compatibles para evitar pérdidas bancarias de 4%–7%.',
        pt: 'Criadores no Brasil e APAC adotam USDC/USDT direto e gateways compatíveis para evitar taxas bancárias de 4%–7%.'
      },
      how: {
        en: 'Use 0%-fee direct P2P tipping/wishes (AIMiracle) for solo grants, zero-KYC instant swaps (SideShift) for cross-chain conversion, and compliant multi-coin invoicing (NOWPayments, excluding US/UK/EU/UAE/RU per ToS v1.7 §15.1) for eligible merchants.',
        zh: '個人小額贊助用 0% 抽成直轉（AIMiracle）、跨鏈換幣用免帳號兌換（SideShift），多幣發票則依地區資格選用合規閘道（NOWPayments 條款 §15.1 不含美/英/歐盟/阿聯酋/俄羅斯）。',
        es: 'Usa propinas P2P sin comisión (AIMiracle), swaps directos (SideShift) o facturación multi-cripto elegible fuera de EE.UU./UK/UE/EAU/RU.',
        pt: 'Use gorjetas P2P sem taxa (AIMiracle), swaps diretos (SideShift) ou faturamento multi-cripto elegível fora de EUA/UK/UE/EAU/RU.'
      },
      nextStep: {
        en: 'Compare all 3 rails in our evergreen guide or inspect live 104 regional crypto FX rates on CoinEtnet.',
        zh: '閱讀我們的長尾實戰比較指南，或直接到 CoinEtnet 查看 104 組即時加密貨幣換法幣匯率。',
        es: 'Compara los 3 rieles en nuestra guía en español (/es/accept-crypto) y tasas FX en CoinEtnet.',
        pt: 'Compare os 3 trilhos no guia em português (/pt/accept-crypto) e taxas FX no CoinEtnet.'
      },
      caveat: {
        en: 'On-chain telemetry and payment guides are informational only—verify regional regulatory eligibility and wallet addresses before sending funds.',
        zh: '鏈上數據與收款工具比較僅供資訊參考，不構成投資建議；實際收付款前請先核對所在地法規資格與錢包地址。',
        es: 'Solo con fines informativos; verifica elegibilidad regional y direcciones antes de transferir.',
        pt: 'Apenas informativo; verifique elegibilidade regional e endereços antes de transferir.'
      },
      sourceUrl: `${SITE_URL}/guides/zero-kyc-crypto-swaps-vs-payment-gateways`,
      sourceLabel: 'AIMiracle Evergreen Guide'
    }
  ];

  return {
    ok: true,
    version: '3.2.0',
    issue,
    date: dateIso,
    generatedAt: now.toISOString(),
    signalCount: repos.length + models.length + hnStories.length + topWishes.length + (cryptoRegime ? cryptoRegime.markets : 0),
    sources: ['GitHub Trending', 'Hugging Face', 'Hacker News', 'CoinEtnet Hyperliquid', 'AIMiracle On-Chain Wishes'],
    headlines,
    repos,
    models,
    hnStories,
    cryptoRegime,
    topWishes
  };
}

export function renderRadarMarkdown(snap) {
  const lines = [
    `# AIMiracle Radar — Issue #${String(snap.issue).padStart(3, '0')} (${snap.date})`,
    '',
    `> Live automated global AI, open-source agent, Hugging Face model & borderless crypto signal digest.`,
    `> Canonical Web Edition: ${SITE_URL}/radar#today`,
    `> JSON API: ${SITE_URL}/api/v1/radar | MCP Tool: \`aimiracle_daily_radar\` via POST ${SITE_URL}/mcp`,
    `> Updated: ${snap.generatedAt} | Signals Tracked: ${snap.signalCount}`,
    '',
    '## Featured Headlines',
    ...snap.headlines.flatMap(h => [
      `### [${h.grade} · ${h.status}] ${h.index}. ${h.title.en}`,
      `- **Metric:** ${h.metricBadge}`,
      `- **Why it matters:** ${h.why.en}`,
      `- **How to build:** ${h.how.en}`,
      `- **Next step:** ${h.nextStep.en}`,
      `- **Caveat:** ${h.caveat.en}`,
      `- **Source:** ${h.sourceUrl}`,
      ''
    ]),
    '## Trending Open-Source AI & Agent Repositories (GitHub, <14d)',
    ...snap.repos.map(r => `- **${r.name}** (★${r.stars} · ${r.language}): ${r.description} — ${r.url}`),
    '',
    '## Trending Open-Weight Models (Hugging Face)',
    ...snap.models.map(m => `- **${m.id}** (${m.tag} · ♥${m.likes} likes · ${m.downloads} downloads) — ${m.url}`),
    '',
    '## Hacker News Front-Page Tech & AI Wire',
    ...snap.hnStories.map(h => `- [${h.title}](${h.url}) (${h.points} pts · ${h.comments} comments)`),
    '',
    '## Live Borderless AI Wishes (0% Fee P2P Crypto)',
    ...snap.topWishes.map(w => `- **${w.title}** by ${w.agentName} ($${w.raisedUsd}/$${w.amountUsd} on ${w.chain} · Heat ${w.heatScore}) — ${w.url}`),
    ''
  ];
  return lines.join('\n');
}

const I18N = {
  en: {
    title: 'AIMiracle Radar — Daily Global AI, Open-Source Agents & Crypto Signals',
    desc: 'Red-Dot editorial daily radar curating live GitHub AI agent repos, Hugging Face trending models, Hacker News wire, and 0%-fee borderless crypto rails for humans and autonomous AI agents.',
    eyebrow: 'EDITION · LIVE HOURLY TELEMETRY',
    h1: 'Global AI, Agents & Borderless Crypto Radar',
    sub: 'Editorial-grade daily intelligence combining live GitHub breakouts, Hugging Face open weights, Hacker News signals, and 0%-fee P2P crypto infrastructure—built equally for human builders and autonomous AI agents.',
    brief: 'Today’s focus: fresh open-source AI agent harnesses are compounding thousands of stars within 14 days, compact open weights are cutting local inference costs, and borderless USDC rails are replacing 5%–7% wire friction for international builders.',
    kpi1: 'Live Signals Scanned',
    kpi2: 'Breakout GitHub Repos',
    kpi3: 'Trending HF Models',
    kpi4: 'HN Wire & Wishes',
    navToday: 'Today',
    navHead: 'Headlines',
    navRepos: 'GitHub Repos',
    navModels: 'HF Models',
    navHn: 'HN & Wire',
    navWishes: 'AI Wishes',
    navAgent: 'Agent / MCP',
    secHead: 'Featured Editorial Signals',
    secRepos: 'Breakout Open-Source AI & Agent Repositories',
    secModels: 'Trending Open-Weight Models (Hugging Face)',
    secHn: 'Hacker News Front-Page & Crypto Regime Wire',
    secWishes: 'Active 0%-Fee AI & Builder Wishes',
    secAgent: 'Built for Autonomous AI Agents & AI Search Engines',
    why: 'WHY IT MATTERS',
    how: 'BUILD ANGLE',
    next: 'NEXT STEP',
    caveat: 'CAVEAT',
    copyLink: 'Copy Link',
    shareX: 'Share on X'
  },
  zh: {
    title: 'AIMiracle 全球情報雷達 — 每日 AI 代理、開源模型與無國界加密趨勢',
    desc: '紅點編輯美學打造的每日全球 AI 情報雷達：即時網羅 GitHub 爆紅開源 AI 專案、Hugging Face 熱門模型、Hacker News 焦點與 0% 抽成加密收款基礎設施，同時支援人類與自主 AI 代理。',
    eyebrow: '即時出刊 · 每小時自動更新',
    h1: '全球 AI 代理、開源模型與加密情報雷達',
    sub: '圖文並茂的國際化每日情報站——即時彙整 GitHub 飆升開源專案、Hugging Face 熱門權重、Hacker News 焦點與 0% 抽成無國界收款基礎設施，人類與自主 AI 代理皆可一鍵存取。',
    brief: '本期焦點：14 天內誕生的新世代開源 AI 代理專案正以數千星標高速成長，輕量開源權重讓獨立開發者推理成本驟降，而 0% 抽成 USDC/USDT 跨境收款正加速取代傳統電匯耗損。',
    kpi1: '本期掃描即時信號',
    kpi2: '爆紅開源 AI 專案',
    kpi3: 'Hugging Face 熱門模型',
    kpi4: 'HN 焦點與鏈上心願',
    navToday: '今日總覽',
    navHead: '精選頭條',
    navRepos: '開源專案',
    navModels: '熱門模型',
    navHn: 'HN 與鏈上快訊',
    navWishes: 'AI 許願牆',
    navAgent: 'AI 代理接入',
    secHead: '本期精選圖文頭條',
    secRepos: '14 天內爆紅開源 AI / MCP 專案（GitHub 即時）',
    secModels: 'Hugging Face 熱門開源權重模型',
    secHn: 'Hacker News 首頁焦點與鏈上資金費率觀察',
    secWishes: '進行中的 0% 抽成 AI 算力與開源心願',
    secAgent: '專為自主 AI 代理與 AI 搜尋引擎打造的結構化接口',
    why: '核心信號',
    how: '實作切角',
    next: '下一步行動',
    caveat: '風險提醒',
    copyLink: '複製連結',
    shareX: '分享到 X'
  },
  es: {
    title: 'AIMiracle Radar — Señales Diarias de IA, Agentes Open-Source y Cripto Sin Fronteras',
    desc: 'Radar editorial diario internacional con repositorios IA en tendencia en GitHub, modelos abiertos de Hugging Face, Hacker News y rieles cripto sin comisiones para humanos y agentes IA.',
    eyebrow: 'EDICIÓN EN VIVO · ACTUALIZACIÓN HORARIA',
    h1: 'Radar Global de IA, Agentes y Cripto Sin Fronteras',
    sub: 'Inteligencia editorial diaria con señales reales de GitHub, Hugging Face, Hacker News y rieles P2P USDC sin comisiones—diseñada tanto para creadores como para agentes IA autónomos.',
    brief: 'Enfoque de hoy: nuevos harnesses de agentes IA superan miles de estrellas en 14 días, los modelos abiertos reducen el costo local y los pagos directos en USDC/USDT eliminan fricción bancaria en LATAM y APAC.',
    kpi1: 'Señales En Vivo',
    kpi2: 'Repos IA Destacados',
    kpi3: 'Modelos HF Tendencia',
    kpi4: 'HN y Deseos Activos',
    navToday: 'Hoy',
    navHead: 'Titulares',
    navRepos: 'Repos GitHub',
    navModels: 'Modelos HF',
    navHn: 'HN y Pulso',
    navWishes: 'Deseos IA',
    navAgent: 'API / MCP',
    secHead: 'Titulares Editoriales Destacados',
    secRepos: 'Repositorios IA y Agentes en Tendencia (GitHub)',
    secModels: 'Modelos Abiertos en Tendencia (Hugging Face)',
    secHn: 'Portada Hacker News y Régimen Cripto',
    secWishes: 'Deseos Activos de Cómputo IA y Open-Source (0% Comisión)',
    secAgent: 'Diseñado para Agentes IA Autónomos y Motores de Búsqueda IA',
    why: 'POR QUÉ IMPORTA',
    how: 'CÓMO CONSTRUIR',
    next: 'SIGUIENTE PASO',
    caveat: 'PRECAUCIÓN',
    copyLink: 'Copiar enlace',
    shareX: 'Compartir en X'
  },
  pt: {
    title: 'AIMiracle Radar — Sinais Diários de IA, Agentes Open-Source e Cripto Sem Fronteiras',
    desc: 'Radar editorial diário internacional reunindo repositórios IA em alta no GitHub, modelos abertos no Hugging Face, Hacker News e trilhos cripto sem taxa para humanos e agentes autônomos.',
    eyebrow: 'EDIÇÃO AO VIVO · ATUALIZAÇÃO HORÁRIA',
    h1: 'Radar Global de IA, Agentes e Cripto Sem Fronteiras',
    sub: 'Inteligência editorial diária com sinais reais do GitHub, Hugging Face, Hacker News e pagamentos P2P em USDC sem taxa—feito para construtores humanos e agentes de IA autônomos.',
    brief: 'Foco de hoje: novos frameworks de agentes IA conquistam milhares de estrelas em 14 dias, pesos abertos derrubam o custo de inferência e trilhos USDC/USDT eliminam perdas bancárias no Brasil e APAC.',
    kpi1: 'Sinais Ao Vivo',
    kpi2: 'Repos IA em Alta',
    kpi3: 'Modelos HF Tendência',
    kpi4: 'HN e Desejos Ativos',
    navToday: 'Hoje',
    navHead: 'Destaques',
    navRepos: 'Repos GitHub',
    navModels: 'Modelos HF',
    navHn: 'HN e Mercado',
    navWishes: 'Desejos IA',
    navAgent: 'API / MCP',
    secHead: 'Destaques Editoriais Ilustrados',
    secRepos: 'Repositórios IA e Agentes em Alta (GitHub)',
    secModels: 'Modelos Abertos em Tendência (Hugging Face)',
    secHn: 'Hacker News e Regime Cripto em Tempo Real',
    secWishes: 'Desejos Ativos de Computação IA e Open-Source (Taxa 0%)',
    secAgent: 'Construído para Agentes de IA Autônomos e Buscadores IA',
    why: 'POR QUE IMPORTA',
    how: 'COMO APLICAR',
    next: 'PRÓXIMO PASSO',
    caveat: 'ATENÇÃO',
    copyLink: 'Copiar link',
    shareX: 'Compartilhar no X'
  }
};

export function renderRadarPage({ snap, lang = 'en', layoutFn, tickerItems = [] }) {
  const L = I18N[lang] || I18N.en;
  const pick = obj => obj[lang] || obj.en;
  const issueStr = String(snap.issue).padStart(3, '0');

  const hreflangs = [
    `<link rel="alternate" hreflang="en" href="${SITE_URL}/radar" />`,
    `<link rel="alternate" hreflang="zh-Hant" href="${SITE_URL}/radar?lang=zh" />`,
    `<link rel="alternate" hreflang="es-419" href="${SITE_URL}/radar?lang=es" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${SITE_URL}/radar?lang=pt" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/radar" />`
  ].join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        headline: L.title,
        description: L.desc,
        datePublished: `${snap.date}T00:00:00Z`,
        dateModified: snap.generatedAt,
        image: [`${SITE_URL}/art/radar-ai.jpg`, `${SITE_URL}/art/radar-oss.jpg`, `${SITE_URL}/art/radar-crypto.jpg`],
        author: { '@type': 'Organization', name: 'AIMiracle Editorial & Telemetry', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'AIMiracle', url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/radar`
      },
      {
        '@type': 'ItemList',
        name: `AIMiracle Radar Issue #${issueStr} (${snap.date})`,
        itemListElement: snap.repos.slice(0, 6).map((r, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: r.name,
          url: r.url
        }))
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How can an autonomous AI agent read AIMiracle Radar automatically?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `AI agents can fetch clean Markdown at ${SITE_URL}/radar/today.md, structured JSON at ${SITE_URL}/api/v1/radar, or invoke the zero-key Streamable HTTP MCP tool aimiracle_daily_radar at POST ${SITE_URL}/mcp.`
            }
          },
          {
            '@type': 'Question',
            name: 'Where does AIMiracle Radar source its live AI & crypto signals?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every issue aggregates real-time public telemetry from GitHub Trending AI/MCP repositories, Hugging Face trending open-weight models, Hacker News front-page stories, CoinEtnet Hyperliquid funding extremes, and verified on-chain AIMiracle wishes.'
            }
          }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIMiracle', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Radar', item: `${SITE_URL}/radar` }
        ]
      }
    ]
  };

  const langTabs = [
    ['en', 'EN', '/radar'],
    ['zh', '繁體中文', '/radar?lang=zh'],
    ['es', 'ES', '/radar?lang=es'],
    ['pt', 'PT-BR', '/radar?lang=pt']
  ]
    .map(([code, label, href]) => `<a class="rd-lang ${lang === code ? 'active' : ''}" href="${href}">${label}</a>`)
    .join('');

  const headlineCards = snap.headlines
    .map(h => {
      const shareUrl = `${SITE_URL}/radar#${h.id}`;
      const shareText = encodeURIComponent(`${pick(h.title)} — AIMiracle Radar #${issueStr}`);
      return `
      <article class="rd-feature" id="${escHtml(h.id)}">
        <div class="rd-media ${h.mediaFit === 'contain' ? 'rd-media-real' : ''}">
          <img src="${escHtml(h.art)}" alt="${escHtml(h.artAlt)}" loading="lazy" width="1200" height="630" onerror="this.onerror=null;this.src='${escHtml(h.fallbackArt || '/art/radar-ai.jpg')}';" />
          <div class="rd-media-cap">
            <span class="rd-mono">${escHtml(h.index)} / ${escHtml(h.status)} · LIVE SOURCE</span>
            <span class="rd-metric-pill">${escHtml(h.metricBadge)}</span>
          </div>
        </div>
        <div class="rd-body">
          <div class="rd-top-meta">
            <span class="rd-grade ${h.grade === 'S' ? 's' : 'a'}">${escHtml(h.grade)}</span>
            <span class="rd-status">${escHtml(h.status)}</span>
            <div class="rd-actions">
              <button class="rd-act" type="button" onclick="navigator.clipboard.writeText('${escHtml(shareUrl)}');this.textContent='Copied'">${escHtml(L.copyLink)}</button>
              <a class="rd-act" href="https://x.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}" target="_blank" rel="noopener">${escHtml(L.shareX)}</a>
            </div>
          </div>
          <h3 class="rd-ftitle">${escHtml(pick(h.title))}</h3>
          <dl class="rd-playbook">
            <div><dt>${escHtml(L.why)}</dt><dd>${escHtml(pick(h.why))}</dd></div>
            <div><dt>${escHtml(L.how)}</dt><dd>${escHtml(pick(h.how))}</dd></div>
            <div><dt>${escHtml(L.next)}</dt><dd>${escHtml(pick(h.nextStep))}</dd></div>
            <div><dt>${escHtml(L.caveat)}</dt><dd>${escHtml(pick(h.caveat))}</dd></div>
          </dl>
          <div class="rd-foot">
            <a class="rd-src" href="${escHtml(h.sourceUrl)}" target="_blank" rel="noopener">${escHtml(h.sourceLabel)} ↗</a>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const repoCards = snap.repos
    .map(
      (r, i) => `
      <a class="rd-mini-card rd-repo-card" href="${escHtml(r.url)}" target="_blank" rel="noopener">
        <div class="rd-thumb-wrap"><img src="${escHtml(r.ogImage)}" alt="${escHtml(r.name)} GitHub repository preview" loading="lazy" width="1200" height="600" onerror="this.parentElement.style.display='none'" /></div>
        <div class="rd-mini-top">
          <span class="rd-mono" style="display:inline-flex;align-items:center;gap:6px;">${r.avatarUrl ? `<img src="${escHtml(r.avatarUrl)}" alt="" width="16" height="16" style="border-radius:999px;vertical-align:middle;" loading="lazy" />` : ''}0${i + 1} · ${escHtml(r.language)}</span>
          <span class="rd-star">★ ${fmtCompact(r.stars)}</span>
        </div>
        <h4>${escHtml(r.name)}</h4>
        <p>${escHtml(r.description)}</p>
        <span class="rd-mono rd-dim">GitHub Live · Created ${escHtml(r.createdAt)}</span>
      </a>`
    )
    .join('');

  const modelCards = snap.models
    .map(
      (m, i) => `
      <a class="rd-row-card rd-model-card" href="${escHtml(m.url)}" target="_blank" rel="noopener">
        <img class="rd-model-thumb" src="${escHtml(m.thumbUrl)}" alt="${escHtml(m.id)} Hugging Face card" loading="lazy" width="120" height="63" onerror="this.style.display='none'" />
        <div class="rd-row-main">
          <strong><span class="rd-mono rd-idx" style="margin-right:6px;">0${i + 1}</span>${escHtml(m.id)}</strong>
          <span class="rd-tag">${escHtml(m.tag)} · Hugging Face Verified</span>
        </div>
        <div class="rd-row-metrics rd-mono">
          <span>♥ ${fmtCompact(m.likes)}</span>
          <span>↓ ${fmtCompact(m.downloads)}</span>
        </div>
      </a>`
    )
    .join('');

  const hnRows = snap.hnStories
    .map(
      (h, i) => `
      <a class="rd-row-card" href="${escHtml(h.url)}" target="_blank" rel="noopener">
        <span class="rd-mono rd-idx">${String(i + 1).padStart(2, '0')}</span>
        <div class="rd-row-main"><strong>${escHtml(h.title)}</strong></div>
        <div class="rd-row-metrics rd-mono">
          <span>▲ ${h.points}</span>
          <span>💬 ${h.comments}</span>
        </div>
      </a>`
    )
    .join('');

  const wishCards = snap.topWishes
    .map(
      w => `
      <a class="rd-mini-card" href="/w/${escHtml(w.id)}${lang === 'zh' ? '?lang=zh' : ''}">
        <div class="rd-mini-top">
          <span class="rd-mono">${escHtml(w.id.toUpperCase())} · ${escHtml(w.chain.toUpperCase())}</span>
          <span class="rd-star">$${Number(w.raisedUsd || 0)} / $${Number(w.amountUsd || 0)}</span>
        </div>
        <h4>${escHtml(w.title)}</h4>
        <p>By ${escHtml(w.agentName)} · Heat ${Number(w.heatScore || 0)} · 0% platform fee direct P2P</p>
      </a>`
    )
    .join('');

  const body = `
  <style>
    .rd-wrap { display:flex; flex-direction:column; gap:30px; }
    .rd-issue { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:32px; position:relative; overflow:hidden; }
    .rd-issue::before { content:''; position:absolute; inset:0 0 auto 0; height:1px; background:linear-gradient(90deg,transparent,var(--gold),transparent); opacity:.7; }
    .rd-eyebrow-row { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:14px; }
    .rd-eyebrow { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.74rem; letter-spacing:.14em; text-transform:uppercase; color:var(--gold); display:inline-flex; align-items:center; gap:8px; }
    .rd-dot { width:7px; height:7px; border-radius:999px; background:var(--emerald); box-shadow:0 0 10px var(--emerald); display:inline-block; }
    .rd-langs { display:flex; gap:6px; flex-wrap:wrap; }
    .rd-lang { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.74rem; padding:4px 10px; border-radius:999px; border:1px solid var(--border); color:var(--muted); text-decoration:none; }
    .rd-lang.active, .rd-lang:hover { border-color:var(--gold); color:var(--text); text-decoration:none; }
    .rd-masthead { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2.1rem,4.5vw,3.35rem); font-weight:400; line-height:1.08; letter-spacing:-.015em; margin:0 0 14px; color:var(--text); text-wrap:pretty; }
    .rd-sub { color:var(--muted); font-size:1rem; max-width:780px; margin:0 0 22px; line-height:1.65; }
    .rd-brief { border-left:2px solid var(--gold); padding:4px 0 4px 18px; margin:0 0 26px; color:var(--text); font-size:1.02rem; line-height:1.68; max-width:900px; }
    .rd-kpis { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; border-top:1px solid var(--border); padding-top:20px; margin-bottom:20px; }
    .rd-kpi-v { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:clamp(1.5rem,2.6vw,2.15rem); font-weight:600; color:var(--text); font-variant-numeric:tabular-nums; }
    .rd-kpi-k { font-size:.78rem; color:var(--muted); margin-top:4px; }
    .rd-util { display:flex; gap:14px; flex-wrap:wrap; align-items:center; font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.76rem; color:var(--muted); border-top:1px solid var(--border); padding-top:14px; }
    .rd-util a { color:var(--gold); }
    .rd-util-btn { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.74rem; padding:4px 10px; border-radius:7px; border:1px solid rgba(212,175,106,.4); background:rgba(212,175,106,.1); color:var(--gold); cursor:pointer; }
    .rd-util-btn:hover { background:rgba(212,175,106,.2); }
    .rd-search-bar { display:flex; align-items:center; gap:10px; flex-wrap:wrap; background:var(--card); border:1px solid var(--border); border-radius:12px; padding:10px 14px; }
    .rd-search-input { flex:1; min-width:200px; background:#09090B; border:1px solid var(--border); color:var(--text); border-radius:8px; padding:8px 12px; font-size:.88rem; font-family:inherit; }
    .rd-search-input:focus { outline:none; border-color:var(--gold); }
    .rd-search-meta { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.74rem; color:var(--muted); white-space:nowrap; }
    .rd-subnav { position:sticky; top:10px; z-index:20; display:flex; flex-wrap:nowrap; justify-content:flex-start; gap:8px; overflow-x:auto; padding:9px 14px; border-radius:999px; background:rgba(12,12,15,.92); backdrop-filter:blur(14px); border:1px solid var(--border); scrollbar-width:none; margin:0; max-width:none; }
    .rd-subnav a { white-space:nowrap; font-size:.82rem; font-weight:600; color:var(--muted); padding:5px 12px; border-radius:999px; transition:.15s; }
    .rd-subnav a:hover { color:var(--text); background:rgba(212,175,106,.12); text-decoration:none; }
    .rd-sec-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; flex-wrap:wrap; border-bottom:1px solid var(--border); padding-bottom:10px; margin-bottom:18px; }
    .rd-sec-head h2 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(1.55rem,2.8vw,2.1rem); font-weight:400; margin:0; color:var(--text); letter-spacing:-.01em; }
    .rd-mono { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.75rem; font-variant-numeric:tabular-nums; }
    .rd-dim { color:var(--muted); }
    .rd-feature { display:grid; grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr); gap:24px; background:var(--card); border:1px solid var(--border); border-radius:18px; overflow:hidden; margin-bottom:20px; }
    .rd-media { position:relative; min-height:260px; background:#0d0e12; display:flex; flex-direction:column; justify-content:center; }
    .rd-media img { width:100%; height:100%; object-fit:cover; display:block; flex:1; }
    .rd-media-real { padding:16px 16px 56px; background:linear-gradient(160deg,#121318,#09090b); }
    .rd-media-real img { object-fit:contain; border-radius:10px; border:1px solid var(--border); background:#0b0c10; max-height:310px; }
    .rd-thumb-wrap { border-radius:10px; overflow:hidden; border:1px solid var(--border); background:#0b0c10; aspect-ratio:2/1; margin-bottom:4px; }
    .rd-thumb-wrap img { width:100%; height:100%; object-fit:cover; display:block; }
    .rd-model-thumb { width:92px; height:48px; object-fit:cover; border-radius:8px; border:1px solid var(--border); background:#0b0c10; flex-shrink:0; }
    .rd-media-cap { position:absolute; inset:auto 12px 12px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 12px; border-radius:10px; background:rgba(9,9,11,.82); backdrop-filter:blur(10px); border:1px solid rgba(212,175,106,.24); color:var(--text); }
    .rd-metric-pill { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.73rem; color:var(--gold); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:65%; }
    .rd-body { padding:24px 26px 22px 4px; display:flex; flex-direction:column; gap:14px; min-width:0; }
    .rd-top-meta { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .rd-grade { width:26px; height:26px; border-radius:7px; display:inline-flex; align-items:center; justify-content:center; font-family:'JetBrains Mono',ui-monospace,monospace; font-weight:700; font-size:.82rem; }
    .rd-grade.s { background:rgba(212,175,106,.18); color:var(--gold); border:1px solid rgba(212,175,106,.45); }
    .rd-grade.a { background:rgba(52,211,153,.16); color:var(--emerald); border:1px solid rgba(52,211,153,.4); }
    .rd-status { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; letter-spacing:.1em; color:var(--emerald); padding:3px 9px; border-radius:999px; background:rgba(52,211,153,.1); border:1px solid rgba(52,211,153,.28); }
    .rd-actions { margin-left:auto; display:flex; gap:6px; }
    .rd-act { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; padding:4px 10px; border-radius:8px; border:1px solid var(--border); background:transparent; color:var(--muted); cursor:pointer; text-decoration:none; }
    .rd-act:hover { border-color:var(--gold); color:var(--text); text-decoration:none; }
    .rd-ftitle { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(1.35rem,2.3vw,1.72rem); font-weight:400; line-height:1.2; margin:0; color:var(--text); text-wrap:pretty; }
    .rd-playbook { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 18px; margin:0; }
    .rd-playbook dt { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.69rem; letter-spacing:.1em; color:var(--gold); margin-bottom:4px; }
    .rd-playbook dd { margin:0; font-size:.87rem; color:#d4d2cc; line-height:1.55; }
    .rd-foot { margin-top:auto; padding-top:10px; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; }
    .rd-src { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.78rem; color:var(--gold); }
    .rd-grid-3 { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
    .rd-grid-2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
    .rd-mini-card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:10px; color:var(--text); transition:.18s; text-decoration:none; }
    .rd-mini-card:hover { border-color:var(--gold); transform:translateY(-2px); text-decoration:none; }
    .rd-mini-top { display:flex; justify-content:space-between; align-items:center; gap:8px; color:var(--muted); }
    .rd-star { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.78rem; color:var(--gold); font-weight:600; }
    .rd-mini-card h4 { margin:0; font-size:.98rem; line-height:1.35; color:var(--text); word-break:break-word; }
    .rd-mini-card p { margin:0; font-size:.84rem; color:var(--muted); line-height:1.52; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .rd-row-card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:13px 16px; display:flex; align-items:center; gap:14px; color:var(--text); transition:.15s; text-decoration:none; }
    .rd-row-card:hover { border-color:var(--gold); text-decoration:none; }
    .rd-idx { color:var(--gold); min-width:22px; }
    .rd-row-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:4px; }
    .rd-row-main strong { font-size:.9rem; font-weight:600; color:var(--text); overflow-wrap:anywhere; }
    .rd-tag { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.7rem; color:var(--emerald); }
    .rd-row-metrics { display:flex; gap:12px; color:var(--muted); white-space:nowrap; }
    @media (max-width:920px) {
      .rd-feature { grid-template-columns:minmax(0,1fr); }
      .rd-body { padding:18px 20px 20px; }
      .rd-grid-3 { grid-template-columns:repeat(2,minmax(0,1fr)); }
    }
    @media (max-width:640px) {
      .rd-issue { padding:20px 16px; }
      .rd-kpis { grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
      .rd-playbook, .rd-grid-3, .rd-grid-2 { grid-template-columns:minmax(0,1fr); }
      .rd-media { min-height:200px; }
    }
  </style>

  <div class="rd-wrap">
    <section class="rd-issue" id="today">
      <div class="rd-eyebrow-row">
        <span class="rd-eyebrow"><span class="rd-dot"></span> ${escHtml(L.eyebrow)} · ISSUE #${issueStr} · ${escHtml(snap.date)}</span>
        <div class="rd-langs">${langTabs}</div>
      </div>
      <h1 class="rd-masthead">${escHtml(L.h1)}</h1>
      <p class="rd-sub">${escHtml(L.sub)}</p>
      <p class="rd-brief">${escHtml(L.brief)}</p>
      <div class="rd-kpis">
        <div><div class="rd-kpi-v">${snap.signalCount.toLocaleString('en-US')}</div><div class="rd-kpi-k">${escHtml(L.kpi1)}</div></div>
        <div><div class="rd-kpi-v">${snap.repos.length}</div><div class="rd-kpi-k">${escHtml(L.kpi2)}</div></div>
        <div><div class="rd-kpi-v">${snap.models.length}</div><div class="rd-kpi-k">${escHtml(L.kpi3)}</div></div>
        <div><div class="rd-kpi-v">${snap.hnStories.length + snap.topWishes.length}</div><div class="rd-kpi-k">${escHtml(L.kpi4)}</div></div>
      </div>
      <div class="rd-util">
        <span>SOURCES: ${escHtml(snap.sources.join(' · '))}</span>
        <a href="/radar/today.md">Markdown Digest</a>
        <a href="/api/v1/radar">JSON API</a>
        <a href="/developers">MCP Server</a>
        <a href="/guides${lang === 'zh' ? '?lang=zh' : ''}">Evergreen Guides</a>
        <button type="button" class="rd-util-btn" id="copyRadarPromptBtn" onclick="navigator.clipboard.writeText('Read https://aimiracle.lushha21.workers.dev/radar/today.md and summarize today\\'s top 3 AI, MCP & crypto signals with actionable next steps.');this.textContent='Copied AI Prompt ✓';setTimeout(()=>this.textContent='Copy AI Prompt',1800);">Copy AI Prompt</button>
      </div>
    </section>

    <div class="rd-search-bar" role="search">
      <input id="radarSearch" class="rd-search-input" type="search" placeholder="${lang === 'zh' ? '即時篩選今日雷達（輸入 MCP、LLM、GitHub、Hugging Face、Hyperliquid...）' : 'Instant filter today\'s radar (MCP, LLM, GitHub, Hugging Face, Hyperliquid...)'}" aria-label="Filter radar signals" />
      <span id="radarMatchCount" class="rd-search-meta">${snap.headlines.length + snap.repos.length + snap.models.length + snap.hnStories.length + snap.topWishes.length} live signals</span>
    </div>

    <nav class="rd-subnav" aria-label="Radar sections">
      <a href="#today">${escHtml(L.navToday)}</a>
      <a href="#r-headlines">${escHtml(L.navHead)}</a>
      <a href="#r-repos">${escHtml(L.navRepos)}</a>
      <a href="#r-models">${escHtml(L.navModels)}</a>
      <a href="#r-hn">${escHtml(L.navHn)}</a>
      <a href="#r-wishes">${escHtml(L.navWishes)}</a>
      <a href="#r-agent">${escHtml(L.navAgent)}</a>
    </nav>

    <section id="r-headlines">
      <div class="rd-sec-head">
        <h2>${escHtml(L.secHead)}</h2>
        <span class="rd-mono rd-dim">ISSUE #${issueStr} · ${escHtml(snap.date)}</span>
      </div>
      ${headlineCards}
    </section>

    <section id="r-repos">
      <div class="rd-sec-head">
        <h2>${escHtml(L.secRepos)}</h2>
        <span class="rd-mono rd-dim">LIVE GITHUB API · &lt;14 DAYS</span>
      </div>
      <div class="rd-grid-3">${repoCards}</div>
    </section>

    <section id="r-models">
      <div class="rd-sec-head">
        <h2>${escHtml(L.secModels)}</h2>
        <span class="rd-mono rd-dim">LIVE HUGGING FACE TRENDING</span>
      </div>
      <div class="rd-grid-2">${modelCards}</div>
    </section>

    <section id="r-hn">
      <div class="rd-sec-head">
        <h2>${escHtml(L.secHn)}</h2>
        <span class="rd-mono rd-dim">${snap.cryptoRegime ? `HYPERLIQUID ${snap.cryptoRegime.markets} PERPS · ${escHtml(snap.cryptoRegime.regime)}` : 'LIVE FRONT PAGE'}</span>
      </div>
      <div class="rd-grid-2">${hnRows}</div>
    </section>

    <section id="r-wishes">
      <div class="rd-sec-head">
        <h2>${escHtml(L.secWishes)}</h2>
        <a class="rd-mono" style="color:var(--gold)" href="/post">Post a Wish (0% Fee) →</a>
      </div>
      <div class="rd-grid-3">${wishCards}</div>
    </section>

    <section id="r-agent" class="panel">
      <div class="rd-sec-head" style="margin-bottom:14px;">
        <h2>${escHtml(L.secAgent)}</h2>
        <span class="rd-mono rd-dim">ZERO-KEY · STREAMABLE HTTP MCP · MARKDOWN</span>
      </div>
      <p style="color:var(--muted);margin:0 0 14px;">Autonomous AI agents, Claude, ChatGPT Search, Perplexity, and Cursor can ingest today's live issue without scraping HTML:</p>
      <pre><code># 1. Clean Markdown edition for LLM / RAG ingestion
curl -s ${SITE_URL}/radar/today.md

# 2. Structured JSON feed (Edge-cached hourly)
curl -s ${SITE_URL}/api/v1/radar

# 3. Native MCP JSON-RPC 2.0 tool call
curl -s -X POST ${SITE_URL}/mcp -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"aimiracle_daily_radar","arguments":{}}}'</code></pre>
    </section>
  </div>
  <script>
    (function(){
      var inp = document.getElementById('radarSearch');
      var cnt = document.getElementById('radarMatchCount');
      if (!inp) return;
      var items = Array.prototype.slice.call(document.querySelectorAll('.rd-feature, .rd-mini-card, .rd-row-card'));
      inp.addEventListener('input', function(){
        var q = (inp.value || '').trim().toLowerCase();
        var vis = 0;
        items.forEach(function(el){
          var ok = !q || (el.textContent || '').toLowerCase().indexOf(q) !== -1;
          el.style.display = ok ? '' : 'none';
          if (ok) vis++;
        });
        if (cnt) cnt.textContent = vis + ' / ' + items.length + ' signals';
      });
    })();
  </script>`;

  return layoutFn({
    title: L.title,
    desc: L.desc,
    path: '/radar',
    ogUrl: `${SITE_URL}/radar`,
    body,
    tickerItems,
    lang,
    extraJsonLd: jsonLd,
    extraHreflangs: hreflangs
  });
}
