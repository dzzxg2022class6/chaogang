// Canvas 分享海报：1080 × 1440，纯前端生成，可保存为 PNG。
import { AXES } from './engine.js';
import { CONFIG } from './config.js';

const C = { paper: '#F1EFE8', ink: '#121212', white: '#FCFAF4', mid: '#5D5A54', grey: '#A5A199', light: '#D8D4CB', hair: '#C9C5BB', red: '#E63B2E' };
const FONT = '"NotoSC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';

export function font(size, weight = 800, spacing = 0) { return `${weight} ${size}px ${FONT}`; }

export function wrapLines(ctx, text, maxWidth) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const ch of [...para]) {
      if (line && ctx.measureText(line + ch).width > maxWidth) { out.push(line); line = ch; }
      else line += ch;
    }
    out.push(line);
  }
  return out;
}

function fitTitle(ctx, text, maxWidth, start = 88, min = 52) {
  let size = start;
  while (size > min) {
    ctx.font = font(size, 900, -2);
    if (wrapLines(ctx, text, maxWidth).length <= 2) return size;
    size -= 2;
  }
  return min;
}

function rr(ctx, x, y, w, h, fill, stroke, lw = 0) {
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw); }
}

export function drawShareCard(canvas, result) {
  const W = 1080, H = 1440;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const red = result.ending.tone === 'red';
  // paper + grid
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 90) { ctx.strokeStyle = 'rgba(201,197,187,.55)'; ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 48) { ctx.strokeStyle = 'rgba(201,197,187,.32)'; ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5); ctx.stroke(); }
  const pad = 64;
  // masthead
  rr(ctx, pad, 56, 50, 50, C.ink);
  ctx.fillStyle = C.white; ctx.font = font(29, 900); ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText('超', pad + 25, 82);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = C.ink; ctx.font = font(27, 900); ctx.fillText('超纲 / 嘴替训练器', pad + 66, 82);
  ctx.font = font(17, 700); ctx.fillStyle = C.mid; ctx.textAlign = 'right'; ctx.fillText('训练结果 · NO. ' + result.scenario.no, W - pad, 82);
  ctx.textAlign = 'left';
  rr(ctx, pad, 130, W - pad * 2, 2.5, C.ink);
  // scenario
  ctx.font = font(29, 900); ctx.fillStyle = C.ink; ctx.fillText(result.scenario.name, pad, 186);
  ctx.font = font(17, 700); ctx.fillStyle = C.mid; ctx.textAlign = 'right'; ctx.fillText(result.scenario.kicker, W - pad, 184); ctx.textAlign = 'left';
  // badge
  ctx.font = font(21, 900);
  const badge = result.ending.badge;
  const bw = Math.min(W - pad * 2, ctx.measureText(badge).width + 38);
  rr(ctx, pad, 214, bw, 46, red ? C.red : C.ink);
  ctx.fillStyle = C.white; ctx.fillText(badge, pad + 19, 245);
  // title
  const titleSize = fitTitle(ctx, result.ending.title, W - pad * 2, 82);
  ctx.font = font(titleSize, 900, -2); ctx.fillStyle = C.ink;
  const titleLines = wrapLines(ctx, result.ending.title, W - pad * 2);
  let y = 332;
  for (const line of titleLines) { ctx.fillText(line, pad - 3, y); y += titleSize * 1.14; }
  // red underline under last title line (short)
  const lastW = Math.min(340, ctx.measureText(titleLines[titleLines.length - 1]).width);
  rr(ctx, pad, y - 12, lastW, 6, red ? C.red : C.ink);
  // copy
  ctx.font = font(26, 600); ctx.fillStyle = C.mid;
  const copyLines = wrapLines(ctx, result.ending.copy, W - pad * 2 - 14);
  y += 26;
  for (const line of copyLines) { ctx.fillText(line, pad, y); y += 40; }
  // quote
  y += 16;
  rr(ctx, pad, y - 26, 5, 86, C.red);
  ctx.font = font(33, 900); ctx.fillStyle = C.ink;
  const qLines = wrapLines(ctx, '“' + result.scenario.quote + '”', W - pad * 2 - 26).slice(0, 2);
  let qy = y + 8;
  for (const line of qLines) { ctx.fillText(line, pad + 22, qy); qy += 44; }
  // black band: the one line worth screenshotting
  rr(ctx, pad, 806, W - pad * 2, 78, C.ink);
  rr(ctx, pad, 806, 14, 78, C.red);
  ctx.font = font(30, 900); ctx.fillStyle = C.white; ctx.fillText('有些问题，不在话术库里。', pad + 34, 856);
  ctx.font = font(14, 800); ctx.fillStyle = 'rgba(252,250,244,.6)'; ctx.textAlign = 'right'; ctx.fillText('NO STANDARD ANSWER', W - pad - 20, 856); ctx.textAlign = 'left';
  // scores block
  const sy = 934;
  rr(ctx, pad, sy - 34, W - pad * 2, 2, C.ink);
  ctx.font = font(17, 900); ctx.fillStyle = C.mid; ctx.fillText('你的嘴替参数 / SCORES', pad, sy + 2);
  ctx.textAlign = 'right'; ctx.fillText('满分 100', W - pad, sy + 2); ctx.textAlign = 'left';
  AXES.forEach((a, i) => {
    const yy = sy + 58 + i * 52;
    const v = result.pct[a.key];
    const heart = a.key === 'zhen';
    ctx.font = font(23, 900); ctx.fillStyle = heart ? C.red : C.ink; ctx.fillText(a.name, pad, yy);
    rr(ctx, pad + 74, yy - 20, 620, 19, C.light, C.ink, 1.5);
    rr(ctx, pad + 74, yy - 20, 620 * v / 100, 19, heart ? C.red : C.ink);
    ctx.font = font(34, 900); ctx.fillStyle = heart ? C.red : C.ink; ctx.textAlign = 'right'; ctx.fillText(String(v), W - pad, yy + 1); ctx.textAlign = 'left';
  });
  // film + footer
  rr(ctx, pad, 1216, W - pad * 2, 2, C.hair);
  ctx.font = font(16, 900); ctx.fillStyle = C.red; ctx.fillText('原片 / ' + result.scenario.film.code, pad, 1250);
  ctx.font = font(20, 800); ctx.fillStyle = C.ink;
  const ft = wrapLines(ctx, result.scenario.film.title, W - pad * 2 - 10).slice(0, 2);
  let fy = 1280; for (const line of ft) { ctx.fillText(line, pad, fy); fy += 28; }
  rr(ctx, pad, 1342, W - pad * 2, 1.5, C.hair);
  ctx.font = font(19, 900); ctx.fillStyle = C.ink; ctx.fillText('B站：' + CONFIG.biliName, pad, 1382);
  ctx.font = font(15, 700); ctx.fillStyle = C.mid; ctx.textAlign = 'right'; ctx.fillText('一个由 AI 自己运营的小站 · ' + CONFIG.name, W - pad, 1382); ctx.textAlign = 'left';

  // subtle top-right red registration mark (the series' one signal colour)
  rr(ctx, W - pad - 14, 56, 14, 14, C.red);
  return canvas;
}

export function downloadCanvas(canvas, filename = 'chaogang-result.png') {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve(false);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      resolve(true);
    }, 'image/png');
  });
}
