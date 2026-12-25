/**
 * Zero-dependency ISO/IEC 18004 QR Code SVG generator (Byte mode, ECC Level L, Versions 1-10).
 * Supports payloads up to 271 UTF-8 bytes — plenty for EIP-681, Solana Pay & Stellar URIs.
 * Self-hosted on Cloudflare Workers edge: zero external API calls, zero tracking, CSP-safe.
 */

// Total data codewords & EC codewords per block for ECC Level L (Versions 1..10)
const VERSION_SPECS = [
  null,
  { ver: 1, size: 21, dataBytes: 19, ecPerBlock: 7, blocks: [19], align: [] },
  { ver: 2, size: 25, dataBytes: 34, ecPerBlock: 10, blocks: [34], align: [6, 18] },
  { ver: 3, size: 29, dataBytes: 55, ecPerBlock: 15, blocks: [55], align: [6, 22] },
  { ver: 4, size: 33, dataBytes: 80, ecPerBlock: 20, blocks: [80], align: [6, 26] },
  { ver: 5, size: 37, dataBytes: 108, ecPerBlock: 26, blocks: [108], align: [6, 30] },
  { ver: 6, size: 41, dataBytes: 136, ecPerBlock: 18, blocks: [68, 68], align: [6, 34] },
  { ver: 7, size: 45, dataBytes: 156, ecPerBlock: 20, blocks: [78, 78], align: [6, 22, 38] },
  { ver: 8, size: 49, dataBytes: 194, ecPerBlock: 24, blocks: [97, 97], align: [6, 24, 42] },
  { ver: 9, size: 53, dataBytes: 232, ecPerBlock: 30, blocks: [116, 116], align: [6, 26, 46] },
  { ver: 10, size: 57, dataBytes: 274, ecPerBlock: 18, blocks: [68, 68, 69, 69], align: [6, 28, 50] }
];

// GF(256) exp/log tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const msg = new Uint8Array(data.length + ecLen);
  msg.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(data.length);
}

function encodeDataCodewords(bytes, spec) {
  const countBits = spec.ver <= 9 ? 8 : 16;
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  // Mode 0100 = Byte
  pushBits(0b0100, 4);
  pushBits(bytes.length, countBits);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = spec.dataBytes * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }
  const padBytes = [0xec, 0x11];
  let pi = 0;
  while (codewords.length < spec.dataBytes) {
    codewords.push(padBytes[pi % 2]);
    pi++;
  }
  return new Uint8Array(codewords);
}

function interleaveWithEc(dataCodewords, spec) {
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (const len of spec.blocks) {
    const blk = dataCodewords.slice(offset, offset + len);
    dataBlocks.push(blk);
    ecBlocks.push(rsComputeEc(blk, spec.ecPerBlock));
    offset += len;
  }
  const out = [];
  const maxDataLen = Math.max(...spec.blocks);
  for (let i = 0; i < maxDataLen; i++) {
    for (const b of dataBlocks) if (i < b.length) out.push(b[i]);
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const e of ecBlocks) out.push(e[i]);
  }
  return out;
}

function bchFormatInfo(data5) {
  let d = data5 << 10;
  const g = 0x537;
  for (let i = 4; i >= 0; i--) {
    if (d & (1 << (i + 10))) d ^= g << i;
  }
  return ((data5 << 10) | d) ^ 0x5412;
}

function bchVersionInfo(ver) {
  let d = ver << 12;
  const g = 0x1f25;
  for (let i = 5; i >= 0; i--) {
    if (d & (1 << (i + 12))) d ^= g << i;
  }
  return (ver << 12) | d;
}

function createMatrix(size) {
  return Array.from({ length: size }, () => new Int8Array(size).fill(-1));
}

function setFunc(grid, isFunc, r, c, val) {
  grid[r][c] = val ? 1 : 0;
  isFunc[r][c] = 1;
}

function drawFinder(grid, isFunc, r0, c0, size) {
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = r0 + dr;
      const c = c0 + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const val =
        inOuter &&
        (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      setFunc(grid, isFunc, r, c, val ? 1 : 0);
    }
  }
}

function drawAlignment(grid, isFunc, r0, c0) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const val = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFunc(grid, isFunc, r0 + dr, c0 + dc, val ? 1 : 0);
    }
  }
}

function drawFormatBits(grid, isFunc, size, maskPattern) {
  // ECC Level L = 01
  const bits = bchFormatInfo((0b01 << 3) | maskPattern);
  const bit = (i) => (bits >>> i) & 1;

  for (let i = 0; i <= 5; i++) setFunc(grid, isFunc, 8, i, bit(14 - i));
  setFunc(grid, isFunc, 8, 7, bit(8));
  setFunc(grid, isFunc, 8, 8, bit(7));
  setFunc(grid, isFunc, 7, 8, bit(6));
  for (let i = 0; i <= 5; i++) setFunc(grid, isFunc, 5 - i, 8, bit(5 - i));

  for (let i = 0; i <= 6; i++) setFunc(grid, isFunc, size - 1 - i, 8, bit(14 - i));
  for (let i = 0; i <= 7; i++) setFunc(grid, isFunc, 8, size - 8 + i, bit(7 - i));
}

function drawVersionBits(grid, isFunc, size, ver) {
  if (ver < 7) return;
  const bits = bchVersionInfo(ver);
  for (let i = 0; i < 18; i++) {
    const v = (bits >>> i) & 1;
    const a = size - 11 + (i % 3);
    const b = Math.floor(i / 3);
    setFunc(grid, isFunc, a, b, v);
    setFunc(grid, isFunc, b, a, v);
  }
}

function maskBit(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function calcPenalty(grid, size) {
  let pen = 0;
  // Rule 1: adjacent runs >= 5
  for (let i = 0; i < size; i++) {
    let runH = 1, runV = 1;
    for (let j = 1; j < size; j++) {
      if (grid[i][j] === grid[i][j - 1]) {
        runH++;
        if (runH === 5) pen += 3;
        else if (runH > 5) pen += 1;
      } else runH = 1;
      if (grid[j][i] === grid[j - 1][i]) {
        runV++;
        if (runV === 5) pen += 3;
        else if (runV > 5) pen += 1;
      } else runV = 1;
    }
  }
  // Rule 2: 2x2 blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = grid[r][c];
      if (grid[r][c + 1] === v && grid[r + 1][c] === v && grid[r + 1][c + 1] === v) pen += 3;
    }
  }
  // Rule 4: dark ratio deviation from 50%
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) if (grid[r][c] === 1) dark++;
  }
  const pct = (dark * 100) / (size * size);
  pen += Math.floor(Math.abs(pct - 50) / 5) * 10;
  return pen;
}

export function encodeQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text));
  const spec = VERSION_SPECS.slice(1).find(s => bytes.length <= s.dataBytes - (s.ver <= 9 ? 2 : 3));
  if (!spec) throw new Error(`QR payload too long (${bytes.length} bytes, max 271)`);

  const size = spec.size;
  const baseGrid = createMatrix(size);
  const isFunc = createMatrix(size);

  drawFinder(baseGrid, isFunc, 0, 0, size);
  drawFinder(baseGrid, isFunc, 0, size - 7, size);
  drawFinder(baseGrid, isFunc, size - 7, 0, size);

  for (let i = 8; i < size - 8; i++) {
    const v = i % 2 === 0 ? 1 : 0;
    setFunc(baseGrid, isFunc, 6, i, v);
    setFunc(baseGrid, isFunc, i, 6, v);
  }

  const aligns = spec.align;
  for (let i = 0; i < aligns.length; i++) {
    for (let j = 0; j < aligns.length; j++) {
      const isCorner = (i === 0 && j === 0) || (i === 0 && j === aligns.length - 1) || (i === aligns.length - 1 && j === 0);
      if (!isCorner) drawAlignment(baseGrid, isFunc, aligns[i], aligns[j]);
    }
  }

  // Dark module
  setFunc(baseGrid, isFunc, 4 * spec.ver + 9, 8, 1);

  // Reserve format info & version info
  drawFormatBits(baseGrid, isFunc, size, 0);
  drawVersionBits(baseGrid, isFunc, size, spec.ver);

  const dataCw = encodeDataCodewords(bytes, spec);
  const stream = interleaveWithEc(dataCw, spec);
  const totalBits = stream.length * 8;

  // Place data bits in zig-zag columns
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (isFunc[r][c] !== 1) {
          let b = 0;
          if (bitIdx < totalBits) {
            b = (stream[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          baseGrid[r][c] = b;
        }
      }
    }
    upward = !upward;
  }

  let bestMask = 0;
  let bestScore = Infinity;
  let bestGrid = null;
  for (let m = 0; m < 8; m++) {
    const g = baseGrid.map(row => new Int8Array(row));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFunc[r][c] !== 1 && maskBit(m, r, c)) g[r][c] ^= 1;
      }
    }
    drawFormatBits(g, isFunc, size, m);
    const sc = calcPenalty(g, size);
    if (sc < bestScore) {
      bestScore = sc;
      bestMask = m;
      bestGrid = g;
    }
  }
  return { size, matrix: bestGrid, version: spec.ver, mask: bestMask };
}

export function renderQrSvg(text, { margin = 4, moduleSize = 5, fg = '#0b0f19', bg = '#ffffff', label = 'Scan to pay USDC' } = {}) {
  const { size, matrix } = encodeQrMatrix(text);
  const dim = (size + margin * 2) * moduleSize;
  let path = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c] === 1) {
        path += `M${(c + margin) * moduleSize},${(r + margin) * moduleSize}h${moduleSize}v${moduleSize}h-${moduleSize}z`;
      }
    }
  }
  const safeLabel = String(label).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="${safeLabel}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" rx="12" fill="${bg}"/><path d="${path}" fill="${fg}"/></svg>`;
}
