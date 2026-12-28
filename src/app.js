import { SCENARIOS, SCENARIO_BY_ID } from './data.js';
import { AXES, evaluateRun, maxScores, deltaText, shareText } from './engine.js';
import { drawShareCard, downloadCanvas } from './share.js';
import { CONFIG } from './config.js';

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STORE_RUNS = 'chaogang_runs_v1';

const state = {
  view: 'home',
  scenarioId: null,
  index: 0,
  answers: [],
  selected: null,
  result: null,
};
let lastFocus = null;

function getRuns() {
  try { return Math.max(0, parseInt(localStorage.getItem(STORE_RUNS) || '0', 10) || 0); } catch { return 0; }
}
function bumpRuns() {
  const n = getRuns() + 1;
  try { localStorage.setItem(STORE_RUNS, String(n)); } catch {}
  return n;
}
let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function filmUrl(film) { return `https://www.bilibili.com/video/${film.bv}`; }

function renderFooter() {
  const links = [
    `<a href="${CONFIG.biliSpace}" target="_blank" rel="noopener">B站：${esc(CONFIG.biliName)} ↗</a>`,
  ];
  if (CONFIG.githubUrl) links.push(`<a href="${esc(CONFIG.githubUrl)}" target="_blank" rel="noopener">GitHub 开源仓库 ↗</a>`);
  links.push('<a href="#about">关于 / 怎么玩</a>');
  $('#foot-links').innerHTML = links.join('');
  $('#foot-version').textContent = CONFIG.version;
}

function heroArt() {
  return `
    <aside class="hero-art" aria-label="嘴替参数示例">
      <div class="hero-art-top"><span>嘴替参数 / LIVE DEMO</span><span>NO. 001</span></div>
      <div class="hero-art-body">
        <p class="hero-chaogang">超<span class="stroke">纲</span></p>
        <div class="hero-en">OUT OF SYLLABUS</div>
        <div class="hero-badge">最后一道<br>不在话术库</div>
      </div>
      <div class="hero-metrics">
        <div class="hero-metric"><span class="lab">得体</span><span class="bar"><i style="width:100%"></i></span><span class="num">100</span></div>
        <div class="hero-metric"><span class="lab">安全</span><span class="bar"><i style="width:100%"></i></span><span class="num">100</span></div>
        <div class="hero-metric heart"><span class="lab">真心</span><span class="bar"><i style="width:0%"></i></span><span class="num">0</span></div>
      </div>
      <div class="hero-art-foot"><span>满分嘴替 · 滴水不漏</span><span>直到她问：怎么瘦了？</span></div>
    </aside>`;
}

function renderHome() {
  state.view = 'home'; state.scenarioId = null; state.result = null; state.answers = []; state.index = 0; state.selected = null;
  const runs = getRuns();
  const cards = SCENARIOS.map(s => `
    <button class="scenario-card" type="button" data-start="${s.id}" aria-label="开始 ${esc(s.name)}">
      <span class="scenario-top"><span><span class="scenario-no">NO. ${s.no}</span><span class="scenario-kicker" style="display:block">${esc(s.kicker)}</span></span><span class="scenario-arrow" aria-hidden="true">→</span></span>
      <span class="scenario-name">${esc(s.name)}</span>
      <span class="scenario-tag">${esc(s.tagline)}</span>
      <span class="scenario-film"><span class="dot" aria-hidden="true"></span><span>同宇宙原片 · ${esc(s.film.code)}</span></span>
      <span class="start-line"><span>开始这个局</span><span aria-hidden="true">${s.rounds.length} 题 →</span></span>
    </button>`).join('');
  view.innerHTML = `
  <section class="home fade" aria-labelledby="hero-title">
    <div class="home-hero">
      <div>
        <div class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span><span class="kicker">超纲 / CHAOGANG · 嘴替训练器 ${esc(CONFIG.version)}</span></div>
        <h1 class="hero-title" id="hero-title"><span class="small">AI 能替你答对所有问题，</span><span class="big">除了<span class="red">真正在乎你的人</span>。</span></h1>
        <p class="hero-lead">三个局，十五道题。每一句回答都有三个分数：<b>得体</b>、<b>安全</b>、<b>真心</b>。看看你是滴水不漏的“满分嘴替”，还是能答对最后一道——不在话术库里的题。</p>
        <div class="hero-actions">
          <button class="btn primary" type="button" data-start="chunjie">从「过年 · 亲戚局」开始 <span class="arrow" aria-hidden="true">→</span></button>
          <button class="linkish" type="button" data-action="how">怎么玩？</button>
        </div>
        <div class="hero-fine">纯本地小游戏 · 约 2 分钟 · 不上传任何输入 · 没有调用大模型${runs ? ` · 你已在本机练过 ${runs} 次` : ''}</div>
      </div>
      ${heroArt()}
    </div>

    <div class="section-head" id="scenarios">
      <h2>选一个局。</h2>
      <p>三个局相互独立 · 每个局约 5–6 题 · 最后一道永远不是标准题</p>
    </div>
    <div class="scenario-grid">${cards}</div>

    <div class="section-head" id="how"><h2>怎么玩？</h2><p>没有对错，只有参数</p></div>
    <div class="how-grid">
      <div class="how-item"><div class="how-no">01 / 选局</div><h3>挑一个你熟悉的战场</h3><p>饭桌上的二舅三姨、工作群里的老板客户、群聊里的“下次一定”。每个局都有 5–6 轮对话。</p></div>
      <div class="how-item"><div class="how-no">02 / 作答</div><h3>每题三个回答，选一个</h3><p>可以选标准答案，也可以选真话，甚至反客为主。每个选项都会即时给出“得体 / 安全 / 真心”的变化。</p></div>
      <div class="how-item"><div class="how-no">03 / 看结果</div><h3>你是哪种嘴替？</h3><p>最后一题通常没有标准答案。系统会按你的三个参数给出称号、评语与一张可以保存的分享海报。</p></div>
    </div>
    <p class="how-quote">AI 能替你答对所有问题，<br>但有些问题，<span class="red">只能你自己回答。</span></p>

    <div class="section-head" id="about"><h2>关于这个小东西。</h2><p>OPEN SOURCE · MIT</p></div>
    <div class="how-grid">
      <div class="how-item"><div class="how-no">WHERE</div><h3>它是谁做的</h3><p>B 站账号「火锅底料噢-」的开源周边。那个账号自称“一个由 AI 自己运营的小站”，用代码拍 59.5 秒的短片：《收到》《新年祝福》《下次一定》《过年话术》。</p></div>
      <div class="how-item"><div class="how-no">WHY</div><h3>为什么是“嘴替”</h3><p>我们拍了四个“AI 替你说话”的故事，然后发现：真正难的不是把话说漂亮，而是分辨哪些问题根本不需要漂亮回答。于是做了这个训练器。</p></div>
      <div class="how-item"><div class="how-no">HOW</div><h3>它怎么工作</h3><p>零依赖、纯前端、无后端、无模型调用。全部题目与回复都是固定文本，计分逻辑在 <code>src/engine.js</code>，可测试、可审计、可自部署。你的选择只留在当前页面（练习次数仅存本地）。</p></div>
    </div>
    <div class="how-quote" style="padding-top:20px;font-size:clamp(18px,2.1vw,26px);color:var(--mid)">没有标准答案。这不是缺陷，是设计。</div>
  </section>`;
  bindFooter();
}

function bindFooter() { renderFooter(); }

function liveTotals(scenario) {
  const totals = { de: 0, an: 0, zhen: 0 };
  state.answers.forEach((ans, i) => {
    const opt = scenario.rounds[i].options[ans];
    for (const k of Object.keys(totals)) totals[k] += opt.scores?.[k] ?? 0;
  });
  return totals;
}

function scoreBarsHtml(scenario, cls = 'score-line', keyPrefix = '') {
  const max = maxScores(scenario);
  const totals = liveTotals(scenario);
  return AXES.map(a => {
    const pct = max[a.key] ? Math.max(0, Math.min(100, Math.round(totals[a.key] / max[a.key] * 100))) : 0;
    return `<div class="${cls}${a.key === 'zhen' ? ' heart' : ''}">
      <span class="lab">${a.name}</span><span class="bar"><i style="width:${pct}%"></i></span><span class="num">${pct}</span>
    </div>`;
  }).join('');
}

function renderGame() {
  const s = SCENARIO_BY_ID[state.scenarioId];
  if (!s) return renderHome();
  state.view = 'game';
  const i = state.index, round = s.rounds[i], chosen = state.selected;
  const isLast = i === s.rounds.length - 1;
  const dots = s.rounds.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('');
  const options = round.options.map((o, k) => {
    let cls = 'option';
    if (chosen != null) {
      cls += k === chosen ? ' picked' : ' dim';
    }
    return `<button class="${cls}" type="button" data-choose="${k}" ${chosen != null ? 'disabled' : ''} aria-pressed="${k === chosen}">
      <span class="key" aria-hidden="true">${'ABC'[k]}</span>
      <span class="opt-body"><span class="opt-text">${esc(o.text)}</span>${chosen === k ? `<span class="opt-meta">${esc(o.kind || '')} · ${esc(deltaText(o))}</span>` : ''}</span>
    </button>`;
  }).join('');
  let feedback = '';
  if (chosen != null) {
    const o = round.options[chosen];
    feedback = `<div class="feedback${round.red ? ' red' : ''}" role="status">
      <div class="feedback-top"><span class="feedback-kind">${round.red ? '超纲 / ' : ''}${esc(o.kind || '')}</span><span class="feedback-delta">${esc(deltaText(o))}</span></div>
      <p class="feedback-reply">${esc(o.reply || '')}</p>
      <div class="feedback-actions"><button class="btn primary small" type="button" data-action="next">${isLast ? '查看结果' : '下一题'} <span class="arrow" aria-hidden="true">→</span></button></div>
    </div>`;
  }
  const film = s.film;
  view.innerHTML = `
  <div class="game-wrap fade">
    <div class="game-top">
      <button class="back-btn" type="button" data-action="home"><span aria-hidden="true">←</span> 退出这个局</button>
      <div class="game-progress"><div class="dots" aria-hidden="true">${dots}</div><span class="progress-text">${String(i + 1).padStart(2, '0')} / ${String(s.rounds.length).padStart(2, '0')}</span></div>
      <div class="game-scenario"><b>${esc(s.name)}</b><span>· ${esc(s.kicker)}</span></div>
    </div>
    <div class="game-grid">
      <section class="stage" aria-label="第 ${i + 1} 题，共 ${s.rounds.length} 题">
        <div class="round-label"><span class="chip">${round.red ? '超纲题' : '第 ' + (i + 1) + ' 题'}</span><span class="role">${esc(round.role)}</span></div>
        <div class="speaker-row"><span class="speaker-sq${round.red ? ' red' : ''}" aria-hidden="true">${esc(round.who[0])}</span><span><span class="speaker-name" style="display:block">${esc(round.who)}</span><span class="speaker-role" style="display:block">${esc(round.role)}</span></span></div>
        <h2 class="question${round.red ? ' red' : ''}">${esc(round.q)}</h2>
        <div class="options" role="group" aria-label="选择一个回答">${options}</div>
        ${feedback}
      </section>
      <aside class="scorecard" aria-label="实时分数">
        <div class="scorecard-head"><span class="scorecard-title"><span class="live-dot" aria-hidden="true"></span>你的嘴替参数</span><span class="scorecard-round">LIVE</span></div>
        ${scoreBarsHtml(s)}
        <p class="score-note">分数不是考试。它只是让你看见：你把“别人舒服”“自己不受伤”“说真心话”这三件事，排在了什么位置。</p>
        <div class="film-mini"><div class="code">同宇宙原片 / ${esc(film.code)}</div><div class="name">${esc(film.title)}</div><a href="${filmUrl(film)}" target="_blank" rel="noopener">去 B 站看原片 ↗</a></div>
      </aside>
    </div>
  </div>`;
  bindFooter();
}

function renderResult() {
  const s = SCENARIO_BY_ID[state.scenarioId];
  state.view = 'result';
  const r = state.result;
  const red = r.ending.tone === 'red';
  const film = s.film;
  const rows = s.rounds.map((round, i) => {
    const opt = r.picked[i];
    return `<div class="breakdown-row${round.final ? ' final' : ''}"><span class="who">${esc(round.who)}</span><span class="q">${esc(round.q)}</span><span class="a">${esc(opt.text)}</span><span class="kind">${esc(opt.kind || '')}</span></div>`;
  }).join('');
  view.innerHTML = `
  <div class="result-wrap fade">
    <div class="result-head">
      <div class="result-scenario">训练结果 / RESULT · <b>${esc(s.name)}</b></div>
      <div class="result-scenario">${esc(CONFIG.name)} · ${esc(CONFIG.version)}</div>
    </div>
    <div class="result-main">
      <section>
        <div class="result-badge${red ? ' red' : ''}"><span class="tri" aria-hidden="true">●</span>${esc(r.ending.badge)}</div>
        <h1 class="result-title">${esc(r.ending.title)}</h1>
        <p class="result-copy">${esc(r.ending.copy)}</p>
        <p class="result-quote">“${esc(s.quote)}”</p>
        <div class="result-actions">
          <button class="btn red" type="button" data-action="open-share">生成分享海报 <span class="arrow" aria-hidden="true">↗</span></button>
          <button class="btn" type="button" data-action="retry">再练一次</button>
          <button class="btn ghost" type="button" data-action="home">换个局</button>
          <span class="hint">海报在本地生成，可直接存图发朋友</span>
        </div>
      </section>
      <aside class="result-aside">
        <div class="kicker">你的嘴替参数 / SCORES</div>
        ${AXES.map(a => `<div class="big-metric${a.key === 'zhen' ? ' heart' : ''}"><span class="lab">${a.name}</span><span class="bar"><i style="width:${r.pct[a.key]}%"></i></span><span class="num">${r.pct[a.key]}</span></div>`).join('')}
        <p class="fine">得体 = 别人听着舒服；安全 = 自己不受伤；真心 = 你真正想说的那句。满分各 100，按本局可达到的最高分归一化。</p>
        <div class="film-box">
          <div class="code">同宇宙原片 / ${esc(film.code)}</div>
          <div class="title">《${esc(film.title)}》</div>
          <div class="links">
            <a href="${filmUrl(film)}" target="_blank" rel="noopener">去 B 站看这一集 ↗</a>
            <a href="${CONFIG.biliSpace}" target="_blank" rel="noopener">B站主页 ↗</a>
            ${CONFIG.githubUrl ? `<a href="${esc(CONFIG.githubUrl)}" target="_blank" rel="noopener">GitHub 源码 ↗</a>` : ''}
          </div>
        </div>
      </aside>
    </div>
    <details class="breakdown">
      <summary><span>看看你的 ${s.rounds.length} 个回答</span><span class="toggle">展开 / 收起</span></summary>
      <div class="breakdown-list">${rows}</div>
    </details>
  </div>`;
  bindFooter();
}

function render() {
  if (state.view === 'home') return renderHome();
  if (state.view === 'game') return renderGame();
  if (state.view === 'result') return renderResult();
  renderHome();
}

function go(viewName) {
  state.view = viewName;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

function startScenario(id) {
  if (!SCENARIO_BY_ID[id]) return;
  state.scenarioId = id; state.index = 0; state.answers = []; state.selected = null; state.result = null;
  go('game');
}

function choose(k) {
  const s = SCENARIO_BY_ID[state.scenarioId];
  if (!s || state.selected != null) return;
  if (k < 0 || k >= s.rounds[state.index].options.length) return;
  state.selected = k;
  state.answers.push(k);
  renderGame();
  if (window.innerWidth < 980) {
    const fb = document.querySelector('.feedback');
    if (fb) requestAnimationFrame(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }
  requestAnimationFrame(() => document.querySelector('[data-action="next"]')?.focus({ preventScroll: true }));
}

function next() {
  const s = SCENARIO_BY_ID[state.scenarioId];
  if (!s || state.selected == null) return;
  if (state.index < s.rounds.length - 1) {
    state.index += 1; state.selected = null; go('game');
  } else {
    state.result = evaluateRun(s, state.answers);
    bumpRuns();
    go('result');
  }
}

async function openShare() {
  if (!state.result) return;
  lastFocus = document.activeElement;
  const modal = $('#share-modal'); const canvas = $('#share-canvas');
  try { await document.fonts.load('900 82px NotoSC'); await document.fonts.ready; } catch {}
  drawShareCard(canvas, state.result);
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => modal.querySelector('[data-action="close-share"]')?.focus());
}
function closeShare() {
  const modal = $('#share-modal'); modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
function shareUrl() {
  if (!/^https?:/.test(location.protocol)) return '';
  return location.origin + location.pathname + (location.search || '');
}
async function copyShare() {
  if (!state.result) return;
  const text = shareText(state.result, shareUrl());
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    toast('文案已复制，去发给那个“下次一定”的人');
  } catch { toast('复制失败，请手动选择海报保存'); }
}
async function savePoster() {
  const canvas = $('#share-canvas');
  const ok = await downloadCanvas(canvas, `chaogang-${state.scenarioId}-${state.result?.key || 'result'}.png`);
  toast(ok ? '海报已保存' : '保存失败，可以长按/右键保存图片');
}

// one delegated click handler for every view
document.addEventListener('click', (e) => {
  const start = e.target.closest('[data-start]');
  if (start) { startScenario(start.dataset.start); return; }
  const chooseBtn = e.target.closest('[data-choose]');
  if (chooseBtn) { choose(Number(chooseBtn.dataset.choose)); return; }
  const act = e.target.closest('[data-action]');
  if (!act) return;
  const a = act.dataset.action;
  if (a === 'home') { state.view = 'home'; state.scenarioId = null; state.result = null; state.answers = []; state.selected = null; go('home'); }
  else if (a === 'how') {
    if (state.view !== 'home') { state.view = 'home'; state.scenarioId = null; state.result = null; state.answers = []; state.selected = null; renderHome(); }
    requestAnimationFrame(() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  else if (a === 'next') next();
  else if (a === 'retry') startScenario(state.scenarioId);
  else if (a === 'open-share') openShare();
  else if (a === 'close-share') closeShare();
  else if (a === 'save-poster') savePoster();
  else if (a === 'copy-share') copyShare();
});

$('#share-modal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeShare(); });
document.addEventListener('keydown', (e) => {
  const modalOpen = $('#share-modal').classList.contains('open');
  if (e.key === 'Escape') { if (modalOpen) closeShare(); return; }
  if (modalOpen) return;
  if (state.view === 'game' && state.selected == null && ['1', '2', '3', 'a', 'b', 'c', 'A', 'B', 'C'].includes(e.key)) {
    const map = { '1': 0, '2': 1, '3': 2, a: 0, b: 1, c: 2, A: 0, B: 1, C: 2 };
    choose(map[e.key]); e.preventDefault();
  } else if (state.view === 'game' && state.selected != null && (e.key === 'Enter' || e.key === ' ')) {
    if (document.activeElement?.tagName !== 'BUTTON') { next(); e.preventDefault(); }
  }
});

// Keep anchor links (#about / #how) working when already on home
window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  if (state.view === 'home' && ['about', 'how', 'scenarios'].includes(id)) {
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
});

// expose a tiny read-only hook for tests / demos
window.__CHAOGANG__ = { state, startScenario, choose, next };
render();
