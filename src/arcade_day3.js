import { escHtml } from './security.js';

const SITE_URL = 'https://aimiracle.lushha21.workers.dev';
const SFX_CDN = 'https://cdn.jsdelivr.net/gh/wyzowl/sfx-kit@main';

function pick(obj, lang) {
  return obj[lang] || obj.en;
}

/**
 * Day 03 Red Dot Mini-Game: SOLAR DRIFT: ORBITAL SLINGSHOT
 * 7-Mechanic Stack:
 *   #1 Risk & Reward (Outer Safe Orbit 1x vs Inner Solar Corona 3x)
 *   #2 Press Your Luck (Exponential Unbanked Shards Pot — Bank at Safe Gate or Lose Pot on Flare)
 *   #17 Hidden Shortcut (Golden Wormhole Arcs: instant +250 Warp Bonus & Heat Vent)
 *   #18 Tension & Release (12s Solar Storm Waves -> 3.5s Golden Calm Harvest Breather)
 *   #11 The Comeback (Emergency Repair Beacon spawns at 1 Shield, fades when recovered)
 *   #16 Race Your Ghost (Live Personal Best Pace Ghost & ?beat= Friend Target)
 *   #13 So Close + #14 Instant Retry (<0.15s) + Wyzowl CC0 Studio SFX
 */
export function renderSolarDriftPage({
  layoutFn = null,
  tickerItems = [],
  lang = 'en',
  siteUrl = SITE_URL,
  siteName = 'AIMiracle',
  isCoinetnet = false,
  aadsUnitId = ''
}) {
  const L = pick(
    {
      en: {
        title: 'SOLAR DRIFT: ORBITAL SLINGSHOT — Day 03 Red Dot Arcade',
        desc: 'Dive into the 3x Inner Solar Corona to stack exponential unbanked shards, thread Hidden Wormhole shortcuts, bank before Solar Flares strike, and beat your Ghost pace!',
        eyebrow: 'DAY 03 · 7-MECHANIC ORBITAL COMBO · WYZOWL CC0 SFX',
        h1: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
        sub: 'Hold SPACE or DIVE to drop into the Inner Corona (3× multiplier, rising heat). Release to return to Safe Orbit (1×). Hit BANK [B] anytime to lock your unbanked pot, and thread Golden Wormholes for instant +250 Warp!',
        score: 'BANKED',
        pot: 'UNBANKED POT',
        shields: 'SHIELDS',
        best: 'BEST',
        diveBtn: 'HOLD · DIVE CORONA (3×)',
        bankBtn: 'BANK POT [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        retry: 'INSTANT RETRY [R]',
        shareX: 'Challenge on X',
        copyChallenge: 'Copy Challenge',
        backHub: '← All Arcade Games',
        controlsHint: 'HOLD SPACE / TOUCH DIVE = 3× Inner Corona · B = Bank Shards · Thread Gold Wormholes (+250) · Survive Storms!'
      },
      zh: {
        title: '太陽漂移：軌道彈射 (SOLAR DRIFT) — 紅點小遊戲館 Day 03',
        desc: '潛入 3 倍日冕內環狂吸未入袋碎片、穿越隱藏金色蟲洞捷徑、在太陽耀斑爆發前按下鎖定入袋，並與自己的歷史殘影競速！',
        eyebrow: 'DAY 03 · 7 大軌道上癮機制 · WYZOWL CC0 錄音室音效',
        h1: '太陽漂移：軌道彈射 (SOLAR DRIFT)',
        sub: '按住「空白鍵 / 潛入內環」切進 3 倍高風險日冕狂疊未入袋獎池；放開回外環冷卻；隨時按「B / 鎖定入袋」保住獎金，穿過金色蟲洞直接 +250 並瞬間散熱！',
        score: '已入袋',
        pot: '未鎖定獎池',
        shields: '護盾',
        best: '最高紀錄',
        diveBtn: '按住 · 潛入 3× 日冕',
        bankBtn: '鎖定入袋 [B]',
        muteOn: '音效：開',
        muteOff: '音效：關',
        retry: '0.15秒極速重來 [R]',
        shareX: '發戰帖到 X',
        copyChallenge: '複製戰帖連結',
        backHub: '← 回到小遊戲館',
        controlsHint: '按住空白鍵 / 潛入鈕 = 3× 日冕狂吸 · B = 鎖定獎池 · 穿過金蟲洞 = +250 瞬間散熱'
      },
      es: {
        title: 'SOLAR DRIFT: ORBITAL SLINGSHOT — Arcade Día 03',
        desc: 'Sumérgete en la Corona Solar 3x, acumula fragmentos sin asegurar, cruza agujeros de gusano dorados y asegura tu bote antes de la erupción.',
        eyebrow: 'DÍA 03 · COMBO DE 7 MECÁNICAS · AUDIO CC0 WYZOWL',
        h1: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
        sub: 'Mantén ESPACIO para entrar a la Corona 3×. Suelta para enfriar en órbita segura. Pulsa B para asegurar tu bote antes de una llamarada.',
        score: 'ASEGURADO',
        pot: 'BOTE EN RIESGO',
        shields: 'ESCUDOS',
        best: 'RÉCORD',
        diveBtn: 'MANTENER · CORONA 3×',
        bankBtn: 'ASEGURAR [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        retry: 'REINTENTO [R]',
        shareX: 'Retar en X',
        copyChallenge: 'Copiar Reto',
        backHub: '← Todos los Juegos',
        controlsHint: 'MANTÉN ESPACIO = Corona 3× · B = Asegurar Bote · Cruza Portales Dorados (+250)'
      },
      pt: {
        title: 'SOLAR DRIFT: ORBITAL SLINGSHOT — Arcade Dia 03',
        desc: 'Mergulhe na Coroa Solar 3x, acumule fragmentos em risco, atravesse portais dourados ocultos e salve seu pote antes das erupções.',
        eyebrow: 'DIA 03 · COMBO DE 7 MECÂNICAS · ÁUDIO CC0 WYZOWL',
        h1: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
        sub: 'Segure ESPAÇO para entrar na Coroa 3×. Solte para resfriar na órbita segura. Aperte B para salvar o pote antes da erupção.',
        score: 'SALVO',
        pot: 'POTE EM RISCO',
        shields: 'ESCUDOS',
        best: 'RECORDE',
        diveBtn: 'SEGURAR · COROA 3×',
        bankBtn: 'SALVAR POTE [B]',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        retry: 'TENTAR DE NOVO [R]',
        shareX: 'Desafiar no X',
        copyChallenge: 'Copiar Desafio',
        backHub: '← Todos os Jogos',
        controlsHint: 'SEGURE ESPAÇO = Coroa 3× · B = Salvar Pote · Portais Dourados (+250)'
      }
    },
    lang
  );

  const todayUtc = new Date().toISOString().slice(0, 10);
  const canonical = `${siteUrl}/arcade/solar-drift`;

  const aadsSlot = isCoinetnet && aadsUnitId
    ? `<!-- BEGIN AADS AD UNIT ${escHtml(aadsUnitId)} --><div id="frame" style="width:100%;margin:22px auto 0;position:relative;z-index:99;"><iframe data-aa='${escHtml(aadsUnitId)}' src='//acceptable.a-ads.com/${escHtml(aadsUnitId)}/?size=Adaptive' style='border:0;padding:0;width:min(728px,100%);height:auto;min-height:90px;overflow:hidden;display:block;margin:auto;background:transparent;'></iframe></div><!-- END AADS AD UNIT ${escHtml(aadsUnitId)} -->`
    : '';

  const gameFragment = `
  <style>
    .sd-wrap { max-width:980px; margin:0 auto; display:flex; flex-direction:column; gap:16px; }
    .sd-head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; flex-wrap:wrap; }
    .sd-eyebrow { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; letter-spacing:.12em; color:#D4AF6A; text-transform:uppercase; }
    .sd-h1 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2rem,4vw,2.9rem); font-weight:400; margin:6px 0 4px; color:#F5F1E8; line-height:1.08; }
    .sd-sub { color:#A19E95; font-size:.9rem; max-width:740px; margin:0; line-height:1.55; }
    .sd-pill { font-family:'JetBrains Mono',monospace; font-size:.74rem; padding:6px 11px; border-radius:8px; border:1px solid rgba(212,175,106,.24); background:#121217; color:#F5F1E8; cursor:pointer; text-decoration:none; }
    .sd-pill:hover { border-color:#D4AF6A; color:#D4AF6A; }
    .sd-hud { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; }
    .sd-stat { background:#121217; border:1px solid rgba(212,175,106,.18); border-radius:12px; padding:10px 14px; }
    .sd-stat.hi { border-color:rgba(212,175,106,.48); background:linear-gradient(145deg,#17140E,#121217); }
    .sd-stat.pot { border-color:rgba(74,222,128,.35); background:linear-gradient(145deg,#0E1813,#121217); }
    .sd-k { font-family:'JetBrains Mono',monospace; font-size:.66rem; letter-spacing:.08em; color:#9B9890; text-transform:uppercase; }
    .sd-v { font-family:'JetBrains Mono',monospace; font-size:clamp(1.15rem,2.3vw,1.6rem); font-weight:700; font-variant-numeric:tabular-nums; margin-top:3px; color:#F5F1E8; }
    .sd-stat.hi .sd-v { color:#D4AF6A; }
    .sd-stat.pot .sd-v { color:#4ADE80; }
    .sd-stage { position:relative; background:#09090B; border:1px solid rgba(212,175,106,.34); border-radius:18px; overflow:hidden; box-shadow:0 24px 60px rgba(0,0,0,.55); touch-action:none; user-select:none; }
    .sd-bars { display:grid; grid-template-columns:1.2fr 1fr; gap:12px; padding:10px 14px; background:#111115; border-bottom:1px solid rgba(245,241,232,.08); align-items:center; }
    .sd-blbl { display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:.68rem; color:#9B9890; margin-bottom:4px; }
    .sd-track { height:7px; border-radius:999px; background:#1C1C22; overflow:hidden; }
    .sd-heat { height:100%; width:0%; background:linear-gradient(90deg,#4ADE80,#D4AF6A,#F87171); transition:width .06s; }
    .sd-phase { text-align:right; font-family:'JetBrains Mono',monospace; font-size:.72rem; color:#D4AF6A; font-weight:700; }
    #sdCanvas { width:100%; height:410px; display:block; cursor:pointer; }
    .sd-ctrls { display:grid; grid-template-columns:1.45fr 1fr; gap:10px; padding:12px 14px; background:#111115; border-top:1px solid rgba(245,241,232,.08); }
    .sd-dive { background:linear-gradient(135deg,#D4AF6A,#B88E44); border:0; color:#09090B; padding:15px 12px; border-radius:12px; font-family:'JetBrains Mono',monospace; font-size:.88rem; font-weight:800; cursor:pointer; transition:transform .08s; }
    .sd-dive.active { transform:scale(.97); background:linear-gradient(135deg,#F87171,#D4AF6A); color:#09090B; }
    .sd-bank { background:rgba(74,222,128,.16); border:1px solid #4ADE80; color:#86EFAC; padding:15px 12px; border-radius:12px; font-family:'JetBrains Mono',monospace; font-size:.88rem; font-weight:800; cursor:pointer; }
    .sd-bank:disabled { opacity:.38; cursor:not-allowed; }
    .sd-overlay { position:absolute; inset:46px 0 74px 0; background:rgba(9,9,11,.91); backdrop-filter:blur(8px); display:none; align-items:center; justify-content:center; padding:18px; z-index:12; }
    .sd-overlay.open { display:flex; }
    .sd-modal { width:100%; max-width:520px; background:#121217; border:1px solid rgba(212,175,106,.48); border-radius:16px; padding:22px; text-align:center; display:flex; flex-direction:column; gap:12px; }
    .sd-soclose { width:100%; height:14px; border-radius:999px; background:#1D1D24; overflow:hidden; position:relative; border:1px solid rgba(212,175,106,.24); }
    .sd-soclose-fill { height:100%; background:linear-gradient(90deg,#D4AF6A,#4ADE80); }
    .sd-hint { text-align:center; font-family:'JetBrains Mono',monospace; font-size:.72rem; color:#9B9890; }
    @media (max-width:640px) {
      .sd-hud { grid-template-columns:repeat(2,minmax(0,1fr)); }
      #sdCanvas { height:330px; }
      .sd-bars { grid-template-columns:1fr; gap:6px; }
      .sd-phase { text-align:left; }
    }
  </style>

  <div class="sd-wrap">
    <div class="sd-head">
      <div>
        <div class="sd-eyebrow">${escHtml(L.eyebrow)} · SEED ${todayUtc}</div>
        <h1 class="sd-h1">${escHtml(L.h1)}</h1>
        <p class="sd-sub">${escHtml(L.sub)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="sd-pill" href="/arcade${lang !== 'en' ? `?lang=${lang}` : ''}">${escHtml(L.backHub)}</a>
        <a class="sd-pill" href="/arcade/prism-aegis${lang !== 'en' ? `?lang=${lang}` : ''}">Day 02: Prism Aegis →</a>
        <button id="sdMuteBtn" class="sd-pill" type="button">${escHtml(L.muteOn)}</button>
      </div>
    </div>

    <div class="sd-hud">
      <div class="sd-stat hi"><div class="sd-k">${escHtml(L.score)}</div><div class="sd-v" id="sdScore">0</div></div>
      <div class="sd-stat pot"><div class="sd-k">${escHtml(L.pot)}</div><div class="sd-v" id="sdPot">+0</div></div>
      <div class="sd-stat"><div class="sd-k">${escHtml(L.shields)}</div><div class="sd-v" id="sdShields">♥♥♥</div></div>
      <div class="sd-stat"><div class="sd-k">${escHtml(L.best)}</div><div class="sd-v" id="sdBest">0</div></div>
    </div>

    <div class="sd-stage" id="sdStage">
      <div class="sd-bars">
        <div>
          <div class="sd-blbl"><span>CORONA HEAT (OVERHEAT = FLARE)</span><span id="sdHeatTxt">0%</span></div>
          <div class="sd-track"><div class="sd-heat" id="sdHeatBar"></div></div>
        </div>
        <div class="sd-phase" id="sdPhaseTxt">CALM ORBIT · GHOST +0</div>
      </div>

      <canvas id="sdCanvas" width="960" height="410"></canvas>

      <div class="sd-ctrls">
        <button id="sdDiveBtn" class="sd-dive" type="button">${escHtml(L.diveBtn)}</button>
        <button id="sdBankBtn" class="sd-bank" type="button" disabled>${escHtml(L.bankBtn)}</button>
      </div>

      <div class="sd-overlay" id="sdOverOverlay">
        <div class="sd-modal">
          <div class="sd-eyebrow" id="sdOverTag">ORBIT LOST · SO CLOSE</div>
          <h2 id="sdOverScore" style="font-family:'Instrument Serif',serif;font-size:2.3rem;margin:0;color:#D4AF6A;font-weight:400;">0 PTS</h2>
          <p id="sdOverMsg" style="margin:0;color:#D1CEC5;font-size:.88rem;"></p>
          <div class="sd-soclose"><div class="sd-soclose-fill" id="sdSoCloseFill" style="width:0%"></div></div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:6px;">
            <button id="sdRetryBtn" class="sd-dive" style="padding:11px 18px;" type="button">${escHtml(L.retry)}</button>
            <a id="sdShareXBtn" class="sd-pill" style="padding:11px 14px;" target="_blank" rel="noopener">${escHtml(L.shareX)}</a>
            <button id="sdCopyBtn" class="sd-pill" style="padding:11px 14px;" type="button">${escHtml(L.copyChallenge)}</button>
          </div>
        </div>
      </div>
    </div>

    <div class="sd-hint">${escHtml(L.controlsHint)}</div>
    ${aadsSlot}
  </div>

  <script>
  (() => {
    const SFX_CDN = ${JSON.stringify(SFX_CDN)};
    const SITE_URL = ${JSON.stringify(siteUrl)};
    const MUTE_ON = ${JSON.stringify(L.muteOn)};
    const MUTE_OFF = ${JSON.stringify(L.muteOff)};

    const SFX_MAP = {
      shard: '/sounds/tones/tone-step-1.wav',
      corona: '/sounds/tones/tone-ding-high.wav',
      warp: '/sounds/shimmers/shimmer-medium-bright.wav',
      bank: '/sounds/money/money-coins-pour.wav',
      warn: '/sounds/notifications/notification-alert-clear.wav',
      hit: '/sounds/impacts/impact-heavy-firm.wav',
      heal: '/sounds/celebration/celebration-popper.wav',
      best: '/sounds/celebration/celebration-confetti.wav'
    };

    let ctx = null, muted = false;
    const buffers = {};
    async function unlockAudio() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') { try { await ctx.resume(); } catch {} }
      for (const [k, p] of Object.entries(SFX_MAP)) {
        if (buffers[k] || !ctx) continue;
        fetch(SFX_CDN + p).then(r => r.ok ? r.arrayBuffer() : null).then(ab => ab ? ctx.decodeAudioData(ab) : null)
          .then(b => { if (b) buffers[k] = b; }).catch(() => {});
      }
    }
    function playSfx(name, rate = 1) {
      if (muted || !ctx) return;
      if (buffers[name]) {
        const s = ctx.createBufferSource();
        s.buffer = buffers[name];
        s.playbackRate.value = Math.min(1.65, Math.max(0.75, rate));
        const g = ctx.createGain();
        g.gain.value = 0.42;
        s.connect(g); g.connect(ctx.destination);
        try { s.start(0); } catch {}
        return;
      }
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = name === 'hit' ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime((name === 'warp' ? 760 : name === 'bank' ? 620 : name === 'hit' ? 140 : 440) * rate, ctx.currentTime);
      g.gain.setValueAtTime(0.11, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.13);
    }

    const canvas = document.getElementById('sdCanvas');
    const c = canvas.getContext('2d');
    const elScore = document.getElementById('sdScore');
    const elPot = document.getElementById('sdPot');
    const elShields = document.getElementById('sdShields');
    const elBest = document.getElementById('sdBest');
    const elHeatBar = document.getElementById('sdHeatBar');
    const elHeatTxt = document.getElementById('sdHeatTxt');
    const elPhaseTxt = document.getElementById('sdPhaseTxt');
    const diveBtn = document.getElementById('sdDiveBtn');
    const bankBtn = document.getElementById('sdBankBtn');
    const muteBtn = document.getElementById('sdMuteBtn');
    const overOverlay = document.getElementById('sdOverOverlay');
    const overScore = document.getElementById('sdOverScore');
    const overMsg = document.getElementById('sdOverMsg');
    const soCloseFill = document.getElementById('sdSoCloseFill');
    const shareXBtn = document.getElementById('sdShareXBtn');
    const copyBtn = document.getElementById('sdCopyBtn');

    const urlBeat = Math.max(0, Number(new URLSearchParams(location.search).get('beat') || 0));
    let bestScore = Math.max(urlBeat, Number(localStorage.getItem('sd_best_v1') || 0));
    let bestRate = Number(localStorage.getItem('sd_rate_v1') || 22);
    elBest.textContent = bestScore.toLocaleString();

    let W = 960, H = 410;
    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      W = Math.max(320, Math.round(rect.width));
      H = Math.max(310, Math.round(rect.height));
      canvas.width = W * dpr; canvas.height = H * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    let state = 'ready'; // ready | play | over
    let score = 0, pot = 0, potStreak = 0, shields = 3, heat = 0, elapsed = 0;
    let diving = false, angle = -Math.PI / 2, radiusNorm = 1; // 1=outer safe, 0=inner 3x corona
    let shake = 0, hitStop = 0;
    let cycleTimer = 0, stormMode = false;
    let entities = [], particles = [], floats = [];
    let spawnAcc = 0, flareAcc = 0, warpAcc = 0, repairAcc = 0;

    function resetGame() {
      state = 'play';
      score = 0; pot = 0; potStreak = 0; shields = 3; heat = 0; elapsed = 0;
      diving = false; angle = -Math.PI / 2; radiusNorm = 1;
      shake = 0; hitStop = 0; cycleTimer = 0; stormMode = false;
      entities = []; particles = []; floats = [];
      spawnAcc = 0; flareAcc = 0; warpAcc = 0; repairAcc = 0;
      overOverlay.classList.remove('open');
      diveBtn.classList.remove('active');
      syncHud();
    }

    function syncHud() {
      elScore.textContent = Math.floor(score).toLocaleString();
      elPot.textContent = '+' + Math.floor(pot).toLocaleString();
      elShields.textContent = '♥'.repeat(Math.max(0, shields)) + '♡'.repeat(Math.max(0, 3 - shields));
      elBest.textContent = bestScore.toLocaleString();
      elHeatBar.style.width = Math.min(100, Math.round(heat)) + '%';
      elHeatTxt.textContent = Math.round(heat) + '%';
      bankBtn.disabled = pot <= 0 || state !== 'play';
      const ghostScore = Math.floor(elapsed * bestRate);
      const diff = Math.floor(score + pot) - ghostScore;
      elPhaseTxt.textContent = (stormMode ? '🔥 SOLAR STORM (3×) · ' : '✨ CALM HARVEST · ') + 'GHOST ' + (diff >= 0 ? '+' : '') + diff;
    }

    function burst(x, y, col, n = 12) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 55 + Math.random() * 170;
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.25, max: 0.7, col });
      }
    }
    function addFloat(x, y, txt, col) {
      floats.push({ x, y, txt, col, life: 0.9 });
    }

    function bankPot() {
      if (state !== 'play' || pot <= 0) return;
      const cx = W / 2, cy = H / 2;
      const gained = Math.floor(pot);
      score += gained;
      pot = 0; potStreak = 0;
      heat = Math.max(0, heat - 22);
      playSfx('bank', 1.05);
      burst(cx, cy, '#4ADE80', 18);
      addFloat(cx, cy - 30, 'BANKED +' + gained + '!', '#4ADE80');
      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('sd_best_v1', String(bestScore));
        playSfx('best', 1.0);
      }
      syncHud();
    }

    function triggerDamage(reason, x, y) {
      shields -= 1;
      const lostPot = Math.floor(pot);
      pot = 0; potStreak = 0; heat = Math.max(0, heat - 40);
      shake = 12; hitStop = 0.055;
      playSfx('hit', 0.9);
      burst(x, y, '#F87171', 22);
      addFloat(x, y - 16, lostPot > 0 ? reason + ' (-' + lostPot + ' POT)' : reason, '#F87171');
      if (shields <= 0) {
        state = 'over';
        if (score > bestScore) {
          bestScore = score;
          localStorage.setItem('sd_best_v1', String(bestScore));
        }
        if (elapsed > 6 && score / elapsed > bestRate) {
          bestRate = Math.round(score / elapsed);
          localStorage.setItem('sd_rate_v1', String(bestRate));
        }
        const target = Math.max(bestScore, urlBeat, 350);
        const pct = Math.min(99, Math.max(8, Math.round((score / target) * 100)));
        overScore.textContent = score.toLocaleString() + ' PTS';
        overMsg.textContent = pct >= 90 ? ('SO CLOSE! ' + pct + '% of ' + target.toLocaleString() + ' target — one earlier Bank wins it!') : ('Reached ' + pct + '% of ' + target.toLocaleString() + ' target. Thread Gold Wormholes for +250 & cool heat!');
        soCloseFill.style.width = pct + '%';
        const challUrl = SITE_URL + '/arcade/solar-drift?beat=' + score;
        shareXBtn.href = 'https://x.com/intent/tweet?text=' + encodeURIComponent('☀️ I banked ' + score.toLocaleString() + ' PTS in SOLAR DRIFT: ORBITAL SLINGSHOT! Can you beat my ghost pace? ' + challUrl);
        copyBtn.onclick = () => { navigator.clipboard?.writeText(challUrl); copyBtn.textContent = 'Copied ✅'; setTimeout(() => copyBtn.textContent = ${JSON.stringify(L.copyChallenge)}, 1400); };
        overOverlay.classList.add('open');
      }
      syncHud();
    }

    function setDive(on) {
      if (state === 'ready') { unlockAudio(); resetGame(); }
      if (state !== 'play') return;
      diving = on;
      diveBtn.classList.toggle('active', on);
    }

    diveBtn.addEventListener('pointerdown', e => { e.preventDefault(); unlockAudio(); setDive(true); });
    window.addEventListener('pointerup', () => setDive(false));
    canvas.addEventListener('pointerdown', e => { e.preventDefault(); unlockAudio(); setDive(true); });
    bankBtn.addEventListener('click', () => { unlockAudio(); bankPot(); });
    document.getElementById('sdRetryBtn').addEventListener('click', () => { unlockAudio(); resetGame(); });
    muteBtn.addEventListener('click', () => { muted = !muted; muteBtn.textContent = muted ? MUTE_OFF : MUTE_ON; });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); unlockAudio(); if (state === 'over') resetGame(); else setDive(true); }
      if (e.code === 'KeyB') { unlockAudio(); bankPot(); }
      if (e.code === 'KeyR' && state === 'over') { unlockAudio(); resetGame(); }
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp') setDive(false);
    });

    let last = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const cx = W / 2, cy = H / 2;
      const outerR = Math.min(W, H) * 0.40;
      const innerR = outerR * 0.56;

      if (state === 'play') {
        if (hitStop > 0) { hitStop -= dt; }
        else {
          elapsed += dt;
          cycleTimer += dt;
          // Tension & Release: 12s Solar Storm -> 3.5s Calm Harvest
          const cyclePos = cycleTimer % 15.5;
          const prevStorm = stormMode;
          stormMode = cyclePos >= 3.5;
          if (!prevStorm && stormMode) playSfx('warn', 1.0);

          const speed = (diving ? 2.45 : 1.55) * (1 + Math.min(0.65, elapsed * 0.012));
          angle += speed * dt;
          const targetR = diving ? 0 : 1;
          radiusNorm += (targetR - radiusNorm) * Math.min(1, dt * 11);

          if (diving) {
            heat += (stormMode ? 24 : 16) * dt;
            if (heat >= 100) {
              const px = cx + Math.cos(angle) * (innerR + (outerR - innerR) * radiusNorm);
              const py = cy + Math.sin(angle) * (innerR + (outerR - innerR) * radiusNorm);
              triggerDamage('CORONA OVERHEAT', px, py);
            }
          } else {
            heat = Math.max(0, heat - 28 * dt);
          }

          // Spawn Shards (inner corona = 3x gold shards, outer = 1x emerald shards)
          spawnAcc += dt;
          if (spawnAcc >= (stormMode ? 0.52 : 0.72)) {
            spawnAcc = 0;
            const inner = Math.random() < 0.55;
            const a = angle + 1.15 + Math.random() * 2.1;
            entities.push({ kind: 'shard', a, inner, life: 6.5 });
          }

          // Spawn Telegraphed Solar Flares during Storm
          if (stormMode) {
            flareAcc += dt;
            if (flareAcc >= Math.max(1.25, 2.2 - elapsed * 0.018)) {
              flareAcc = 0;
              const a = angle + 0.95 + Math.random() * 0.85;
              const inner = Math.random() < 0.62;
              entities.push({ kind: 'flare', a, inner, windup: 0.65, active: 0.45 });
              playSfx('warn', 1.25);
            }
          }

          // Hidden Shortcut: Golden Wormhole Arc on inner corona
          warpAcc += dt;
          if (warpAcc >= 6.8) {
            warpAcc = 0;
            entities.push({ kind: 'warp', a: angle + 1.5, inner: true, life: 5.5 });
          }

          // The Comeback: Repair Beacon when shields == 1
          if (shields === 1) {
            repairAcc += dt;
            if (repairAcc >= 7.5) {
              repairAcc = 0;
              entities.push({ kind: 'repair', a: angle + 1.7, inner: false, life: 6.0 });
            }
          }

          const pr = innerR + (outerR - innerR) * radiusNorm;
          const px = cx + Math.cos(angle) * pr;
          const py = cy + Math.sin(angle) * pr;

          for (let i = entities.length - 1; i >= 0; i--) {
            const e = entities[i];
            const er = e.inner ? innerR : outerR;
            const ex = cx + Math.cos(e.a) * er;
            const ey = cy + Math.sin(e.a) * er;
            const dist = Math.hypot(px - ex, py - ey);

            if (e.kind === 'flare') {
              if (e.windup > 0) { e.windup -= dt; }
              else {
                e.active -= dt;
                if (dist < 28) {
                  entities.splice(i, 1);
                  triggerDamage('FLARE HIT', px, py);
                  continue;
                }
                if (e.active <= 0) entities.splice(i, 1);
              }
            } else {
              e.life -= dt;
              if (dist < (e.kind === 'warp' ? 30 : 25)) {
                entities.splice(i, 1);
                if (e.kind === 'shard') {
                  potStreak++;
                  const mult = e.inner ? 3 : 1;
                  const pts = Math.round((15 + potStreak * 6) * mult);
                  pot += pts;
                  playSfx(e.inner ? 'corona' : 'shard', 1 + Math.min(0.55, potStreak * 0.04));
                  burst(ex, ey, e.inner ? '#D4AF6A' : '#4ADE80', 10);
                  addFloat(ex, ey - 10, '+' + pts + (e.inner ? ' (3×)' : ''), e.inner ? '#F7DDA4' : '#4ADE80');
                } else if (e.kind === 'warp') {
                  pot += 250;
                  heat = 0;
                  hitStop = 0.04;
                  playSfx('warp', 1.15);
                  burst(ex, ey, '#F7DDA4', 22);
                  addFloat(ex, ey - 14, 'WORMHOLE +250 & COOL!', '#F7DDA4');
                } else if (e.kind === 'repair') {
                  shields = Math.min(3, shields + 1);
                  playSfx('heal', 1.0);
                  burst(ex, ey, '#93C5FD', 18);
                  addFloat(ex, ey - 14, 'COMEBACK +1 SHIELD!', '#93C5FD');
                }
                syncHud();
                continue;
              }
              if (e.life <= 0) entities.splice(i, 1);
            }
          }
          syncHud();
        }
      }

      // Draw frame
      c.save();
      c.fillStyle = '#09090B';
      c.fillRect(0, 0, W, H);
      if (shake > 0.2) {
        c.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
        shake *= 0.86;
      }

      // Central Sun core (glows brighter during Storm)
      const sunGrad = c.createRadialGradient(cx, cy, 4, cx, cy, innerR * 0.82);
      sunGrad.addColorStop(0, stormMode ? '#FDE68A' : '#F7DDA4');
      sunGrad.addColorStop(0.35, stormMode ? 'rgba(248,113,113,.45)' : 'rgba(212,175,106,.30)');
      sunGrad.addColorStop(1, 'rgba(9,9,11,0)');
      c.fillStyle = sunGrad;
      c.beginPath(); c.arc(cx, cy, innerR * 0.82, 0, Math.PI * 2); c.fill();

      // Inner 3x Corona Ring & Outer 1x Safe Orbit
      c.strokeStyle = stormMode ? 'rgba(248,113,113,.42)' : 'rgba(212,175,106,.36)';
      c.setLineDash([6, 6]); c.lineWidth = 1.6;
      c.beginPath(); c.arc(cx, cy, innerR, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
      c.strokeStyle = 'rgba(245,241,232,.18)'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(cx, cy, outerR, 0, Math.PI * 2); c.stroke();

      c.fillStyle = 'rgba(212,175,106,.55)';
      c.font = '600 10px JetBrains Mono, monospace';
      c.textAlign = 'center';
      c.fillText('3× CORONA', cx, cy - innerR + 14);
      c.fillStyle = 'rgba(161,158,149,.55)';
      c.fillText('1× SAFE ORBIT', cx, cy - outerR - 8);

      // Entities
      for (const e of entities) {
        const er = e.inner ? innerR : outerR;
        const ex = cx + Math.cos(e.a) * er;
        const ey = cy + Math.sin(e.a) * er;
        if (e.kind === 'shard') {
          c.fillStyle = e.inner ? '#D4AF6A' : '#4ADE80';
          c.beginPath();
          c.moveTo(ex, ey - 8); c.lineTo(ex + 7, ey); c.lineTo(ex, ey + 8); c.lineTo(ex - 7, ey); c.closePath();
          c.fill();
        } else if (e.kind === 'warp') {
          c.strokeStyle = '#F7DDA4'; c.lineWidth = 3;
          c.beginPath(); c.arc(ex, ey, 14, 0, Math.PI * 2); c.stroke();
          c.fillStyle = 'rgba(212,175,106,.24)'; c.fill();
        } else if (e.kind === 'repair') {
          c.fillStyle = '#93C5FD';
          c.beginPath(); c.arc(ex, ey, 9, 0, Math.PI * 2); c.fill();
        } else if (e.kind === 'flare') {
          if (e.windup > 0) {
            c.strokeStyle = 'rgba(248,113,113,.75)'; c.lineWidth = 2; c.setLineDash([4, 4]);
            c.beginPath(); c.arc(ex, ey, 18 + e.windup * 18, 0, Math.PI * 2); c.stroke();
            c.setLineDash([]);
          } else {
            c.fillStyle = '#F87171';
            c.beginPath(); c.arc(ex, ey, 19, 0, Math.PI * 2); c.fill();
          }
        }
      }

      // Player craft
      const pr = innerR + (outerR - innerR) * radiusNorm;
      const px = cx + Math.cos(angle) * pr;
      const py = cy + Math.sin(angle) * pr;
      c.save();
      c.translate(px, py);
      c.rotate(angle + Math.PI / 2);
      c.fillStyle = diving ? '#F7DDA4' : '#F5F1E8';
      c.shadowColor = diving ? '#D4AF6A' : '#4ADE80';
      c.shadowBlur = diving ? 16 : 8;
      c.beginPath();
      c.moveTo(0, -11); c.lineTo(8, 9); c.lineTo(0, 5); c.lineTo(-8, 9); c.closePath();
      c.fill();
      c.restore();

      // Ready prompt
      if (state === 'ready') {
        c.fillStyle = 'rgba(245,241,232,.9)';
        c.font = '600 13px JetBrains Mono, monospace';
        c.fillText('PRESS SPACE OR HOLD DIVE TO LAUNCH', cx, cy + outerR + 28);
      }

      // Particles & floats
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        c.globalAlpha = Math.max(0, p.life / p.max);
        c.fillStyle = p.col;
        c.fillRect(p.x - 2, p.y - 2, 4, 4);
      }
      c.globalAlpha = 1;
      for (let i = floats.length - 1; i >= 0; i--) {
        const f = floats[i];
        f.y -= 32 * dt; f.life -= dt;
        if (f.life <= 0) { floats.splice(i, 1); continue; }
        c.globalAlpha = Math.min(1, f.life * 1.4);
        c.fillStyle = f.col;
        c.font = '700 12px JetBrains Mono, monospace';
        c.textAlign = 'center';
        c.fillText(f.txt, f.x, f.y);
      }
      c.globalAlpha = 1;
      c.restore();
    }
    requestAnimationFrame(loop);
  })();
  </script>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'SOLAR DRIFT: ORBITAL SLINGSHOT',
    url: canonical,
    genre: ['Arcade', 'Action', 'Browser Game'],
    playMode: 'SinglePlayer',
    applicationCategory: 'Game',
    operatingSystem: 'Web Browser',
    isAccessibleForFree: true,
    publisher: { '@type': 'Organization', name: siteName, url: siteUrl }
  };

  if (layoutFn) {
    return layoutFn({
      title: L.title,
      desc: L.desc,
      path: '/arcade/solar-drift',
      ogUrl: canonical,
      body: gameFragment,
      tickerItems,
      lang,
      extraJsonLd: jsonLd
    });
  }

  return `<!doctype html><html lang="${lang === 'zh' ? 'zh-Hant' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escHtml(L.title)}</title><meta name="description" content="${escHtml(L.desc)}"><link rel="canonical" href="${escHtml(canonical)}"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>body{margin:0;padding:24px 16px 48px;background:#09090B;color:#F5F1E8;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>${gameFragment}</body></html>`;
}
