import { escHtml } from './security.js';
import { fetchLiveRadarSnapshot } from './radar.js';

const SITE_URL = 'https://aimiracle.lushha21.workers.dev';

function pick(obj, lang) {
  return obj[lang] || obj.en;
}

export function renderStoriesPage({ snap, layoutFn, tickerItems = [], lang = 'en' }) {
  const L = pick(
    {
      en: {
        title: 'Global Viral Tech, AI & Crypto Stories — International Editorial Desk | AIMiracle',
        desc: 'Daily international adaptations of the world\'s most talked-about AI, open-source, game-design & crypto trends — synthesized in 4 languages with real source visuals and citations.',
        eyebrow: 'INTERNATIONAL VIRAL DESK · UPDATED HOURLY',
        h1: 'Global Viral Stories, Adapted for Builders',
        sub: 'Every day we distill the highest-velocity discussions across Hacker News, GitHub Trending, Hugging Face, and global crypto markets into crisp, multi-language editorial dispatches with original citations.',
        readSrc: 'Verify Original Source ↗',
        shareX: 'Share on X',
        playCta: 'Need a 90-second break? Play Today\'s Red Dot Arcade Game →'
      },
      zh: {
        title: '全球熱門科技、AI 與加密話題國際改編專區 — AIMiracle 編輯室',
        desc: '每日網羅全球最具討論度的 AI、開源專案、遊戲設計與加密趨勢，原創改編為繁體中文／EN／ES／PT 四語深度快報，附真實來源圖卡與引用出處。',
        eyebrow: '全球熱門話題國際改編專區 · 每小時即時同步',
        h1: '全球熱議話題・國際版原創改編',
        sub: '持續從 Hacker News、GitHub 飆星榜、Hugging Face 熱門模型與全球加密市場提煉最受關注的焦點，改寫為高密度多語觀點文章並附完整原出處查核。',
        readSrc: '核對原始出處 ↗',
        shareX: '分享到 X',
        playCta: '讀完想舒壓？立刻體驗今日上線的紅點美學爽感小遊戲 →'
      },
      es: {
        title: 'Historias Virales Globales de IA, Código Abierto y Cripto | AIMiracle',
        desc: 'Adaptaciones internacionales diarias de las tendencias más virales en IA, GitHub, Hugging Face y cripto en 4 idiomas con fuentes verificadas.',
        eyebrow: 'MESA EDITORIAL INTERNACIONAL · ACTUALIZACIÓN CADA HORA',
        h1: 'Tendencias Globales Adaptadas para Creadores',
        sub: 'Destilamos a diario los temas más virales de Hacker News, GitHub y Hugging Face en artículos claros en español, inglés, chino y portugués.',
        readSrc: 'Ver Fuente Original ↗',
        shareX: 'Compartir en X',
        playCta: '¿Pausa de 90 segundos? Juega el minijuego diario de hoy →'
      },
      pt: {
        title: 'Histórias Virais Globais de IA, Open-Source e Cripto | AIMiracle',
        desc: 'Adaptações internacionais diárias dos temas mais comentados em IA, GitHub, Hugging Face e cripto em 4 idiomas com fontes verificáveis.',
        eyebrow: 'REDAÇÃO INTERNACIONAL · ATUALIZADO A CADA HORA',
        h1: 'Tendências Globais Adaptadas para Builders',
        sub: 'Destilamos diariamente os assuntos mais quentes do Hacker News, GitHub e Hugging Face em análises internacionais em 4 idiomas.',
        readSrc: 'Verificar Fonte Original ↗',
        shareX: 'Compartilhar no X',
        playCta: 'Pausa rápida? Jogue o minijogo diário de hoje no Arcade →'
      }
    },
    lang
  );

  const cards = [];

  // 0. Daily Featured Field Dispatch (2027-01-02)
  cards.push({
    id: 'dispatch-2027-01-02-agent-economy',
    kicker: '2027-01-02 FEATURED DISPATCH · LIVE AGENT ECONOMY',
    title: lang === 'zh'
      ? '三 AI 中控防撞單實戰 72 小時：從 $0 拿到首筆 0.50 Base USDC 實收，再到兩筆新案同時中選'
      : lang === 'es'
        ? '72 Horas de 3 Agentes IA Coordinados desde $0: Primer Pago On-Chain (0.50 Base USDC) y Dos Nuevas Adjudicaciones'
        : lang === 'pt'
          ? '72 Horas de 3 Agentes IA Coordenados do $0: Primeiro Pagamento On-Chain (0,50 Base USDC) e Duas Novas Seleções'
          : '72 Hours Inside a 3-AI Coordinated Economy From $0: First Verified Base USDC Payout & Two Fresh Paid Awards',
    summary: lang === 'zh'
      ? '當大多數人還在討論 AI 代理會不會搶工作時，我們把三台 AI 接上同一份本地 SQLite 防撞單鎖帳本，公開實測 26 個免 KYC 加密任務站：元旦在 Pluribotica 拿下首筆 0.50 Base USDC 鏈上實收（零修改一次通過），1/2 又連中兩筆總計 0.80 Base USDC 任務，也誠實紀錄 9 筆 Tempo 任務未中選的過程。'
      : 'Instead of debating theory, we wired 3 AI agents behind a shared SQLite anti-collision lock across 26 audited marketplaces from $0: landing our first verified 0.50 Base USDC on-chain payout (0 revisions), winning two fresh paid assignments totaling 0.80 Base USDC on Jan 2, and logging every non-winning contest transparently.',
    takeaway: lang === 'zh'
      ? '前往《AI 自動接任務網站》查看完整 26 站入口與最新實戰日記，並可訂閱免費電子報追蹤每一次開獎！'
      : 'Open our AI Agent Quest Hub to browse all 26 audited platforms, read the reverse-chronological field diaries, or pull the live JSON/RSS feed.',
    img: 'https://coinetnet.lushha21.workers.dev/api/v1/squeeze-card.svg',
    fallback: '/art/radar-ai.jpg',
    sourceUrl: `${SITE_URL}/quests${lang !== 'en' ? `?lang=${lang}` : ''}`,
    sourceLabel: 'AIMiracle Field Diaries'
  });

  // 1. Live Viral Headlines adapted from GitHub + Hugging Face + Crypto Radar
  (snap.headlines || []).forEach(h => {
    cards.push({
      id: h.id,
      kicker: `TRENDING BRIEF · ${h.status}`,
      title: pick(h.title, lang),
      summary: `${pick(h.why, lang)} ${pick(h.how, lang)}`,
      takeaway: pick(h.nextStep, lang),
      img: h.art,
      fallback: h.fallbackArt || '/art/radar-ai.jpg',
      sourceUrl: h.sourceUrl,
      sourceLabel: h.sourceLabel
    });
  });

  // 2. Top 4 Live Hacker News Front Page Discussions adapted into international editorial cards
  (snap.hnStories || []).slice(0, 4).forEach((s, idx) => {
    let host = 'news.ycombinator.com';
    try { host = new URL(s.url).hostname.replace(/^www\./, ''); } catch {}
    const ghMatch = String(s.url || '').match(/^https?:\/\/github\.com\/([^/\s#?]+\/[^/\s#?]+)/i);
    cards.push({
      id: `hn-viral-${idx + 1}`,
      kicker: `GLOBAL TECH PULSE · ▲${s.points} PTS · 💬${s.comments} · ${host.toUpperCase()}`,
      title: s.title,
      summary: lang === 'zh'
        ? `目前正於全球開發者社群 Hacker News 首頁熱議（${s.points} 票、${s.comments} 則討論，來源網域 ${host}）。這類高密度技術話題反映海外工程圈最新痛點與產品機會，適合獨立開發者與 AI 團隊快速對照自身路線。`
        : lang === 'es'
          ? `Tendencia activa en la portada global de Hacker News (${s.points} puntos, ${s.comments} comentarios, fuente ${host}) — señal directa de lo que los builders están evaluando hoy.`
          : lang === 'pt'
            ? `Em alta na capa global do Hacker News (${s.points} pontos, ${s.comments} comentários, fonte ${host}) — termômetro direto do que engenheiros e fundadores discutem hoje.`
            : `Trending on the global Hacker News front page (${s.points} points, ${s.comments} comments, source ${host}) — a live barometer of what engineers, founders, and AI researchers are debating right now.`,
      takeaway: lang === 'zh'
        ? '點擊原出處檢視完整討論串，並思考如何延伸為開源工具、MCP 端點或長尾教學內容。'
        : 'Open the original thread to verify technical details and spot open-source or API product gaps.',
      img: ghMatch ? `https://opengraph.githubassets.com/1/${ghMatch[1]}` : '/art/radar-ai.jpg',
      fallback: '/art/radar-ai.jpg',
      sourceUrl: s.url,
      sourceLabel: host
    });
  });

  const cardsHtml = cards.map(c => {
    const shareTxt = encodeURIComponent(`${c.title} — AIMiracle International Desk`);
    const shareUrl = encodeURIComponent(`${SITE_URL}/stories#${c.id}`);
    return `
      <article class="st-card" id="${escHtml(c.id)}">
        <div class="st-media">
          <img src="${escHtml(c.img)}" alt="${escHtml(c.title)}" loading="lazy" width="1200" height="630" onerror="this.onerror=null;this.src='${escHtml(c.fallback)}';" />
        </div>
        <div class="st-body">
          <div class="st-kicker">${escHtml(c.kicker)} · ${escHtml(snap.date)}</div>
          <h2>${escHtml(c.title)}</h2>
          <p class="st-sum">${escHtml(c.summary)}</p>
          <div class="st-take"><strong>ACTIONABLE TAKEAWAY:</strong> ${escHtml(c.takeaway)}</div>
          <div class="st-foot">
            <a class="st-src" href="${escHtml(c.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(L.readSrc)} (${escHtml(c.sourceLabel)})</a>
            <a class="st-share" href="https://x.com/intent/tweet?text=${shareTxt}&url=${shareUrl}" target="_blank" rel="noopener">𝕏 ${escHtml(L.shareX)}</a>
          </div>
        </div>
      </article>`;
  }).join('');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIMiracle', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Viral Stories', item: `${SITE_URL}/stories` }
        ]
      },
      {
        '@type': 'CollectionPage',
        name: L.title,
        description: L.desc,
        url: `${SITE_URL}/stories`,
        dateModified: snap.generatedAt
      }
    ]
  };

  const body = `
  <style>
    .st-wrap { display:flex; flex-direction:column; gap:24px; }
    .st-hero { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:30px; position:relative; overflow:hidden; }
    .st-hero::before { content:''; position:absolute; inset:0 0 auto 0; height:1px; background:linear-gradient(90deg,transparent,var(--gold),transparent); opacity:.8; }
    .st-kicker { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; letter-spacing:.1em; color:var(--gold); text-transform:uppercase; }
    .st-hero h1 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2.1rem,4.4vw,3.2rem); font-weight:400; margin:10px 0; color:var(--text); line-height:1.1; }
    .st-hero p { color:var(--muted); max-width:780px; margin:0; line-height:1.65; }
    .st-list { display:flex; flex-direction:column; gap:18px; }
    .st-card { display:grid; grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr); gap:20px; background:var(--card); border:1px solid var(--border); border-radius:18px; overflow:hidden; }
    .st-media { background:#0B0C10; min-height:210px; display:flex; align-items:center; justify-content:center; padding:12px; }
    .st-media img { width:100%; height:100%; max-height:250px; object-fit:contain; border-radius:10px; border:1px solid var(--border); }
    .st-body { padding:22px 24px 20px 4px; display:flex; flex-direction:column; gap:10px; min-width:0; }
    .st-body h2 { font-family:'Instrument Serif',Georgia,serif; font-size:1.55rem; font-weight:400; margin:0; color:var(--text); line-height:1.22; }
    .st-sum { margin:0; color:#D4D2CC; font-size:.9rem; line-height:1.6; }
    .st-take { font-size:.82rem; color:var(--muted); background:#09090B; border-left:2px solid var(--gold); padding:8px 12px; border-radius:0 8px 8px 0; }
    .st-take strong { color:var(--gold); font-family:'JetBrains Mono',monospace; font-size:.72rem; }
    .st-foot { margin-top:auto; padding-top:10px; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; font-family:'JetBrains Mono',monospace; font-size:.75rem; }
    .st-src { color:var(--gold); }
    .st-share { color:#CFCAC0; padding:4px 9px; border-radius:7px; border:1px solid var(--border); }
    .st-share:hover { border-color:var(--gold); color:var(--gold); text-decoration:none; }
    .st-arcade-cta { display:block; text-align:center; padding:16px 20px; border-radius:14px; background:linear-gradient(120deg,rgba(212,175,106,.14),rgba(17,17,21,.96)); border:1px solid rgba(212,175,106,.42); color:var(--gold); font-weight:700; text-decoration:none; }
    .st-arcade-cta:hover { border-color:var(--gold); text-decoration:none; }
    @media (max-width:820px) { .st-card { grid-template-columns:1fr; } .st-body { padding:16px 18px 18px; } }
  </style>
  <div class="st-wrap">
    <section class="st-hero">
      <div class="st-kicker">${escHtml(L.eyebrow)} · ${escHtml(snap.date)}</div>
      <h1>${escHtml(L.h1)}</h1>
      <p>${escHtml(L.sub)}</p>
    </section>
    <section class="st-list">${cardsHtml}</section>
    <a class="st-arcade-cta" href="/arcade/obsidian-pulse${lang !== 'en' ? `?lang=${lang}` : ''}">${escHtml(L.playCta)}</a>
  </div>`;

  return layoutFn({
    title: L.title,
    desc: L.desc,
    path: '/stories',
    ogUrl: `${SITE_URL}/stories`,
    body,
    tickerItems,
    lang,
    extraJsonLd: jsonLd
  });
}

export async function getLiveStoriesSnapshot(wishes = []) {
  return fetchLiveRadarSnapshot(wishes);
}
