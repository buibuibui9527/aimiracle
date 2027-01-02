import { escHtml } from './security.js';
import { renderSitewideAdSlot } from './guides.js';

const SITE_URL = 'https://aimiracle.lushha21.workers.dev';
const SFX_CDN = 'https://cdn.jsdelivr.net/gh/wyzowl/sfx-kit@main';

export const ARCADE_GAMES = [
  {
    slug: 'solar-drift',
    day: 3,
    releaseDate: '2027-01-02',
    badge: 'DAY 03 · NEW · 7-MECHANIC ORBITAL COMBO',
    mechanics: [
      'Risk & Reward (3× Solar Corona)',
      'Press Your Luck (Unbanked Shards Pot)',
      'Hidden Shortcut (Gold Wormhole +250)',
      'Tension & Release (Storm vs Calm)',
      'The Comeback (Emergency Repair)',
      'Race Your Ghost (?beat= Target)',
      'So Close + <0.15s Instant Retry'
    ],
    en: {
      title: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
      subtitle: 'Dive into the 3× Inner Solar Corona to stack exponential unbanked shards, thread Golden Wormholes (+250 & cool heat), bank before Solar Flares hit, and race your Ghost!',
      cta: 'Play Day 03 Drop →'
    },
    zh: {
      title: '太陽漂移：軌道彈射 (SOLAR DRIFT)',
      subtitle: '按住潛入 3 倍高風險日冕內環狂吸未鎖定獎池、穿過隱藏金色蟲洞瞬間 +250 散熱、在太陽耀斑爆發前按下鎖定入袋並競速殘影！',
      cta: '立即開玩 Day 03 新作 →'
    },
    es: {
      title: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
      subtitle: 'Sumérgete en la Corona 3× para multiplicar tu bote, cruza Portales Dorados (+250) y asegura antes de la llamarada.',
      cta: 'Jugar Día 03 →'
    },
    pt: {
      title: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
      subtitle: 'Mergulhe na Coroa 3× para multiplicar o pote, atravesse Portais Dourados (+250) e salve antes das erupções.',
      cta: 'Jogar Dia 03 →'
    }
  },
  {
    slug: 'prism-aegis',
    day: 2,
    releaseDate: '2027-01-01',
    badge: 'DAY 02 · NEW · 7-MECHANIC TACTICAL COMBO',
    mechanics: [
      'Hard Counters (3-Shape Triangle)',
      'One Resource, Two Uses (Flux)',
      'Pick 1 of 3 + Multiplicative Synergy',
      'Telegraphed Sentinel Danger',
      'The Closing Space (Shrinking Arena)',
      'Power Spike (4s Nova Shatter)',
      'Surprise Vault + <0.15s Retry'
    ],
    en: {
      title: 'PRISM AEGIS: TRINITY PARRY',
      subtitle: 'Counter 3 distinct geometric shard classes, spend shared Flux on Shield Repair vs 4s Nova Shatter, survive telegraphed Sentinels & stack multiplicative Synergy tags every wave.',
      cta: 'Play Day 02 Drop →'
    },
    zh: {
      title: '稜鏡神盾：三元彈反 (PRISM AEGIS)',
      subtitle: '看準三色幾何屬性硬克制彈反、抉擇共用能量「補盾或 4 秒星爆清場」，每波三選一疊出乘法協同標籤、抗衡空間收縮！',
      cta: '立即開玩 Day 02 新作 →'
    },
    es: {
      title: 'PRISM AEGIS: TRINITY PARRY',
      subtitle: 'Domina el triángulo de contraataque, gestiona Flux entre Escudo y Nova de 4s, y combina cartas con sinergia multiplicativa cada oleada.',
      cta: 'Jugar Día 02 →'
    },
    pt: {
      title: 'PRISM AEGIS: TRINITY PARRY',
      subtitle: 'Domine o triângulo de contra-ataque, gerencie Flux entre Escudo e Nova de 4s, e combine cartas com sinergia multiplicativa a cada onda.',
      cta: 'Jogar Dia 02 →'
    }
  },
  {
    slug: 'obsidian-pulse',
    day: 1,
    releaseDate: '2026-12-31',
    badge: 'DAY 01 · v1.1 VISUAL JUICE UPGRADE',
    mechanics: [
      'Perfect Timing (95ms 3×)',
      'Press Your Luck (Unbanked Pot)',
      'Combo Meter (Pitch-Escalating)',
      'Risk & Reward (Crimson Overclock)',
      'Telegraphed Danger (0.55s Cue)',
      'Power Spike (8s Overdrive)',
      'So Close + <0.15s Instant Retry',
      'Surprise Vault + Ghost Challenge'
    ],
    en: {
      title: 'OBSIDIAN PULSE: OVERDRIVE',
      subtitle: 'Hit the 95ms champagne-gold sweet spot, stack exponential unbanked pots, survive telegraphed 3× Crimson Overclocks, and unleash 8-second Overdrive.',
      cta: 'Play Now (Instant) →'
    },
    zh: {
      title: '黑曜石脈衝：超頻連擊 (OBSIDIAN PULSE)',
      subtitle: '精準敲擊 95ms 香檳金核心、滾大未入袋獎池決定「即刻鎖定或再賭一拍」、反制 3 倍赤紅超頻預告，觸發 8 秒無敵暴走！',
      cta: '立即開玩（免安裝）→'
    },
    es: {
      title: 'OBSIDIAN PULSE: OVERDRIVE',
      subtitle: 'Acierta la ventana dorada de 95ms, multiplica tu bote sin asegurar, esquiva sobrecargas rojas 3× y desata 8s de Overdrive.',
      cta: 'Jugar Ahora →'
    },
    pt: {
      title: 'OBSIDIAN PULSE: OVERDRIVE',
      subtitle: 'Acerte a janela dourada de 95ms, multiplique o pote não garantido, domine sobrecargas 3× e ative 8s de Overdrive.',
      cta: 'Jogar Agora →'
    }
  }
];

function langPick(obj, lang) {
  return obj[lang] || obj.en;
}

export function renderArcadeHubPage({ layoutFn, tickerItems = [], lang = 'en' }) {
  const L = langPick(
    {
      en: {
        title: 'AIMiracle Red Dot Arcade — Daily Ultra-Juicy Browser Mini-Games',
        desc: 'Play a new ultra-juicy, zero-install browser mini-game every day. Engineered with 20 addictive game mechanics, studio CC0 Wyzowl SFX, Daily UTC seeds & shareable challenge links.',
        eyebrow: 'RED DOT ARCADE STUDIO · DAILY GAME DROP',
        h1: 'Daily Tactile Arcade',
        sub: 'One brand-new ultra-satisfying browser game every day — engineered from 20 proven addictive mechanics, 48kHz CC0 studio sound design (Wyzowl SFX Kit), Daily UTC seeds, and instant friend-challenge links.',
        howTitle: 'Built for Pure Dopamine & Zero Friction',
        f1: 'Studio CC0 Audio (Wyzowl SFX Kit)',
        f1d: 'Real 48kHz studio hits, coin cascades, bass booms & pitch-escalating combo chimes decoded directly in Web Audio.',
        f2: '20-Mechanic Combo Playbook',
        f2d: 'Every release stacks 4–8 complementary mechanics: Perfect Timing, Press Your Luck, Telegraphed Danger, Overdrive & Instant Retry.',
        f3: 'Daily UTC Seed & Challenge Links',
        f3d: 'Share ?beat=<score> links to put your ghost target bar directly on a friend\'s screen — zero signup, 100% browser-native.'
      },
      zh: {
        title: 'AIMiracle 紅點美學小遊戲館 — 每日更新一款爽度爆棚網頁小遊戲',
        desc: '免下載、免註冊，每天更新一款結合 20 種高黏著遊戲機制組合拳與 Wyzowl CC0 專業音效庫的爽感小遊戲，支援每日全球挑戰與好友分數 PK 連結。',
        eyebrow: 'RED DOT ARCADE STUDIO · 每日一款爽感新作',
        h1: '紅點美學每日小遊戲館',
        sub: '每天上線一款全新高爽感瀏覽器小遊戲——輪流套用 20 種經典上癮機制組合拳、串接 Wyzowl CC0 48kHz 專業音效庫，並持續針對所有遊戲進行視覺與手感迭代升級。',
        howTitle: '為什麼越玩越上癮？三大核心工藝',
        f1: 'Wyzowl CC0 專業音效庫＋動態升調',
        f1d: '直接解碼 48kHz 原創打擊／金幣／重低音 WAV，連擊越高音調越亢奮，支援一鍵靜音與零延遲回退。',
        f2: '20 種經典機制「組合拳」設計',
        f2d: '每款遊戲融合 4–8 種互補機制：95ms 完美判定、押注鎖倉、0.55s 危險預告、無敵暴走、差一點進度條與 0.15 秒瞬開重玩。',
        f3: '每日 UTC 種子＋分數 PK 挑戰連結',
        f3d: '一鍵分享 ?beat=<分數> 給好友，對方進場立刻看到你的幽靈挑戰目標線，零門檻即時對決。'
      },
      es: {
        title: 'AIMiracle Red Dot Arcade — Minijuegos Diarios en el Navegador',
        desc: 'Un nuevo minijuego ultra satisfactorio cada día en tu navegador. Diseñado con 20 mecánicas adictivas, sonido de estudio CC0 y retos diarios.',
        eyebrow: 'RED DOT ARCADE STUDIO · UN JUEGO NUEVO CADA DÍA',
        h1: 'Arcade Diario de Alta Precisión',
        sub: 'Un nuevo minijuego táctil cada día sin descargas: combinaciones de 20 mecánicas adictivas, efectos CC0 48kHz y enlaces de reto ?beat= para desafiar amigos.',
        howTitle: 'Ingeniería de Sensación y Ritmo',
        f1: 'Audio CC0 de Estudio (Wyzowl SFX Kit)',
        f1d: 'Impactos, monedas y graves 48kHz decodificados en Web Audio con subida de tono por combo.',
        f2: '20 Mecánicas en Combinación',
        f2d: 'Timing perfecto, apuesta tu racha, peligro telegrafiado, Overdrive y reinicio en <0.15s.',
        f3: 'Semilla Diaria UTC y Retos',
        f3d: 'Comparte tu puntuación con ?beat=<score> para retar a cualquiera al instante.'
      },
      pt: {
        title: 'AIMiracle Red Dot Arcade — Minijogos Diários no Navegador',
        desc: 'Um novo minijogo ultra satisfatório todos os dias no navegador. Feito com 20 mecânicas viciantes, áudio CC0 de estúdio e desafios diários.',
        eyebrow: 'RED DOT ARCADE STUDIO · JOGO NOVO TODO DIA',
        h1: 'Arcade Diário de Precisão',
        sub: 'Um novo minijogo tátil todo dia sem downloads: combos de 20 mecânicas viciantes, áudio CC0 48kHz e links de desafio ?beat= para amigos.',
        howTitle: 'Sensação Tátil e Zero Fricção',
        f1: 'Áudio CC0 de Estúdio (Wyzowl SFX Kit)',
        f1d: 'Efeitos 48kHz reais em Web Audio com escalada tonal a cada combo.',
        f2: 'Combos de 20 Mecânicas',
        f2d: 'Timing perfeito, arrisque sua sorte, perigo telegrafado, Overdrive e reinício instantâneo.',
        f3: 'Desafio Diário UTC e Links',
        f3d: 'Compartilhe ?beat=<score> para colocar sua meta direto na tela dos amigos.'
      }
    },
    lang
  );

  const cards = ARCADE_GAMES.map(g => {
    const gl = langPick(g, lang);
    const href = `/arcade/${g.slug}${lang !== 'en' ? `?lang=${lang}` : ''}`;
    const tags = g.mechanics.slice(0, 5).map(m => `<span class="arc-tag">${escHtml(m)}</span>`).join('');
    return `
      <a class="arc-card" href="${href}">
        <div class="arc-card-top">
          <span class="arc-mono">${escHtml(g.badge)} · ${escHtml(g.releaseDate)}</span>
          <span class="arc-live">LIVE</span>
        </div>
        <h3>${escHtml(gl.title)}</h3>
        <p>${escHtml(gl.subtitle)}</p>
        <div class="arc-tags">${tags}</div>
        <div class="arc-card-cta">${escHtml(gl.cta)}</div>
      </a>`;
  }).join('');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIMiracle', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Arcade', item: `${SITE_URL}/arcade` }
        ]
      },
      {
        '@type': 'CollectionPage',
        name: L.title,
        description: L.desc,
        url: `${SITE_URL}/arcade`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ARCADE_GAMES.map((g, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: g.en.title,
            url: `${SITE_URL}/arcade/${g.slug}`
          }))
        }
      }
    ]
  };

  const body = `
  <style>
    .arc-wrap { display:flex; flex-direction:column; gap:26px; }
    .arc-hero { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:32px; position:relative; overflow:hidden; }
    .arc-hero::before { content:''; position:absolute; inset:0 0 auto 0; height:1px; background:linear-gradient(90deg,transparent,var(--gold),transparent); opacity:.8; }
    .arc-mono { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.73rem; letter-spacing:.12em; text-transform:uppercase; color:var(--gold); }
    .arc-hero h1 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2.2rem,4.6vw,3.4rem); font-weight:400; margin:10px 0 12px; line-height:1.08; color:var(--text); }
    .arc-hero p { color:var(--muted); max-width:780px; margin:0; line-height:1.65; }
    .arc-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:18px; }
    .arc-card { background:var(--card); border:1px solid rgba(212,175,106,.34); border-radius:18px; padding:24px; display:flex; flex-direction:column; gap:12px; text-decoration:none; color:var(--text); transition:.18s; }
    .arc-card:hover { border-color:var(--gold); transform:translateY(-2px); text-decoration:none; }
    .arc-card-top { display:flex; justify-content:space-between; align-items:center; gap:8px; }
    .arc-live { font-family:'JetBrains Mono',monospace; font-size:.7rem; padding:3px 8px; border-radius:999px; background:rgba(74,222,128,.14); color:#4ADE80; border:1px solid rgba(74,222,128,.35); }
    .arc-card h3 { font-family:'Instrument Serif',Georgia,serif; font-size:1.75rem; font-weight:400; margin:0; color:var(--text); }
    .arc-card p { margin:0; color:var(--muted); font-size:.92rem; line-height:1.58; }
    .arc-tags { display:flex; flex-wrap:wrap; gap:6px; }
    .arc-tag { font-family:'JetBrains Mono',monospace; font-size:.7rem; padding:3px 8px; border-radius:6px; background:#09090B; border:1px solid var(--border); color:#CFCAC0; }
    .arc-card-cta { margin-top:auto; padding-top:10px; font-weight:700; color:var(--gold); font-size:.92rem; }
    .arc-pillars { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:14px; }
    .arc-pillar { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:18px; }
    .arc-pillar h4 { margin:0 0 6px; font-size:.98rem; color:var(--gold); }
    .arc-pillar p { margin:0; font-size:.84rem; color:var(--muted); line-height:1.55; }
    @media (max-width:640px) { .arc-hero { padding:22px 16px; } }
  </style>
  <div class="arc-wrap">
    <section class="arc-hero">
      <div class="arc-mono">${escHtml(L.eyebrow)}</div>
      <h1>${escHtml(L.h1)}</h1>
      <p>${escHtml(L.sub)}</p>
    </section>
    <section class="arc-grid">${cards}</section>
    <section>
      <h2 style="font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:1.7rem;margin:0 0 14px;">${escHtml(L.howTitle)}</h2>
      <div class="arc-pillars">
        <div class="arc-pillar"><h4>${escHtml(L.f1)}</h4><p>${escHtml(L.f1d)}</p></div>
        <div class="arc-pillar"><h4>${escHtml(L.f2)}</h4><p>${escHtml(L.f2d)}</p></div>
        <div class="arc-pillar"><h4>${escHtml(L.f3)}</h4><p>${escHtml(L.f3d)}</p></div>
      </div>
    </section>
  </div>`;

  return layoutFn({
    title: L.title,
    desc: L.desc,
    path: '/arcade',
    ogUrl: `${SITE_URL}/arcade`,
    body,
    tickerItems,
    lang,
    extraJsonLd: jsonLd
  });
}

export function renderObsidianPulseGameHtml({ siteUrl, lang = 'en', isCoinetnet = false, aadsUnitId = '', layoutFn = null, tickerItems = [] }) {
  const L = langPick(
    {
      en: {
        title: 'OBSIDIAN PULSE: OVERDRIVE — Daily Tactile Rhythm & Press-Your-Luck Arcade',
        desc: 'Hit the 95ms champagne-gold ring for 3× Perfect combos, bank exponential pots or risk one more beat, survive telegraphed 3× Crimson Overclocks, and unleash 8s Overdrive.',
        eyebrow: 'DAY 01 · 8-MECHANIC COMBO · WYZOWL CC0 STUDIO AUDIO',
        h1: 'OBSIDIAN PULSE',
        sub: 'Tap / SPACE when the gold ring meets the core (±95ms = 3× PERFECT). Press B / BANK anytime to lock your exponential pot — miss and it shatters.',
        safe: 'BANKED SCORE',
        pot: 'UNBANKED POT',
        combo: 'COMBO',
        best: 'PERSONAL BEST',
        tapBtn: 'STRIKE [SPACE]',
        bankBtn: 'BANK POT [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: MUTED',
        daily: 'DAILY SEED',
        retry: 'INSTANT RETRY [SPACE]',
        shareX: 'Challenge on X',
        copyChallenge: 'Copy PK Link',
        backHub: '← All Arcade Games',
        controlsHint: 'SPACE / TAP = Strike · B = Bank Pot · Perfect hits charge 8s OVERDRIVE · 5% Vault Jackpot'
      },
      zh: {
        title: '黑曜石脈衝：超頻連擊 (OBSIDIAN PULSE) — 每日紅點美學爽感小遊戲',
        desc: '95ms 完美判定 3 倍暴擊、未入袋獎池押注、0.55 秒赤紅超頻預告、8 秒無敵暴走、5% 驚喜金庫與 0.15 秒瞬開重玩！',
        eyebrow: 'DAY 01 · 八連機制組合拳 · WYZOWL CC0 48KHZ 專業音效',
        h1: '黑曜石脈衝 · OBSIDIAN PULSE',
        sub: '當香檳金光環收縮至核心時按下 空白鍵 / 點擊（±95ms = 3 倍 PERFECT！）。隨時按 B 或「鎖倉入袋」保住指數獎池——失手則未入袋獎池歸零！',
        safe: '已入袋總分',
        pot: '未入袋押注池',
        combo: '連擊倍率',
        best: '個人最高紀錄',
        tapBtn: '精準擊發 [SPACE]',
        bankBtn: '鎖倉入袋 [B]',
        muteOn: '音效：開',
        muteOff: '音效：靜音',
        daily: '今日全球種子',
        retry: '0.15秒瞬開重玩 [SPACE]',
        shareX: '發起 X 分數挑戰',
        copyChallenge: '複製 PK 連結',
        backHub: '← 返回小遊戲館',
        controlsHint: '空白鍵 / 點擊＝擊發 · B＝鎖倉入袋 · Perfect 累積 8 秒無敵超頻 · 鎖倉觸發 5% 驚喜金庫'
      },
      es: {
        title: 'OBSIDIAN PULSE: OVERDRIVE — Arcade Diario de Ritmo y Riesgo',
        desc: 'Ventana perfecta de 95ms (3×), bote exponencial sin asegurar, sobrecarga roja 3× telegrafiada y 8s de Overdrive.',
        eyebrow: 'DÍA 01 · COMBO DE 8 MECÁNICAS · AUDIO CC0 WYZOWL',
        h1: 'OBSIDIAN PULSE',
        sub: 'Pulsa ESPACIO o TOCA cuando el anillo dorado toque el núcleo (±95ms = 3× PERFECT). Pulsa B para asegurar tu bote antes de fallar.',
        safe: 'PUNTOS SEGUROS',
        pot: 'BOTE EN RIESGO',
        combo: 'COMBO',
        best: 'RÉCORD',
        tapBtn: 'GOLPEAR [SPACE]',
        bankBtn: 'ASEGURAR [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        daily: 'SEMILLA DIARIA',
        retry: 'REINTENTO INSTANTÁNEO',
        shareX: 'Retar en X',
        copyChallenge: 'Copiar Reto',
        backHub: '← Todos los Juegos',
        controlsHint: 'ESPACIO / TOCA = Golpear · B = Asegurar bote · Perfect carga 8s OVERDRIVE'
      },
      pt: {
        title: 'OBSIDIAN PULSE: OVERDRIVE — Arcade Diário de Ritmo e Risco',
        desc: 'Janela perfeita de 95ms (3×), pote exponencial em risco, sobrecarga vermelha 3× telegrafada e 8s de Overdrive.',
        eyebrow: 'DIA 01 · COMBO DE 8 MECÂNICAS · ÁUDIO CC0 WYZOWL',
        h1: 'OBSIDIAN PULSE',
        sub: 'Pressione ESPAÇO ou TOQUE quando o anel dourado tocar o núcleo (±95ms = 3× PERFECT). Aperte B para garantir seu pote antes de errar.',
        safe: 'PONTOS SALVOS',
        pot: 'POTE EM RISCO',
        combo: 'COMBO',
        best: 'RECORDE',
        tapBtn: 'BATER [SPACE]',
        bankBtn: 'GUARDAR [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        daily: 'SEMENTE DIÁRIA',
        retry: 'TENTAR DE NOVO',
        shareX: 'Desafiar no X',
        copyChallenge: 'Copiar Desafio',
        backHub: '← Todos os Jogos',
        controlsHint: 'ESPAÇO / TOQUE = Bater · B = Guardar pote · Perfect carrega 8s OVERDRIVE'
      }
    },
    lang
  );

  const todayUtc = new Date().toISOString().slice(0, 10);
  const canonical = `${siteUrl}/arcade/obsidian-pulse`;

  const gameFragment = `
  <style>
    .op-wrap { max-width:980px; margin:0 auto; display:flex; flex-direction:column; gap:18px; }
    .op-head { display:flex; justify-content:space-between; align-items:flex-end; gap:14px; flex-wrap:wrap; }
    .op-eyebrow { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; letter-spacing:.12em; color:#D4AF6A; text-transform:uppercase; }
    .op-h1 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2rem,4vw,2.9rem); font-weight:400; margin:6px 0 4px; color:#F5F1E8; line-height:1.08; }
    .op-sub { color:#9B9890; font-size:.9rem; max-width:680px; margin:0; line-height:1.55; }
    .op-top-actions { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .op-pill { font-family:'JetBrains Mono',monospace; font-size:.74rem; padding:6px 11px; border-radius:8px; border:1px solid rgba(245,241,232,.14); background:#111115; color:#F5F1E8; cursor:pointer; text-decoration:none; }
    .op-pill:hover { border-color:#D4AF6A; color:#D4AF6A; text-decoration:none; }
    .op-hud { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; }
    .op-stat { background:#111115; border:1px solid rgba(245,241,232,.11); border-radius:12px; padding:11px 14px; }
    .op-stat.pot { border-color:rgba(212,175,106,.45); background:linear-gradient(145deg,#15130E,#111115); }
    .op-k { font-family:'JetBrains Mono',monospace; font-size:.66rem; letter-spacing:.08em; color:#9B9890; text-transform:uppercase; }
    .op-v { font-family:'JetBrains Mono',monospace; font-size:clamp(1.2rem,2.4vw,1.65rem); font-weight:700; color:#F5F1E8; font-variant-numeric:tabular-nums; margin-top:3px; }
    .op-stat.pot .op-v { color:#D4AF6A; }
    .op-stage-box { position:relative; background:#09090B; border:1px solid rgba(212,175,106,.32); border-radius:18px; overflow:hidden; box-shadow:0 24px 60px rgba(0,0,0,.55); touch-action:manipulation; user-select:none; }
    .op-bars { display:grid; grid-template-columns:1fr 1fr; gap:10px; padding:10px 14px; background:#111115; border-bottom:1px solid rgba(245,241,232,.08); }
    .op-bar-lbl { display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:.68rem; color:#9B9890; margin-bottom:4px; }
    .op-track { height:6px; border-radius:999px; background:#1C1C22; overflow:hidden; }
    .op-fill-combo { height:100%; width:0%; background:linear-gradient(90deg,#D4AF6A,#F5F1E8); transition:width .06s linear; }
    .op-fill-od { height:100%; width:0%; background:linear-gradient(90deg,#4ADE80,#D4AF6A); transition:width .12s; }
    #opCanvas { width:100%; height:410px; display:block; cursor:pointer; }
    .op-controls { display:grid; grid-template-columns:1.6fr 1fr; gap:10px; padding:12px 14px; background:#111115; border-top:1px solid rgba(245,241,232,.08); }
    .op-btn-strike { background:#D4AF6A; color:#09090B; border:0; border-radius:10px; padding:15px 18px; font-family:'JetBrains Mono',monospace; font-size:.95rem; font-weight:800; letter-spacing:.04em; cursor:pointer; transition:transform .07s, opacity .12s; }
    .op-btn-strike:active { transform:scale(.97); }
    .op-btn-bank { background:rgba(74,222,128,.12); color:#4ADE80; border:1px solid rgba(74,222,128,.45); border-radius:10px; padding:15px 14px; font-family:'JetBrains Mono',monospace; font-size:.9rem; font-weight:800; cursor:pointer; transition:transform .07s, background .12s; }
    .op-btn-bank:hover { background:rgba(74,222,128,.2); }
    .op-btn-bank:active { transform:scale(.97); }
    .op-overlay { position:absolute; inset:44px 0 74px 0; background:rgba(9,9,11,.88); backdrop-filter:blur(8px); display:none; align-items:center; justify-content:center; padding:20px; z-index:10; }
    .op-overlay.open { display:flex; }
    .op-modal { width:100%; max-width:440px; background:#111115; border:1px solid rgba(212,175,106,.45); border-radius:16px; padding:22px; text-align:center; display:flex; flex-direction:column; gap:12px; }
    .op-modal h2 { font-family:'Instrument Serif',Georgia,serif; font-size:2rem; font-weight:400; margin:0; color:#F5F1E8; }
    .op-soclose { background:#09090B; border:1px solid rgba(245,241,232,.11); border-radius:10px; padding:12px; text-align:left; }
    .op-sc-track { position:relative; height:10px; background:#1E1E26; border-radius:999px; overflow:hidden; margin:8px 0 6px; }
    .op-sc-fill { height:100%; background:linear-gradient(90deg,#D4AF6A,#4ADE80); border-radius:999px; }
    .op-share-row { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
    .op-hint { text-align:center; font-family:'JetBrains Mono',monospace; font-size:.73rem; color:#9B9890; }
    .op-vault { position:absolute; top:56px; left:50%; transform:translateX(-50%); background:rgba(17,17,21,.94); border:1px solid #D4AF6A; border-radius:12px; padding:10px 18px; font-family:'JetBrains Mono',monospace; font-size:.82rem; color:#D4AF6A; display:none; z-index:12; box-shadow:0 12px 32px rgba(0,0,0,.6); }
    .op-vault.show { display:block; }
    .op-mech-strip { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
    .op-mech-chip { font-family:'JetBrains Mono',monospace; font-size:.69rem; padding:4px 9px; border-radius:6px; background:#111115; border:1px solid rgba(245,241,232,.11); color:#9B9890; }
    @media (max-width:640px) {
      .op-hud { grid-template-columns:repeat(2,minmax(0,1fr)); }
      #opCanvas { height:330px; }
      .op-controls { grid-template-columns:1fr 1fr; padding:10px; }
      .op-btn-strike, .op-btn-bank { padding:14px 10px; font-size:.82rem; }
    }
  </style>
  <div class="op-wrap">
    <div class="op-head">
      <div>
        <div class="op-eyebrow">${escHtml(L.eyebrow)} · ${escHtml(L.daily)} #${todayUtc}</div>
        <h1 class="op-h1">${escHtml(L.h1)}</h1>
        <p class="op-sub">${escHtml(L.sub)}</p>
      </div>
      <div class="op-top-actions">
        <a class="op-pill" href="/arcade${lang !== 'en' ? `?lang=${lang}` : ''}">${escHtml(L.backHub)}</a>
        <button type="button" class="op-pill" id="opMuteBtn">${escHtml(L.muteOn)}</button>
      </div>
    </div>

    <div class="op-hud">
      <div class="op-stat"><div class="op-k">${escHtml(L.safe)}</div><div class="op-v" id="opSafe">0</div></div>
      <div class="op-stat pot"><div class="op-k">${escHtml(L.pot)}</div><div class="op-v" id="opPot">0</div></div>
      <div class="op-stat"><div class="op-k">${escHtml(L.combo)}</div><div class="op-v" id="opCombo">x1</div></div>
      <div class="op-stat"><div class="op-k" id="opTargetLbl">${escHtml(L.best)}</div><div class="op-v" id="opBest">0</div></div>
    </div>

    <div class="op-stage-box" id="opStage">
      <div class="op-bars">
        <div>
          <div class="op-bar-lbl"><span>COMBO TIMER (2.2s)</span><span id="opLives">♥ ♥ ♥</span></div>
          <div class="op-track"><div class="op-fill-combo" id="opComboBar"></div></div>
        </div>
        <div>
          <div class="op-bar-lbl"><span id="opOdLbl">OVERDRIVE CHARGE</span><span id="opOdPct">0%</span></div>
          <div class="op-track"><div class="op-fill-od" id="opOdBar"></div></div>
        </div>
      </div>
      <div class="op-vault" id="opVaultToast"></div>
      <canvas id="opCanvas" width="940" height="410" aria-label="Obsidian Pulse Game Canvas"></canvas>
      <div class="op-overlay" id="opOver">
        <div class="op-modal">
          <div class="op-eyebrow" id="opOverKicker">RUN COMPLETE · ${todayUtc}</div>
          <h2 id="opOverScore">0 PTS</h2>
          <div class="op-soclose">
            <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:.74rem;color:#CFCAC0;">
              <span id="opSoCloseTxt">So close!</span>
              <span id="opSoClosePct" style="color:#D4AF6A;">0%</span>
            </div>
            <div class="op-sc-track"><div class="op-sc-fill" id="opSoCloseFill" style="width:0%"></div></div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:.7rem;color:#9B9890;" id="opSoCloseSub"></div>
          </div>
          <button type="button" class="op-btn-strike" id="opRetryBtn" style="width:100%;">${escHtml(L.retry)}</button>
          <div class="op-share-row">
            <a class="op-pill" id="opShareX" target="_blank" rel="noopener" href="#">𝕏 ${escHtml(L.shareX)}</a>
            <button type="button" class="op-pill" id="opCopyChallenge">${escHtml(L.copyChallenge)}</button>
          </div>
        </div>
      </div>
      <div class="op-controls">
        <button type="button" class="op-btn-strike" id="opStrikeBtn">${escHtml(L.tapBtn)}</button>
        <button type="button" class="op-btn-bank" id="opBankBtn">${escHtml(L.bankBtn)}</button>
      </div>
    </div>

    <div class="op-hint">${escHtml(L.controlsHint)} · CC0 Audio: <a href="https://github.com/wyzowl/sfx-kit" target="_blank" rel="noopener" style="color:#D4AF6A;">Wyzowl SFX Kit</a></div>
    <div class="op-mech-strip">
      ${ARCADE_GAMES[0].mechanics.map(m => `<span class="op-mech-chip">${escHtml(m)}</span>`).join('')}
    </div>
  </div>
  ${isCoinetnet && aadsUnitId ? `<!-- BEGIN AADS AD UNIT ${escHtml(aadsUnitId)} --><div id="frame" style="width:100%;margin:20px auto 0;position:relative;z-index:99;"><iframe data-aa='${escHtml(aadsUnitId)}' src='//acceptable.a-ads.com/${escHtml(aadsUnitId)}/?size=Adaptive' style='border:0;padding:0;width:min(728px,100%);height:auto;min-height:90px;overflow:hidden;display:block;margin:auto;background:transparent;'></iframe></div><!-- END AADS AD UNIT ${escHtml(aadsUnitId)} -->` : ''}
  <script>
  (function(){
    const SFX_BASE = '${SFX_CDN}';
    const CANONICAL = '${canonical}';
    const DAILY_DATE = '${todayUtc}';
    const MUTE_ON = ${JSON.stringify(L.muteOn)};
    const MUTE_OFF = ${JSON.stringify(L.muteOff)};

    // Deterministic Daily PRNG (Mulberry32 seeded by UTC date)
    function makeRng(str){
      let h = 2166136261;
      for (let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return function(){ h += 0x6D2B79F5; let t = Math.imul(h ^ (h >>> 15), 1 | h); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }

    // Studio CC0 Audio Engine (Wyzowl SFX Kit + Web Audio Pitch-Shift + Procedural Fallback)
    let actx = null;
    let muted = false;
    const buffers = {};
    const SFX_FILES = {
      hit: '/sounds/pops/pop-medium-in.wav',
      perfect: '/sounds/tones/tone-ding-high.wav',
      shimmer: '/sounds/shimmers/shimmer-medium-bright.wav',
      bank: '/sounds/money/money-coins-pour.wav',
      warn: '/sounds/notifications/notification-alert-clear.wav',
      overdrive: '/sounds/booms-and-bass/bass-808-short.wav',
      miss: '/sounds/notifications/notification-error-clear.wav',
      jackpot: '/sounds/celebration/celebration-confetti.wav'
    };

    function ensureAudio(){
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
        Object.keys(SFX_FILES).forEach(k => {
          fetch(SFX_BASE + SFX_FILES[k]).then(r => r.ok ? r.arrayBuffer() : null).then(ab => {
            if (ab && actx) actx.decodeAudioData(ab.slice(0), buf => { buffers[k] = buf; }, () => {});
          }).catch(() => {});
        });
      }
      if (actx && actx.state === 'suspended') actx.resume();
    }

    function synthTone(freq, dur, type, vol, slide){
      if (muted || !actx) return;
      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      if (slide) osc.frequency.exponentialRampToValueAtTime(slide, now + dur);
      g.gain.setValueAtTime(vol || 0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g); g.connect(actx.destination);
      osc.start(now); osc.stop(now + dur);
    }

    function playSfx(name, rate, vol){
      if (muted) return;
      ensureAudio();
      if (!actx) return;
      const buf = buffers[name];
      if (buf) {
        const src = actx.createBufferSource();
        const g = actx.createGain();
        src.buffer = buf;
        src.playbackRate.value = rate || 1;
        g.gain.value = vol || 0.55;
        src.connect(g); g.connect(actx.destination);
        src.start(0);
        return;
      }
      // Instant fallback synth so Day-1 click never misses audio
      if (name === 'perfect') synthTone(660 * (rate||1), 0.16, 'sine', 0.22, 1180 * (rate||1));
      else if (name === 'hit') synthTone(380 * (rate||1), 0.1, 'triangle', 0.18, 520 * (rate||1));
      else if (name === 'bank') { synthTone(523, 0.12, 'sine', 0.2, 784); setTimeout(()=>synthTone(784, 0.16, 'sine', 0.2, 1046), 70); }
      else if (name === 'warn') synthTone(880, 0.12, 'sawtooth', 0.12, 660);
      else if (name === 'overdrive') synthTone(110, 0.35, 'sawtooth', 0.26, 48);
      else if (name === 'jackpot') { synthTone(523, 0.14, 'triangle', 0.22, 1046); setTimeout(()=>synthTone(1046, 0.28, 'sine', 0.25, 1568), 110); }
      else synthTone(150, 0.22, 'sawtooth', 0.2, 65);
    }

    const canvas = document.getElementById('opCanvas');
    const ctx = canvas.getContext('2d');
    const safeEl = document.getElementById('opSafe');
    const potEl = document.getElementById('opPot');
    const comboEl = document.getElementById('opCombo');
    const bestEl = document.getElementById('opBest');
    const targetLblEl = document.getElementById('opTargetLbl');
    const livesEl = document.getElementById('opLives');
    const comboBar = document.getElementById('opComboBar');
    const odBar = document.getElementById('opOdBar');
    const odPctEl = document.getElementById('opOdPct');
    const odLblEl = document.getElementById('opOdLbl');
    const overEl = document.getElementById('opOver');
    const vaultToast = document.getElementById('opVaultToast');

    const beatParam = parseInt(new URLSearchParams(location.search).get('beat') || '0', 10);
    let personalBest = parseInt(localStorage.getItem('op_best_v1') || '0', 10) || 0;
    let vaultOpens = parseInt(localStorage.getItem('op_vault_pity') || '0', 10) || 0;
    let challengeTarget = beatParam > 0 ? beatParam : personalBest;
    if (beatParam > 0 && targetLblEl) targetLblEl.textContent = 'CHALLENGE TARGET';
    bestEl.textContent = (challengeTarget || 0).toLocaleString('en-US');

    let rng, state, lastTs = 0;

    function resetRun(){
      rng = makeRng(DAILY_DATE + '-op');
      state = {
        started: false,
        over: false,
        safeScore: 0,
        unbankedPot: 0,
        streak: 0,
        mult: 1,
        comboTimer: 0,
        comboMax: 2.2,
        lives: 3,
        odCharge: 0,
        odTime: 0,
        hitStop: 0,
        shake: 0,
        flash: 0,
        flashColor: '#D4AF6A',
        rings: [],
        particles: [],
        floats: [],
        spawnCd: 0.45,
        elapsed: 0,
        beatsCleared: 0,
        perfects: 0
      };
      overEl.classList.remove('open');
      syncHud();
    }

    function syncHud(){
      safeEl.textContent = Math.round(state.safeScore).toLocaleString('en-US');
      potEl.textContent = Math.round(state.unbankedPot).toLocaleString('en-US');
      comboEl.textContent = 'x' + state.mult + (state.streak > 1 ? ' (' + state.streak + ')' : '');
      const goal = Math.max(challengeTarget, personalBest, 1000);
      bestEl.textContent = (beatParam > 0 ? beatParam : personalBest).toLocaleString('en-US');
      livesEl.textContent = '♥ '.repeat(Math.max(0, state.lives)).trim() || '✕';
      comboBar.style.width = Math.min(100, (state.comboTimer / state.comboMax) * 100) + '%';
      if (state.odTime > 0) {
        odLblEl.textContent = state.odTime < 3 ? '⚡ OVERDRIVE ENDING!' : '⚡ OVERDRIVE ACTIVE!';
        odBar.style.width = Math.min(100, (state.odTime / 8) * 100) + '%';
        odPctEl.textContent = state.odTime.toFixed(1) + 's';
      } else {
        odLblEl.textContent = 'OVERDRIVE CHARGE';
        odBar.style.width = Math.min(100, state.odCharge) + '%';
        odPctEl.textContent = Math.round(state.odCharge) + '%';
      }
    }

    function spawnParticles(cx, cy, color, count, speed){
      for (let i=0;i<count;i++){
        const a = Math.random() * Math.PI * 2;
        const v = (0.35 + Math.random() * 0.85) * speed;
        state.particles.push({ x:cx, y:cy, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:0.45+Math.random()*0.35, max:0.8, r:2+Math.random()*3.5, color });
      }
    }

    function addFloat(txt, x, y, color, big){
      state.floats.push({ txt, x, y, vy: -68, life: 0.85, max: 0.85, color, big: !!big });
    }

    function spawnRing(){
      const isOd = state.odTime > 0;
      const isRisk = !isOd && state.beatsCleared >= 3 && rng() < 0.28;
      // Telegraph Crimson Overclock (Mechanic #9: 0.55s windup before fast shrink!)
      const ring = {
        r: 175,
        targetR: 46,
        speed: isOd ? 132 : (isRisk ? 158 : (98 + Math.min(54, state.beatsCleared * 1.9))),
        windup: isRisk ? 0.55 : 0,
        risk: isRisk,
        od: isOd,
        hit: false
      };
      if (isRisk) playSfx('warn', 1.15, 0.42);
      state.rings.push(ring);
    }

    function triggerSurpriseVault(bankedAmount){
      if (bankedAmount < 80) return;
      vaultOpens++;
      const isJackpot = vaultOpens >= 30 || Math.random() < 0.05;
      if (isJackpot) vaultOpens = 0;
      localStorage.setItem('op_vault_pity', String(vaultOpens));
      const bonus = isJackpot ? Math.round(bankedAmount * 2.5) : Math.round(25 + Math.random() * 45);
      vaultToast.textContent = isJackpot ? '🔓 OPENING OBSIDIAN VAULT...' : '✦ VAULT BONUS...';
      vaultToast.classList.add('show');
      setTimeout(() => {
        if (!state || state.over) { vaultToast.classList.remove('show'); return; }
        state.safeScore += bonus;
        if (isJackpot) {
          playSfx('jackpot', 1, 0.65);
          state.flash = 0.45; state.flashColor = '#D4AF6A'; state.shake = 12;
          vaultToast.textContent = '👑 JACKPOT VAULT! +' + bonus.toLocaleString('en-US') + ' PTS';
        } else {
          playSfx('shimmer', 1.1, 0.4);
          vaultToast.textContent = '✦ VAULT REWARD +' + bonus + ' PTS';
        }
        syncHud();
        setTimeout(() => vaultToast.classList.remove('show'), 1700);
      }, isJackpot ? 1300 : 450);
    }

    function bankPot(){
      ensureAudio();
      if (state.over || state.unbankedPot <= 0) return;
      const amt = Math.round(state.unbankedPot);
      state.safeScore += amt;
      state.unbankedPot = 0;
      state.streak = 0;
      state.mult = 1;
      state.comboTimer = 0;
      state.flash = 0.25;
      state.flashColor = '#4ADE80';
      playSfx('bank', 1, 0.6);
      const cx = canvas.width / (window.devicePixelRatio || 1) / 2;
      const cy = canvas.height / (window.devicePixelRatio || 1) / 2;
      spawnParticles(cx, cy, '#4ADE80', 22, 180);
      addFloat('BANKED +' + amt.toLocaleString('en-US'), cx, cy - 28, '#4ADE80', true);
      if (navigator.vibrate) navigator.vibrate(18);
      triggerSurpriseVault(amt);
      syncHud();
    }

    function handleMiss(reason){
      playSfx('miss', 1, 0.55);
      const lost = Math.round(state.unbankedPot);
      state.unbankedPot = 0;
      state.streak = 0;
      state.mult = 1;
      state.comboTimer = 0;
      state.lives--;
      state.shake = 14;
      state.flash = 0.35;
      state.flashColor = '#F87171';
      const cx = canvas.width / (window.devicePixelRatio || 1) / 2;
      const cy = canvas.height / (window.devicePixelRatio || 1) / 2;
      spawnParticles(cx, cy, '#F87171', 26, 210);
      addFloat(lost > 0 ? (reason + ' (-' + lost + ' POT!)') : reason, cx, cy - 20, '#F87171', true);
      if (navigator.vibrate) navigator.vibrate([35, 30, 35]);
      if (state.lives <= 0) finishRun();
      syncHud();
    }

    function finishRun(){
      state.over = true;
      const finalScore = Math.round(state.safeScore);
      const prevGoal = beatParam > 0 ? beatParam : (personalBest > 0 ? personalBest : 1500);
      const isNewBest = finalScore > personalBest;
      if (isNewBest) {
        personalBest = finalScore;
        localStorage.setItem('op_best_v1', String(personalBest));
        playSfx('jackpot', 1, 0.65);
      }
      const pct = Math.min(100, Math.round((finalScore / Math.max(1, prevGoal)) * 100));
      document.getElementById('opOverKicker').textContent = isNewBest ? '👑 NEW PERSONAL BEST · ' + DAILY_DATE : 'SO CLOSE · DAILY RUN ' + DAILY_DATE;
      document.getElementById('opOverScore').textContent = finalScore.toLocaleString('en-US') + ' PTS';
      document.getElementById('opSoClosePct').textContent = pct + '%';
      document.getElementById('opSoCloseFill').style.width = pct + '%';
      if (finalScore >= prevGoal) {
        document.getElementById('opSoCloseTxt').textContent = beatParam > 0 ? 'Challenge crushed!' : 'New record milestone cleared!';
        document.getElementById('opSoCloseSub').textContent = 'Perfects: ' + state.perfects + ' · Beats: ' + state.beatsCleared + ' · Share your PK link!';
      } else {
        const diff = prevGoal - finalScore;
        document.getElementById('opSoCloseTxt').textContent = diff.toLocaleString('en-US') + ' pts from target (' + prevGoal.toLocaleString('en-US') + ')';
        document.getElementById('opSoCloseSub').textContent = 'Tip: Bank big pots [B] before risky Crimson rings! Press SPACE to retry in 0.15s.';
      }
      const shareUrl = CANONICAL + '?beat=' + finalScore;
      const shareTxt = 'I scored ' + finalScore.toLocaleString('en-US') + ' PTS in OBSIDIAN PULSE (Daily #' + DAILY_DATE + ', ' + state.perfects + ' Perfects). Beat my ghost target:';
      document.getElementById('opShareX').href = 'https://x.com/intent/tweet?text=' + encodeURIComponent(shareTxt) + '&url=' + encodeURIComponent(shareUrl);
      document.getElementById('opCopyChallenge').onclick = function(){
        navigator.clipboard.writeText(shareUrl);
        this.textContent = 'Copied PK Link ✓';
      };
      overEl.classList.add('open');
      syncHud();
    }

    function strike(){
      ensureAudio();
      if (state.over) { resetRun(); state.started = true; spawnRing(); return; }
      if (!state.started) { state.started = true; spawnRing(); playSfx('hit', 1, 0.45); return; }

      // Find closest active ring to targetR (46px)
      let bestIdx = -1, bestDist = 9999;
      for (let i=0;i<state.rings.length;i++){
        const rg = state.rings[i];
        if (rg.hit || rg.windup > 0) continue;
        const d = Math.abs(rg.r - rg.targetR);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      }
      const cx = canvas.width / (window.devicePixelRatio || 1) / 2;
      const cy = canvas.height / (window.devicePixelRatio || 1) / 2;

      if (bestIdx === -1 || bestDist > 42) {
        handleMiss('EARLY / MISS');
        return;
      }

      const rg = state.rings[bestIdx];
      rg.hit = true;
      // 95ms equivalent pixel window (~13-15px at 140px/s)
      const isPerfect = bestDist <= 15 || state.odTime > 0;
      const riskMult = rg.risk ? 3 : 1;
      const timingMult = isPerfect ? 3 : 1;

      state.streak++;
      state.beatsCleared++;
      state.mult = Math.min(16, 1 + Math.floor(state.streak / 2));
      state.comboTimer = state.comboMax;

      const baseGain = 20 * timingMult * riskMult * state.mult;
      // Exponential pot growth (Mechanic #2 Press Your Luck!)
      state.unbankedPot = state.unbankedPot === 0 ? baseGain : Math.round(state.unbankedPot * 1.16 + baseGain);

      const pitch = Math.min(1.85, 1 + state.streak * 0.055);
      if (isPerfect) {
        state.perfects++;
        state.hitStop = 0.045; // 45ms tactile freeze!
        state.shake = rg.risk ? 11 : 6;
        state.flash = 0.24;
        state.flashColor = rg.risk ? '#F87171' : '#D4AF6A';
        playSfx('perfect', pitch, 0.58);
        if (state.streak >= 3) playSfx('shimmer', Math.min(1.5, pitch), 0.3);
        spawnParticles(cx, cy, rg.risk ? '#F87171' : '#D4AF6A', rg.risk ? 32 : 20, 230);
        addFloat((rg.risk ? '3× OVERCLOCK PERFECT! +' : 'PERFECT 3× +') + baseGain, cx, cy - 30, rg.risk ? '#F87171' : '#D4AF6A', true);
        if (state.odTime <= 0) {
          state.odCharge = Math.min(100, state.odCharge + (rg.risk ? 34 : 20));
          if (state.odCharge >= 100) {
            state.odCharge = 0;
            state.odTime = 8.0; // 8s Power Spike!
            playSfx('overdrive', 1, 0.7);
            state.flash = 0.4; state.flashColor = '#4ADE80'; state.shake = 14;
            addFloat('⚡ 8s OVERDRIVE UNLEASHED!', cx, cy - 64, '#4ADE80', true);
          }
        }
      } else {
        state.shake = 2.5;
        playSfx('hit', pitch, 0.5);
        spawnParticles(cx, cy, '#F5F1E8', 10, 120);
        addFloat('GOOD +' + baseGain, cx, cy - 24, '#F5F1E8', false);
      }
      if (navigator.vibrate) navigator.vibrate(isPerfect ? 14 : 7);
      syncHud();
    }

    function resize(){
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.round(rect.width * dpr));
      canvas.height = Math.max(280, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);

    function frame(ts){
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      const w = canvas.width / (Math.min(2, window.devicePixelRatio || 1));
      const h = canvas.height / (Math.min(2, window.devicePixelRatio || 1));
      const cx = w / 2, cy = h / 2;

      if (state.started && !state.over) {
        if (state.hitStop > 0) {
          state.hitStop -= dt;
        } else {
          state.elapsed += dt;
          if (state.odTime > 0) {
            state.odTime = Math.max(0, state.odTime - dt);
          }
          if (state.comboTimer > 0) {
            state.comboTimer -= dt;
            if (state.comboTimer <= 0 && state.streak > 0) {
              state.streak = 0; state.mult = 1;
            }
          }
          state.spawnCd -= dt;
          if (state.spawnCd <= 0) {
            spawnRing();
            state.spawnCd = state.odTime > 0 ? 0.42 : Math.max(0.62, 1.18 - state.beatsCleared * 0.016);
          }
          for (let i = state.rings.length - 1; i >= 0; i--) {
            const rg = state.rings[i];
            if (rg.hit) { state.rings.splice(i, 1); continue; }
            if (rg.windup > 0) { rg.windup -= dt; continue; }
            rg.r -= rg.speed * dt;
            if (rg.r < 12) {
              state.rings.splice(i, 1);
              handleMiss('MISSED BEAT');
            }
          }
        }
        syncHud();
      }

      if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 42);
      if (state.flash > 0) state.flash = Math.max(0, state.flash - dt * 1.4);

      ctx.save();
      if (state.shake > 0) {
        ctx.translate((Math.random()-0.5)*state.shake, (Math.random()-0.5)*state.shake);
      }

      // Obsidian architectural backdrop
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural crosshairs & calibration rings
      ctx.strokeStyle = state.odTime > 0 && (state.odTime > 3 || Math.floor(state.odTime * 8) % 2 === 0)
        ? 'rgba(74,222,128,0.16)' : 'rgba(245,241,232,0.06)';
      ctx.lineWidth = 1;
      [46, 95, 145, 195].forEach(rad => {
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(cx - 210, cy); ctx.lineTo(cx + 210, cy); ctx.moveTo(cx, cy - 190); ctx.lineTo(cx, cy + 190); ctx.stroke();

      // Perfect sweet-spot core ring (radius 46)
      ctx.beginPath();
      ctx.arc(cx, cy, 46, 0, Math.PI * 2);
      ctx.strokeStyle = state.odTime > 0 ? '#4ADE80' : '#D4AF6A';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 31, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212,175,106,0.08)';
      ctx.fill();

      // Center core label
      ctx.fillStyle = '#F5F1E8';
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.started ? ('x' + state.mult) : 'TAP / SPACE', cx, cy);

      // Draw incoming rings
      state.rings.forEach(rg => {
        if (rg.windup > 0) {
          // Telegraphed Danger pulsing outer halo!
          ctx.beginPath();
          ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
          ctx.setLineDash([8, 6]);
          ctx.strokeStyle = 'rgba(248,113,113,' + (0.45 + 0.45 * Math.sin(ts / 45)) + ')';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#F87171';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText('⚠ 3× OVERCLOCK INCOMING', cx, cy - rg.r - 12);
          return;
        }
        const nearPerfect = Math.abs(rg.r - rg.targetR) <= 15;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(4, rg.r), 0, Math.PI * 2);
        ctx.strokeStyle = rg.risk ? '#F87171' : (rg.od ? '#4ADE80' : (nearPerfect ? '#FFF7E0' : '#D4AF6A'));
        ctx.lineWidth = nearPerfect ? 5.5 : 3.2;
        ctx.stroke();
      });

      // Particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.94; p.vy *= 0.94; p.life -= dt;
        if (p.life <= 0) { state.particles.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating damage/score numbers
      for (let i = state.floats.length - 1; i >= 0; i--) {
        const f = state.floats[i];
        f.y += f.vy * dt; f.life -= dt;
        if (f.life <= 0) { state.floats.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, f.life / f.max);
        ctx.fillStyle = f.color;
        ctx.font = (f.big ? '800 17px' : '700 13px') + ' "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(f.txt, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      // Screen impact flash
      if (state.flash > 0) {
        ctx.fillStyle = state.flashColor;
        ctx.globalAlpha = state.flash * 0.22;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }

      // v1.1 Visual Juice: Ambient orbital sparks + Overdrive golden rim aura
      const tNow = performance.now() * 0.001;
      for (let oi = 0; oi < 8; oi++) {
        const ang = tNow * (0.45 + (oi % 3) * 0.18) + oi * (Math.PI / 4);
        const rad = Math.min(w, h) * (0.28 + (oi % 2) * 0.11);
        ctx.fillStyle = state.overdrive > 0 ? 'rgba(74,222,128,0.45)' : 'rgba(212,175,106,0.28)';
        ctx.beginPath();
        ctx.arc(w / 2 + Math.cos(ang) * rad, h / 2 + Math.sin(ang) * rad, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      if (state.overdrive > 0) {
        ctx.strokeStyle = 'rgba(74,222,128,0.55)';
        ctx.lineWidth = 5;
        ctx.strokeRect(3, 3, w - 6, h - 6);
      }

      // Live Ghost Progress Bar along bottom edge of canvas (Mechanic #13/#16)
      const liveGoal = Math.max(challengeTarget, personalBest, 1000);
      const liveTotal = state.safeScore + state.unbankedPot;
      const gPct = Math.min(1, liveTotal / liveGoal);
      ctx.fillStyle = 'rgba(245,241,232,0.08)';
      ctx.fillRect(16, h - 14, w - 32, 4);
      ctx.fillStyle = liveTotal >= liveGoal ? '#4ADE80' : '#D4AF6A';
      ctx.fillRect(16, h - 14, (w - 32) * gPct, 4);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    document.getElementById('opStrikeBtn').addEventListener('pointerdown', e => { e.preventDefault(); strike(); });
    document.getElementById('opBankBtn').addEventListener('pointerdown', e => { e.preventDefault(); bankPot(); });
    canvas.addEventListener('pointerdown', e => { e.preventDefault(); strike(); });
    document.getElementById('opRetryBtn').addEventListener('click', () => { resetRun(); state.started = true; spawnRing(); });
    document.getElementById('opMuteBtn').addEventListener('click', function(){
      muted = !muted;
      this.textContent = muted ? MUTE_OFF : MUTE_ON;
    });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyJ') { e.preventDefault(); strike(); }
      else if (e.code === 'KeyB' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') { e.preventDefault(); bankPot(); }
      else if (e.code === 'KeyR' && state.over) { e.preventDefault(); resetRun(); state.started = true; spawnRing(); }
    });

    resetRun();
    resize();
    requestAnimationFrame(frame);
  })();
  </script>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isCoinetnet ? 'CoinEtnet' : 'AIMiracle', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Arcade', item: `${siteUrl}/arcade` },
          { '@type': 'ListItem', position: 3, name: 'OBSIDIAN PULSE: OVERDRIVE', item: canonical }
        ]
      },
      {
        '@type': 'VideoGame',
        name: 'OBSIDIAN PULSE: OVERDRIVE',
        description: L.desc,
        url: canonical,
        genre: ['Arcade', 'Rhythm', 'Risk-Reward'],
        playMode: 'SinglePlayer',
        applicationCategory: 'Game',
        operatingSystem: 'Web Browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      }
    ]
  };

  if (layoutFn) {
    return layoutFn({
      title: L.title,
      desc: L.desc,
      path: '/arcade/obsidian-pulse',
      ogUrl: canonical,
      body: gameFragment,
      tickerItems,
      lang,
      extraJsonLd: jsonLd
    });
  }

  return `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-Hant' : 'en'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escHtml(L.title)}</title>
  <meta name="description" content="${escHtml(L.desc)}" />
  <link rel="canonical" href="${escHtml(canonical)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600;700&family=Noto+Sans+TC:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>body{margin:0;background:#09090B;color:#F5F1E8;font-family:"Plus Jakarta Sans","Noto Sans TC",system-ui,sans-serif;padding:22px 16px 52px;}</style>
</head>
<body>${gameFragment}</body>
</html>`;
}
