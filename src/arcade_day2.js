import { escHtml } from './security.js';
import { renderSitewideAdSlot } from './guides.js';

const SFX_CDN = 'https://cdn.jsdelivr.net/gh/wyzowl/sfx-kit@main';

function langPick(obj, lang) {
  return obj[lang] || obj.en;
}

export function renderPrismAegisGameHtml({ siteUrl, lang = 'en', isCoinetnet = false, aadsUnitId = '', layoutFn = null, tickerItems = [] }) {
  const L = langPick(
    {
      en: {
        title: 'PRISM AEGIS: TRINITY PARRY — Day 02 Red Dot Tactical Arcade',
        desc: 'Master the 3-element Hard Counter triangle (Solar / Pulse / Ember), spend one shared Flux bar on Shield Repair or 4s Nova Shatter, survive telegraphed Sentinels & build multiplicative Synergy cards.',
        eyebrow: 'DAY 02 · 7-MECHANIC TACTICAL COMBO · WYZOWL CC0 STUDIO AUDIO',
        h1: 'PRISM AEGIS: TRINITY PARRY',
        sub: 'Match incoming shards by shape & color (1=Gold ◆, 2=Emerald ▲, 3=Vermilion ⬡) inside the parry ring. Spend shared Flux on Q=Shield Repair (50) or SPACE=Nova Shatter (100). Pick multiplicative Synergy upgrades every wave!',
        score: 'SCORE',
        wave: 'WAVE',
        shields: 'AEGIS SHIELDS',
        best: 'PERSONAL BEST',
        bSolar: '1 · SOLAR ◆',
        bPulse: '2 · PULSE ▲',
        bEmber: '3 · EMBER ⬡',
        bHeal: 'Q · REPAIR (50)',
        bNova: 'SPACE · NOVA (100)',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: MUTED',
        retry: 'INSTANT RETRY [R]',
        shareX: 'Challenge on X',
        copyChallenge: 'Copy PK Link',
        backHub: '← All Arcade Games',
        pickTitle: 'WAVE CLEARED — PICK ONE UPGRADE',
        pickSub: 'Combine matching tags ([OIL]+[SPARK], [CRYO]+[ECHO], [PRISM]+[SPARK]) to unlock multiplicative Synergies!',
        controlsHint: '1/2/3 = Counter Match · Q = Repair Shield (50 Flux) · SPACE = 4s Nova Overdrive (100 Flux) · Closing Arena every wave'
      },
      zh: {
        title: '稜鏡神盾：三元彈反 (PRISM AEGIS) — Day 02 紅點美學爽感小遊戲',
        desc: '三大屬性硬克制彈反（金菱／翠三角／赤六角）、單一能量雙用抉擇（修盾 vs 4 秒星爆清場）、每波三選一乘法協同卡與空間收縮！',
        eyebrow: 'DAY 02 · 七大機制戰術組合拳 · WYZOWL CC0 48KHZ 音效',
        h1: '稜鏡神盾 · PRISM AEGIS',
        sub: '看清來襲碎片的形狀與顏色，在彈反環內按下對應鍵（1=香檳金◆、2=翡翠▲、3=赤紅⬡）。共用能量可按 Q 補盾(50) 或按 空白鍵 觸發星爆清場(100)，每波三選一疊出乘法協同！',
        score: '總分',
        wave: '波次',
        shields: '護盾值',
        best: '個人最高紀錄',
        bSolar: '1 · 耀金 ◆',
        bPulse: '2 · 翠脈 ▲',
        bEmber: '3 · 赤焰 ⬡',
        bHeal: 'Q · 補盾 (50)',
        bNova: '空白鍵 · 星爆 (100)',
        muteOn: '音效：開',
        muteOff: '音效：靜音',
        retry: '0.15秒瞬開重玩 [R]',
        shareX: '發起 X 分數挑戰',
        copyChallenge: '複製 PK 連結',
        backHub: '← 返回小遊戲館',
        pickTitle: '波次突破 — 三選一強化（疊出乘法協同！）',
        pickSub: '配對標籤（[OIL]+[SPARK] 燃爆鏈、[CRYO]+[ECHO] 晶滯、[PRISM]+[SPARK] 稜鏡過載）直接倍率相乘！',
        controlsHint: '1/2/3＝屬性彈反 · Q＝消耗50能量補盾 · 空白鍵＝100能量4秒星爆清場 · 每波安全圈收縮'
      },
      es: {
        title: 'PRISM AEGIS: TRINITY PARRY — Arcade Táctico Día 02',
        desc: 'Triángulo de contraataque (Solar/Pulso/Brasa), barra de Flux compartida entre Escudo y Nova de 4s, cartas de sinergia multiplicativa y arena menguante.',
        eyebrow: 'DÍA 02 · COMBO DE 7 MECÁNICAS · AUDIO CC0 WYZOWL',
        h1: 'PRISM AEGIS: TRINITY PARRY',
        sub: 'Contraataca cada fragmento por forma y color (1=Oro ◆, 2=Esmeralda ▲, 3=Rojo ⬡). Usa Flux en Q=Reparar (50) o ESPACIO=Nova (100). ¡Elige mejoras con sinergia cada oleada!',
        score: 'PUNTOS',
        wave: 'OLEADA',
        shields: 'ESCUDOS',
        best: 'RÉCORD',
        bSolar: '1 · SOLAR ◆',
        bPulse: '2 · PULSO ▲',
        bEmber: '3 · BRASA ⬡',
        bHeal: 'Q · REPARAR (50)',
        bNova: 'ESPACIO · NOVA (100)',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        retry: 'REINTENTO INSTANTÁNEO [R]',
        shareX: 'Retar en X',
        copyChallenge: 'Copiar Reto',
        backHub: '← Todos los Juegos',
        pickTitle: 'OLEADA SUPERADA — ELIGE 1 DE 3',
        pickSub: 'Combina etiquetas ([OIL]+[SPARK], [CRYO]+[ECHO]) para multiplicar daño y energía.',
        controlsHint: '1/2/3 = Contraataque · Q = Reparar (50) · ESPACIO = Nova 4s (100)'
      },
      pt: {
        title: 'PRISM AEGIS: TRINITY PARRY — Arcade Tático Dia 02',
        desc: 'Triângulo de contra-ataque (Solar/Pulso/Brasa), barra de Flux compartilhada entre Escudo e Nova de 4s, cartas de sinergia multiplicativa e arena encolhendo.',
        eyebrow: 'DIA 02 · COMBO DE 7 MECÂNICAS · ÁUDIO CC0 WYZOWL',
        h1: 'PRISM AEGIS: TRINITY PARRY',
        sub: 'Bloqueie cada fragmento por forma e cor (1=Ouro ◆, 2=Esmeralda ▲, 3=Vermelho ⬡). Gaste Flux em Q=Escudo (50) ou ESPAÇO=Nova (100). Monte sinergias a cada onda!',
        score: 'PONTOS',
        wave: 'ONDA',
        shields: 'ESCUDOS',
        best: 'RECORDE',
        bSolar: '1 · SOLAR ◆',
        bPulse: '2 · PULSO ▲',
        bEmber: '3 · BRASA ⬡',
        bHeal: 'Q · ESCUDO (50)',
        bNova: 'ESPAÇO · NOVA (100)',
        muteOn: 'SFX: ON',
        muteOff: 'SFX: OFF',
        retry: 'TENTAR DE NOVO [R]',
        shareX: 'Desafiar no X',
        copyChallenge: 'Copiar Desafio',
        backHub: '← Todos os Jogos',
        pickTitle: 'ONDA VENCIDA — ESCOLHA 1 DE 3',
        pickSub: 'Combine tags ([OIL]+[SPARK], [CRYO]+[ECHO]) para desbloquear sinergias multiplicativas!',
        controlsHint: '1/2/3 = Contra-ataque · Q = Escudo (50) · ESPAÇO = Nova 4s (100)'
      }
    },
    lang
  );

  const todayUtc = new Date().toISOString().slice(0, 10);
  const canonical = `${siteUrl}/arcade/prism-aegis`;

  const aadsSlot = isCoinetnet && aadsUnitId
    ? `<!-- BEGIN AADS AD UNIT ${escHtml(aadsUnitId)} --><div id="frame" style="width:100%;margin:22px auto 0;position:relative;z-index:99;"><iframe data-aa='${escHtml(aadsUnitId)}' src='//acceptable.a-ads.com/${escHtml(aadsUnitId)}/?size=Adaptive' style='border:0;padding:0;width:min(728px,100%);height:auto;min-height:90px;overflow:hidden;display:block;margin:auto;background:transparent;'></iframe></div><!-- END AADS AD UNIT ${escHtml(aadsUnitId)} -->`
    : '';

  const gameFragment = `
  <style>
    .pa-wrap { max-width:980px; margin:0 auto; display:flex; flex-direction:column; gap:16px; }
    .pa-head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; flex-wrap:wrap; }
    .pa-eyebrow { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:.72rem; letter-spacing:.12em; color:#D4AF6A; text-transform:uppercase; }
    .pa-h1 { font-family:'Instrument Serif',Georgia,serif; font-size:clamp(2rem,4vw,2.9rem); font-weight:400; margin:6px 0 4px; color:#F5F1E8; line-height:1.08; }
    .pa-sub { color:#A19E95; font-size:.9rem; max-width:740px; margin:0; line-height:1.55; }
    .pa-pill { font-family:'JetBrains Mono',monospace; font-size:.74rem; padding:6px 11px; border-radius:8px; border:1px solid rgba(212,175,106,.24); background:#121217; color:#F5F1E8; cursor:pointer; text-decoration:none; }
    .pa-pill:hover { border-color:#D4AF6A; color:#D4AF6A; }
    .pa-hud { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; }
    .pa-stat { background:#121217; border:1px solid rgba(212,175,106,.18); border-radius:12px; padding:10px 14px; }
    .pa-stat.hi { border-color:rgba(212,175,106,.45); background:linear-gradient(145deg,#17140E,#121217); }
    .pa-k { font-family:'JetBrains Mono',monospace; font-size:.66rem; letter-spacing:.08em; color:#9B9890; text-transform:uppercase; }
    .pa-v { font-family:'JetBrains Mono',monospace; font-size:clamp(1.15rem,2.3vw,1.6rem); font-weight:700; font-variant-numeric:tabular-nums; margin-top:3px; color:#F5F1E8; }
    .pa-stat.hi .pa-v { color:#D4AF6A; }
    .pa-stage { position:relative; background:#09090B; border:1px solid rgba(212,175,106,.34); border-radius:18px; overflow:hidden; box-shadow:0 24px 60px rgba(0,0,0,.55); touch-action:manipulation; user-select:none; }
    .pa-bars { display:grid; grid-template-columns:1.3fr 1fr; gap:12px; padding:10px 14px; background:#111115; border-bottom:1px solid rgba(245,241,232,.08); align-items:center; }
    .pa-blbl { display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:.68rem; color:#9B9890; margin-bottom:4px; }
    .pa-track { height:7px; border-radius:999px; background:#1C1C22; overflow:hidden; }
    .pa-flux { height:100%; width:0%; background:linear-gradient(90deg,#D4AF6A,#4ADE80); transition:width .09s; }
    .pa-syn { display:flex; flex-wrap:wrap; gap:5px; justify-content:flex-end; font-family:'JetBrains Mono',monospace; font-size:.68rem; }
    .pa-chip { padding:3px 7px; border-radius:6px; background:#181820; border:1px solid rgba(212,175,106,.28); color:#D4AF6A; }
    .pa-chip.active-syn { background:rgba(74,222,128,.16); border-color:#4ADE80; color:#4ADE80; font-weight:700; }
    #paCanvas { width:100%; height:410px; display:block; }
    .pa-ctrls { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; padding:12px 14px 8px; background:#111115; border-top:1px solid rgba(245,241,232,.08); }
    .pa-btn { border-radius:10px; padding:14px 10px; font-family:'JetBrains Mono',monospace; font-size:.86rem; font-weight:800; cursor:pointer; border:1px solid transparent; transition:transform .08s; }
    .pa-btn:active { transform:scale(.96); }
    .pa-solar { background:rgba(212,175,106,.18); border-color:#D4AF6A; color:#F7DDA4; }
    .pa-pulse { background:rgba(74,222,128,.16); border-color:#4ADE80; color:#86EFAC; }
    .pa-ember { background:rgba(248,113,113,.16); border-color:#F87171; color:#FCA5A5; }
    .pa-act { display:grid; grid-template-columns:1fr 1.2fr; gap:8px; padding:0 14px 12px; background:#111115; }
    .pa-heal { background:#181820; border:1px solid rgba(147,197,253,.4); color:#93C5FD; padding:11px; border-radius:10px; font-family:'JetBrains Mono',monospace; font-size:.8rem; font-weight:700; cursor:pointer; }
    .pa-nova { background:linear-gradient(135deg,#D4AF6A,#B88E44); border:0; color:#09090B; padding:11px; border-radius:10px; font-family:'JetBrains Mono',monospace; font-size:.82rem; font-weight:800; cursor:pointer; }
    .pa-nova:disabled, .pa-heal:disabled { opacity:.38; cursor:not-allowed; }
    .pa-overlay { position:absolute; inset:46px 0 118px 0; background:rgba(9,9,11,.91); backdrop-filter:blur(8px); display:none; align-items:center; justify-content:center; padding:18px; z-index:12; }
    .pa-overlay.open { display:flex; }
    .pa-modal { width:100%; max-width:560px; background:#121217; border:1px solid rgba(212,175,106,.48); border-radius:16px; padding:22px; text-align:center; display:flex; flex-direction:column; gap:12px; }
    .pa-modal h2 { font-family:'Instrument Serif',Georgia,serif; font-size:1.85rem; font-weight:400; margin:0; color:#F5F1E8; }
    .pa-picks { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; text-align:left; }
    .pa-pick { background:#09090B; border:1px solid rgba(212,175,106,.32); border-radius:12px; padding:13px; cursor:pointer; color:#F5F1E8; transition:.14s; display:flex; flex-direction:column; gap:6px; }
    .pa-pick:hover { border-color:#4ADE80; transform:translateY(-2px); }
    .pa-pick-tag { font-family:'JetBrains Mono',monospace; font-size:.68rem; color:#D4AF6A; font-weight:700; }
    .pa-pick-name { font-weight:700; font-size:.88rem; }
    .pa-pick-desc { font-size:.76rem; color:#A19E95; line-height:1.45; }
    .pa-sc { background:#09090B; border:1px solid rgba(212,175,106,.2); border-radius:10px; padding:12px; text-align:left; }
    .pa-sc-t { height:10px; background:#1E1E26; border-radius:999px; overflow:hidden; margin:8px 0 6px; }
    .pa-sc-f { height:100%; background:linear-gradient(90deg,#D4AF6A,#4ADE80); border-radius:999px; }
    .pa-vault { position:absolute; top:56px; left:50%; transform:translateX(-50%); background:rgba(17,17,21,.96); border:1px solid #D4AF6A; border-radius:12px; padding:9px 16px; font-family:'JetBrains Mono',monospace; font-size:.8rem; color:#D4AF6A; display:none; z-index:15; white-space:nowrap; }
    .pa-vault.show { display:block; }
    @media (max-width:640px) { .pa-hud { grid-template-columns:repeat(2,minmax(0,1fr)); } #paCanvas { height:320px; } .pa-picks { grid-template-columns:1fr; } .pa-btn { font-size:.74rem; padding:12px 6px; } }
  </style>

  <div class="pa-wrap">
    <div class="pa-head">
      <div>
        <div class="pa-eyebrow">${escHtml(L.eyebrow)} · DAILY #${todayUtc}</div>
        <h1 class="pa-h1">${escHtml(L.h1)}</h1>
        <p class="pa-sub">${escHtml(L.sub)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <a class="pa-pill" href="/arcade${lang !== 'en' ? `?lang=${lang}` : ''}">${escHtml(L.backHub)}</a>
        <button type="button" class="pa-pill" id="paMuteBtn">${escHtml(L.muteOn)}</button>
      </div>
    </div>

    <div class="pa-hud">
      <div class="pa-stat hi"><div class="pa-k">${escHtml(L.score)}</div><div class="pa-v" id="paScore">0</div></div>
      <div class="pa-stat"><div class="pa-k">${escHtml(L.wave)}</div><div class="pa-v" id="paWave">1</div></div>
      <div class="pa-stat"><div class="pa-k">${escHtml(L.shields)}</div><div class="pa-v" id="paShields">◆◆◆</div></div>
      <div class="pa-stat"><div class="pa-k">${escHtml(L.best)}</div><div class="pa-v" id="paBest">0</div></div>
    </div>

    <div class="pa-stage">
      <div class="pa-bars">
        <div>
          <div class="pa-blbl"><span>FLUX BAR (ONE RESOURCE · TWO USES)</span><span id="paFluxTxt">0 / 100</span></div>
          <div class="pa-track"><div class="pa-flux" id="paFluxBar"></div></div>
        </div>
        <div class="pa-syn" id="paSynBar"><span class="pa-chip">NO SYNERGY YET</span></div>
      </div>

      <div class="pa-vault" id="paToast"></div>
      <canvas id="paCanvas"></canvas>

      <div class="pa-overlay" id="paPickModal">
        <div class="pa-modal">
          <div class="pa-eyebrow">${escHtml(L.pickTitle)}</div>
          <p style="margin:0;font-size:.82rem;color:#A19E95;">${escHtml(L.pickSub)}</p>
          <div class="pa-picks" id="paPickGrid"></div>
        </div>
      </div>

      <div class="pa-overlay" id="paOverModal">
        <div class="pa-modal">
          <div class="pa-eyebrow" id="paOverTag">AEGIS SHATTERED · SO CLOSE</div>
          <h2 id="paOverScore">0 PTS</h2>
          <div class="pa-sc">
            <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:.74rem;">
              <span id="paSoCloseLbl">TARGET</span>
              <span id="paSoClosePct">0%</span>
            </div>
            <div class="pa-sc-t"><div class="pa-sc-f" id="paSoCloseBar" style="width:0%"></div></div>
            <div style="font-size:.76rem;color:#A19E95;" id="paOverNote"></div>
          </div>
          <button type="button" class="pa-nova" id="paRetryBtn" style="width:100%;padding:14px;">${escHtml(L.retry)}</button>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <a class="pa-pill" id="paShareX" target="_blank" rel="noopener">${escHtml(L.shareX)}</a>
            <button type="button" class="pa-pill" id="paCopyBtn">${escHtml(L.copyChallenge)}</button>
          </div>
        </div>
      </div>

      <div class="pa-ctrls">
        <button type="button" class="pa-btn pa-solar" id="paBtn0">${escHtml(L.bSolar)}</button>
        <button type="button" class="pa-btn pa-pulse" id="paBtn1">${escHtml(L.bPulse)}</button>
        <button type="button" class="pa-btn pa-ember" id="paBtn2">${escHtml(L.bEmber)}</button>
      </div>
      <div class="pa-act">
        <button type="button" class="pa-heal" id="paHealBtn" disabled>${escHtml(L.bHeal)}</button>
        <button type="button" class="pa-nova" id="paNovaBtn" disabled>${escHtml(L.bNova)}</button>
      </div>
    </div>

    <div style="text-align:center;font-family:'JetBrains Mono',monospace;font-size:.72rem;color:#9B9890;">${escHtml(L.controlsHint)}</div>
    ${aadsSlot}
  </div>

  <script>
  (function(){
    const SFX_CDN = ${JSON.stringify(SFX_CDN)};
    const CANONICAL = ${JSON.stringify(canonical)};
    const MUTE_ON = ${JSON.stringify(L.muteOn)};
    const MUTE_OFF = ${JSON.stringify(L.muteOff)};
    const TODAY = ${JSON.stringify(todayUtc)};

    const canvas = document.getElementById('paCanvas');
    const ctx = canvas.getContext('2d');
    const elScore = document.getElementById('paScore');
    const elWave = document.getElementById('paWave');
    const elShields = document.getElementById('paShields');
    const elBest = document.getElementById('paBest');
    const elFluxTxt = document.getElementById('paFluxTxt');
    const elFluxBar = document.getElementById('paFluxBar');
    const elSynBar = document.getElementById('paSynBar');
    const elHeal = document.getElementById('paHealBtn');
    const elNova = document.getElementById('paNovaBtn');
    const elPickModal = document.getElementById('paPickModal');
    const elPickGrid = document.getElementById('paPickGrid');
    const elOverModal = document.getElementById('paOverModal');
    const elToast = document.getElementById('paToast');

    // Deterministic Daily UTC PRNG
    function hashSeed(str){ let h=2166136261>>>0; for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);} return h>>>0; }
    function makeRng(seed){ let s=seed||1; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }

    // Studio Audio (Wyzowl CC0 + Web Audio synth fallback)
    let actx=null, muted=false;
    const buffers={};
    const SFX_MAP = {
      hit: '/sounds/tones/tone-step-1.wav',
      perfect: '/sounds/tones/tone-ding-high.wav',
      shimmer: '/sounds/shimmers/shimmer-medium-bright.wav',
      alert: '/sounds/notifications/notification-alert-clear.wav',
      nova: '/sounds/booms-and-bass/bass-808-short.wav',
      impact: '/sounds/impacts/impact-deep-hard.wav',
      miss: '/sounds/notifications/notification-error-clear.wav',
      heal: '/sounds/money/money-coin-stack.wav',
      jackpot: '/sounds/celebration/celebration-confetti.wav'
    };
    function initAudio(){
      if(actx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      actx = new AC();
      Object.entries(SFX_MAP).forEach(([k,path])=>{
        fetch(SFX_CDN + path).then(r=>r.arrayBuffer()).then(b=>actx.decodeAudioData(b)).then(d=>{ buffers[k]=d; }).catch(()=>{});
      });
    }
    function playSfx(name, rate=1, vol=0.55){
      if(muted) return;
      initAudio();
      if(!actx) return;
      if(actx.state==='suspended') actx.resume();
      if(buffers[name]){
        const src = actx.createBufferSource();
        const g = actx.createGain();
        src.buffer = buffers[name];
        src.playbackRate.value = Math.max(0.6, Math.min(2.2, rate));
        g.gain.value = vol;
        src.connect(g); g.connect(actx.destination); src.start();
        return;
      }
      // Instant synth fallback
      const osc = actx.createOscillator(), g = actx.createGain();
      osc.type = name==='miss' ? 'sawtooth' : 'triangle';
      const base = name==='perfect'?880 : name==='nova'?110 : name==='miss'?160 : name==='alert'?640 : 440;
      osc.frequency.setValueAtTime(base * rate, actx.currentTime);
      g.gain.setValueAtTime(0.14, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.16);
      osc.connect(g); g.connect(actx.destination); osc.start(); osc.stop(actx.currentTime + 0.17);
    }

    const TYPES = [
      { id:0, name:'SOLAR', color:'#D4AF6A', glow:'rgba(212,175,106,.45)' },
      { id:1, name:'PULSE', color:'#4ADE80', glow:'rgba(74,222,128,.45)' },
      { id:2, name:'EMBER', color:'#F87171', glow:'rgba(248,113,113,.45)' }
    ];

    const UPGRADES = [
      { id:'oil', tag:'OIL', name:'Naphtha Coating', desc:'+30% shard score. Pairs with [SPARK] for Ignition Chain (×2.5)!', apply: s => { s.scoreMult *= 1.3; } },
      { id:'spark', tag:'SPARK', name:'Arc Conduit', desc:'+25% Flux per parry. Pairs with [OIL] or [PRISM]!', apply: s => { s.fluxMult *= 1.25; } },
      { id:'cryo', tag:'CRYO', name:'Chrono Frost', desc:'Shards move 15% slower. Pairs with [ECHO] for Crystal Stasis (×2.2)!', apply: s => { s.slowMult *= 0.85; } },
      { id:'echo', tag:'ECHO', name:'Harmonic Ring', desc:'+25% wider Perfect Parry zone. Pairs with [CRYO]!', apply: s => { s.perfectBand *= 1.25; } },
      { id:'prism', tag:'PRISM', name:'Tri-Refractor', desc:'+1 Max Shield & restore 1 Shield now. Pairs with [SPARK]!', apply: s => { s.maxShields = Math.min(5, s.maxShields + 1); s.shields = Math.min(s.maxShields, s.shields + 1); } }
    ];

    let best = Number(localStorage.getItem('pa_best_v1') || 0);
    let pity = Number(localStorage.getItem('pa_pity_v1') || 0);
    const params = new URLSearchParams(location.search);
    const challengeTarget = Math.max(0, Number(params.get('beat') || 0));
    elBest.textContent = best.toLocaleString();

    let W=640, H=410, DPR=1;
    function resize(){
      const r = canvas.getBoundingClientRect();
      DPR = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(300, r.width); H = Math.max(280, r.height);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    window.addEventListener('resize', resize);

    let st, rng;
    function toast(msg){
      elToast.textContent = msg;
      elToast.classList.add('show');
      clearTimeout(toast._t);
      toast._t = setTimeout(()=>elToast.classList.remove('show'), 1900);
    }

    function resetRun(){
      rng = makeRng(hashSeed('prism-aegis-' + TODAY));
      st = {
        score:0, wave:1, shields:3, maxShields:3, flux:25, combo:0,
        shards:[], particles:[], shockwaves:[], floats:[],
        spawnTimer:0.45, spawnedInWave:0, waveTarget:8,
        novaTimer:0, hitStop:0, shake:0, flash:0, flashColor:'#D4AF6A',
        paused:false, over:false, started:false,
        tags: new Set(), syns: new Set(),
        scoreMult:1, fluxMult:1, slowMult:1, perfectBand:24
      };
      elOverModal.classList.remove('open');
      elPickModal.classList.remove('open');
      syncHud();
    }

    function recomputeSynergies(){
      const t = st.tags;
      const before = st.syns.size;
      if(t.has('OIL') && t.has('SPARK')) st.syns.add('IGNITION ×2.5');
      if(t.has('CRYO') && t.has('ECHO')) st.syns.add('STASIS ×2.2');
      if(t.has('PRISM') && t.has('SPARK')) st.syns.add('OVERLOAD +35%');
      if(st.syns.size > before){
        playSfx('jackpot', 1.05, 0.7);
        toast('⚡ SYNERGY UNLOCKED: ' + [...st.syns].slice(-1)[0]);
      }
    }

    function syncHud(){
      elScore.textContent = Math.round(st.score).toLocaleString();
      elWave.textContent = String(st.wave);
      elShields.textContent = '◆'.repeat(Math.max(0, st.shields)) + '◇'.repeat(Math.max(0, st.maxShields - st.shields));
      elFluxTxt.textContent = Math.round(st.flux) + ' / 100';
      elFluxBar.style.width = Math.min(100, st.flux) + '%';
      elHeal.disabled = st.flux < 50 || st.shields >= st.maxShields || st.paused || st.over;
      elNova.disabled = st.flux < 100 || st.paused || st.over;
      if(st.syns.size){
        elSynBar.innerHTML = [...st.syns].map(s=>'<span class="pa-chip active-syn">'+s+'</span>').join('');
      } else if(st.tags.size){
        elSynBar.innerHTML = [...st.tags].map(t=>'<span class="pa-chip">['+t+']</span>').join('');
      } else {
        elSynBar.innerHTML = '<span class="pa-chip">BUILD TAG SYNERGY</span>';
      }
    }

    function burst(x, y, color, count=14){
      for(let i=0;i<count;i++){
        const a = Math.random() * Math.PI * 2;
        const sp = 70 + Math.random() * 210;
        st.particles.push({ x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, r:2+Math.random()*3, color, life:0.42+Math.random()*0.25, max:0.65 });
      }
      st.shockwaves.push({ x, y, r:12, maxR:85, color, life:0.32, max:0.32 });
    }
    function addFloat(x, y, txt, color, big=false){
      st.floats.push({ x, y, vy:-54, txt, color, big, life:0.75, max:0.75 });
    }

    function arenaMetrics(){
      const cx = W / 2, cy = H / 2;
      const baseOuter = Math.min(W, H) * 0.45;
      // Mechanic #12: Closing Space contracts outer arena smoothly each wave
      const shrink = Math.min(0.28, (st.wave - 1) * 0.045);
      const outerR = Math.max(108, baseOuter * (1 - shrink));
      const parryR = 64;
      const coreR = 28;
      return { cx, cy, outerR, parryR, coreR };
    }

    function spawnShard(){
      const { outerR } = arenaMetrics();
      const angle = rng() * Math.PI * 2;
      const type = Math.floor(rng() * 3);
      const isBoss = (st.spawnedInWave > 0 && st.spawnedInWave % 5 === 4);
      const baseSpeed = (86 + st.wave * 13) * st.slowMult;
      st.shards.push({
        type, angle, dist: outerR + 18,
        speed: isBoss ? baseSpeed * 0.72 : baseSpeed,
        boss: isBoss,
        windup: isBoss ? 0.55 : 0, // Mechanic #9: Telegraphed Danger
        vuln: 0,
        hit: false
      });
      if(isBoss) playSfx('alert', 1.0, 0.5);
      st.spawnedInWave++;
    }

    function parry(typeId){
      initAudio();
      if(st.over || st.paused) return;
      if(!st.started){ st.started = true; spawnShard(); }
      const { cx, cy, parryR, coreR } = arenaMetrics();

      // Find nearest active shard inside generous parry zone (coreR..parryR+54)
      let bestIdx = -1, bestDist = 9999;
      for(let i=0;i<st.shards.length;i++){
        const sh = st.shards[i];
        if(sh.dist <= parryR + 58 && sh.dist >= coreR - 6){
          if(sh.dist < bestDist){ bestDist = sh.dist; bestIdx = i; }
        }
      }
      if(bestIdx === -1){
        st.combo = 0;
        playSfx('miss', 1.2, 0.28);
        addFloat(cx, cy - 42, 'EARLY', '#9B9890', false);
        syncHud();
        return;
      }

      const sh = st.shards[bestIdx];
      const sx = cx + Math.cos(sh.angle) * sh.dist;
      const sy = cy + Math.sin(sh.angle) * sh.dist;

      if(sh.type !== typeId && st.novaTimer <= 0){
        // Wrong counter!
        st.combo = 0;
        st.shake = 7;
        playSfx('miss', 0.9, 0.5);
        addFloat(sx, sy - 10, 'WRONG COUNTER!', '#F87171', true);
        st.shards.splice(bestIdx, 1);
        damageCore();
        return;
      }

      const distErr = Math.abs(sh.dist - parryR);
      const isPerfect = distErr <= st.perfectBand || st.novaTimer > 0;
      st.combo++;
      let mult = (isPerfect ? 3 : 1) * (1 + Math.min(2.5, st.combo * 0.12)) * st.scoreMult;
      if(sh.boss && sh.vuln > 0) mult *= 4;
      if(st.syns.has('IGNITION ×2.5')) mult *= 2.5;
      if(isPerfect && st.syns.has('STASIS ×2.2')) mult *= 2.2;
      const pts = Math.round(25 * mult);
      st.score += pts;

      const fluxGain = (isPerfect ? 16 : 9) * st.fluxMult * (st.syns.has('OVERLOAD +35%') ? 1.35 : 1);
      st.flux = Math.min(100, st.flux + fluxGain);

      st.hitStop = isPerfect ? 0.042 : 0.018;
      st.shake = isPerfect ? 5.5 : 2.5;
      st.flash = isPerfect ? 0.85 : 0.35;
      st.flashColor = TYPES[sh.type].color;

      const pitch = 1 + Math.min(0.85, st.combo * 0.045);
      playSfx(isPerfect ? 'perfect' : 'hit', pitch, 0.58);
      if(isPerfect) playSfx('shimmer', 1.0, 0.35);

      burst(sx, sy, TYPES[sh.type].color, isPerfect ? 22 : 12);
      addFloat(sx, sy - 10, (isPerfect ? '3× PERFECT +' : '+') + pts, TYPES[sh.type].color, isPerfect);
      st.shards.splice(bestIdx, 1);

      // Check Wave Clear -> Pick One of Three (#5 + #18 Tension & Release + #15 Surprise Vault)
      if(st.spawnedInWave >= st.waveTarget && st.shards.length === 0){
        onWaveClear();
      }
      syncHud();
    }

    function useRepair(){
      if(st.flux < 50 || st.shields >= st.maxShields || st.paused || st.over) return;
      st.flux -= 50;
      st.shields++;
      const { cx, cy } = arenaMetrics();
      playSfx('heal', 1.1, 0.65);
      burst(cx, cy, '#93C5FD', 20);
      addFloat(cx, cy - 30, '+1 AEGIS SHIELD', '#93C5FD', true);
      // Push nearest shards back slightly
      st.shards.forEach(s => { s.dist += 38; });
      syncHud();
    }

    function useNova(){
      if(st.flux < 100 || st.paused || st.over) return;
      st.flux = 0;
      st.novaTimer = 4.0;
      st.shake = 10;
      st.flash = 1.0;
      st.flashColor = '#D4AF6A';
      playSfx('nova', 1.0, 0.72);
      playSfx('impact', 1.0, 0.65);
      const { cx, cy } = arenaMetrics();
      st.shards.forEach(sh => {
        const sx = cx + Math.cos(sh.angle) * sh.dist;
        const sy = cy + Math.sin(sh.angle) * sh.dist;
        const pts = Math.round(90 * st.scoreMult);
        st.score += pts;
        burst(sx, sy, '#D4AF6A', 16);
        addFloat(sx, sy, 'NOVA +' + pts, '#D4AF6A', true);
      });
      st.shards = [];
      toast('🔥 4s NOVA SHATTER OVERDRIVE!');
      if(st.spawnedInWave >= st.waveTarget) onWaveClear();
      syncHud();
    }

    function onWaveClear(){
      // Mechanic #15: Surprise Reward Vault (5% Jackpot, pity 30)
      pity++;
      const isJackpot = pity >= 30 || Math.random() < 0.05;
      if(isJackpot){
        pity = 0;
        const bonus = 500 * st.wave;
        st.score += bonus;
        playSfx('jackpot', 1.0, 0.75);
        toast('👑 SURPRISE VAULT JACKPOT +' + bonus + '!');
      } else {
        const bonus = 100 * st.wave;
        st.score += bonus;
        playSfx('heal', 1.0, 0.55);
        toast('✨ WAVE ' + st.wave + ' CLEAR (+' + bonus + ')');
      }
      localStorage.setItem('pa_pity_v1', String(pity));

      // Pause for Pick One of Three (#5)
      st.paused = true;
      const pool = [...UPGRADES].sort(()=>Math.random()-0.5).slice(0, 3);
      elPickGrid.innerHTML = '';
      pool.forEach(u => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pa-pick';
        btn.innerHTML = '<span class="pa-pick-tag">[' + u.tag + ']</span><span class="pa-pick-name">' + u.name + '</span><span class="pa-pick-desc">' + u.desc + '</span>';
        btn.addEventListener('click', () => {
          u.apply(st);
          st.tags.add(u.tag);
          recomputeSynergies();
          st.wave++;
          st.spawnedInWave = 0;
          st.waveTarget = 8 + st.wave * 2;
          st.spawnTimer = 0.55;
          st.paused = false;
          elPickModal.classList.remove('open');
          syncHud();
        });
        elPickGrid.appendChild(btn);
      });
      elPickModal.classList.add('open');
      syncHud();
    }

    function damageCore(){
      st.shields--;
      st.shake = 10;
      st.flash = 0.9;
      st.flashColor = '#F87171';
      playSfx('miss', 0.75, 0.65);
      if(st.shields <= 0){
        st.over = true;
        const finalScore = Math.round(st.score);
        const isNewBest = finalScore > best;
        if(isNewBest){ best = finalScore; localStorage.setItem('pa_best_v1', String(best)); elBest.textContent = best.toLocaleString(); playSfx('jackpot', 1.0, 0.7); }
        const goal = Math.max(challengeTarget, best, 1200);
        const pct = Math.min(100, Math.round((finalScore / goal) * 100));
        document.getElementById('paOverTag').textContent = isNewBest ? 'NEW PERSONAL BEST · WAVE ' + st.wave : 'AEGIS SHATTERED · WAVE ' + st.wave;
        document.getElementById('paOverScore').textContent = finalScore.toLocaleString() + ' PTS';
        document.getElementById('paSoCloseLbl').textContent = challengeTarget > 0 ? 'FRIEND CHALLENGE (' + challengeTarget.toLocaleString() + ')' : 'NEXT TARGET (' + goal.toLocaleString() + ')';
        document.getElementById('paSoClosePct').textContent = pct + '%';
        document.getElementById('paSoCloseBar').style.width = pct + '%';
        document.getElementById('paOverNote').textContent = finalScore >= goal ? 'Target crushed! Send your ?beat= link to challenge a friend.' : 'Only ' + (goal - finalScore).toLocaleString() + ' pts away — press R for <0.15s instant retry!';
        const pkUrl = CANONICAL + '?beat=' + finalScore;
        document.getElementById('paShareX').href = 'https://x.com/intent/tweet?text=' + encodeURIComponent('I scored ' + finalScore.toLocaleString() + ' (Wave ' + st.wave + ') in PRISM AEGIS: TRINITY PARRY! Beat my shield:') + '&url=' + encodeURIComponent(pkUrl);
        document.getElementById('paCopyBtn').onclick = () => { navigator.clipboard?.writeText(pkUrl); toast('Copied PK link: ' + pkUrl); };
        elOverModal.classList.add('open');
      }
      syncHud();
    }

    function drawPoly(x, y, sides, r, rot, color){
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for(let i=0;i<sides;i++){
        const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if(i===0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    let last = performance.now();
    function frame(now){
      const rawDt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dt = st.hitStop > 0 ? 0 : rawDt;
      if(st.hitStop > 0) st.hitStop = Math.max(0, st.hitStop - rawDt);
      if(st.shake > 0) st.shake = Math.max(0, st.shake - rawDt * 28);
      if(st.flash > 0) st.flash = Math.max(0, st.flash - rawDt * 3.5);

      const { cx, cy, outerR, parryR, coreR } = arenaMetrics();

      if(st.started && !st.paused && !st.over){
        if(st.novaTimer > 0) st.novaTimer = Math.max(0, st.novaTimer - dt);
        st.spawnTimer -= dt;
        if(st.spawnTimer <= 0 && st.spawnedInWave < st.waveTarget){
          spawnShard();
          st.spawnTimer = Math.max(0.55, 1.38 - st.wave * 0.08);
        }
        for(let i=st.shards.length-1; i>=0; i--){
          const sh = st.shards[i];
          if(sh.windup > 0){
            sh.windup -= dt;
            if(sh.windup <= 0) sh.vuln = 0.75; // Exposed punish window after telegraph!
          } else {
            if(sh.vuln > 0) sh.vuln -= dt;
            sh.dist -= sh.speed * dt;
          }
          if(sh.dist <= coreR){
            st.shards.splice(i, 1);
            if(st.novaTimer > 0){
              const pts = Math.round(60 * st.scoreMult);
              st.score += pts;
              burst(cx, cy, '#D4AF6A', 12);
              addFloat(cx, cy - 26, 'NOVA +' + pts, '#D4AF6A', false);
            } else {
              damageCore();
            }
            if(!st.over && st.spawnedInWave >= st.waveTarget && st.shards.length === 0) onWaveClear();
          }
        }
      }

      // Render
      ctx.save();
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, W, H);
      if(st.shake > 0) ctx.translate((Math.random()-0.5)*st.shake, (Math.random()-0.5)*st.shake);

      // Subtle architectural grid rings + Closing Space outer boundary (#12)
      ctx.strokeStyle = 'rgba(212,175,106,0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, outerR, 0, Math.PI*2); ctx.stroke();

      // Parry ring & Perfect band
      ctx.strokeStyle = st.novaTimer > 0 ? '#D4AF6A' : 'rgba(245,241,232,0.22)';
      ctx.lineWidth = st.novaTimer > 0 ? 4 : 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, parryR, 0, Math.PI*2); ctx.stroke();
      ctx.setLineDash([]);

      // Core Aegis
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR + 10);
      grad.addColorStop(0, st.novaTimer > 0 ? '#F7DDA4' : '#D4AF6A');
      grad.addColorStop(1, 'rgba(18,18,23,0.95)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(cx, cy, coreR, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = st.novaTimer > 0 ? '#4ADE80' : '#D4AF6A';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      if(!st.started){
        ctx.fillStyle = '#F5F1E8';
        ctx.font = '700 14px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PRESS 1 / 2 / 3 OR TAP ANY COUNTER TO BEGIN', cx, cy + coreR + 54);
      }

      // Draw incoming shards with distinct Hard Counter geometry (#7)
      st.shards.forEach(sh => {
        const sx = cx + Math.cos(sh.angle) * sh.dist;
        const sy = cy + Math.sin(sh.angle) * sh.dist;
        const meta = TYPES[sh.type];
        // Telegraph ring for Sentinel Boss (#9)
        if(sh.boss && sh.windup > 0){
          ctx.strokeStyle = '#F87171';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(sx, sy, 22 + sh.windup * 26, 0, Math.PI*2); ctx.stroke();
        }
        // Highlight when inside parry sweet spot
        const inZone = sh.dist <= parryR + 48;
        if(inZone){
          ctx.strokeStyle = meta.glow;
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(sx, sy, sh.boss ? 21 : 16, 0, Math.PI*2); ctx.stroke();
        }
        const sides = sh.type === 0 ? 4 : sh.type === 1 ? 3 : 6;
        drawPoly(sx, sy, sides, sh.boss ? 16 : 12, sh.angle, meta.color);
      });

      // Shockwaves
      for(let i=st.shockwaves.length-1;i>=0;i--){
        const sw = st.shockwaves[i];
        sw.life -= rawDt;
        if(sw.life <= 0){ st.shockwaves.splice(i,1); continue; }
        const prog = 1 - sw.life / sw.max;
        ctx.globalAlpha = (1 - prog) * 0.65;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r + prog * sw.maxR, 0, Math.PI*2); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Particles
      for(let i=st.particles.length-1;i>=0;i--){
        const p = st.particles[i];
        p.x += p.vx * rawDt; p.y += p.vy * rawDt; p.vx *= 0.93; p.vy *= 0.93; p.life -= rawDt;
        if(p.life <= 0){ st.particles.splice(i,1); continue; }
        ctx.globalAlpha = Math.max(0, p.life / p.max);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floats
      for(let i=st.floats.length-1;i>=0;i--){
        const f = st.floats[i];
        f.y += f.vy * rawDt; f.life -= rawDt;
        if(f.life <= 0){ st.floats.splice(i,1); continue; }
        ctx.globalAlpha = Math.max(0, f.life / f.max);
        ctx.fillStyle = f.color;
        ctx.font = (f.big ? '800 15px' : '700 12px') + ' "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(f.txt, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      if(st.flash > 0){
        ctx.fillStyle = st.flashColor;
        ctx.globalAlpha = st.flash * 0.18;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }

      // Live target bar (#13 So Close)
      const goal = Math.max(challengeTarget, best, 1200);
      const pct = Math.min(1, st.score / goal);
      ctx.fillStyle = 'rgba(245,241,232,0.08)';
      ctx.fillRect(16, H - 12, W - 32, 4);
      ctx.fillStyle = st.score >= goal ? '#4ADE80' : '#D4AF6A';
      ctx.fillRect(16, H - 12, (W - 32) * pct, 4);

      ctx.restore();
      requestAnimationFrame(frame);
    }

    document.getElementById('paBtn0').addEventListener('pointerdown', e=>{ e.preventDefault(); parry(0); });
    document.getElementById('paBtn1').addEventListener('pointerdown', e=>{ e.preventDefault(); parry(1); });
    document.getElementById('paBtn2').addEventListener('pointerdown', e=>{ e.preventDefault(); parry(2); });
    elHeal.addEventListener('click', useRepair);
    elNova.addEventListener('click', useNova);
    document.getElementById('paRetryBtn').addEventListener('click', ()=>{ resetRun(); st.started = true; spawnShard(); });
    document.getElementById('paMuteBtn').addEventListener('click', function(){ muted = !muted; this.textContent = muted ? MUTE_OFF : MUTE_ON; });
    window.addEventListener('keydown', e => {
      if(e.key === '1' || e.code === 'ArrowLeft') { e.preventDefault(); parry(0); }
      else if(e.key === '2' || e.code === 'ArrowUp') { e.preventDefault(); parry(1); }
      else if(e.key === '3' || e.code === 'ArrowRight') { e.preventDefault(); parry(2); }
      else if(e.code === 'KeyQ') { e.preventDefault(); useRepair(); }
      else if(e.code === 'Space') { e.preventDefault(); if(!st.started){ st.started=true; spawnShard(); } else useNova(); }
      else if(e.code === 'KeyR' && st.over) { e.preventDefault(); resetRun(); st.started = true; spawnShard(); }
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
          { '@type': 'ListItem', position: 3, name: 'PRISM AEGIS: TRINITY PARRY', item: canonical }
        ]
      },
      {
        '@type': 'VideoGame',
        name: 'PRISM AEGIS: TRINITY PARRY',
        description: L.desc,
        url: canonical,
        genre: ['Arcade', 'Action', 'Tactical'],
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
      path: '/arcade/prism-aegis',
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
