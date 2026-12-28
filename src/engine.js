// 超纲 · 嘴替训练器 — pure scoring / result logic. No DOM, no network.
// Imported by both the browser app and Node's built-in test runner.

export const AXES = [
  { key: 'de', name: '得体', hint: '别人听着舒服吗' },
  { key: 'an', name: '安全', hint: '自己会不会受伤' },
  { key: 'zhen', name: '真心', hint: '你真正想说的那句' },
];

export function maxScores(scenario) {
  const max = { de: 0, an: 0, zhen: 0 };
  for (const round of scenario.rounds) {
    for (const k of Object.keys(max)) {
      max[k] += Math.max(...round.options.map(o => o.scores?.[k] ?? 0));
    }
  }
  return max;
}

export function pctOf(value, max) {
  if (!max) return 0;
  return Math.max(0, Math.min(100, Math.round((value / max) * 100)));
}

export function pickArchetype(scenario, totals, pct, finalOption) {
  if (finalOption?.fail) return 'overdue';
  if (finalOption?.honest) return 'honest';
  if (pct.de >= 80 && pct.zhen < 25 && scenario.endings.machine) return 'machine';
  if (pct.zhen >= 55) return 'half';
  if (pct.de >= 80 && scenario.endings.machine) return 'machine';
  if (pct.zhen >= 35) return 'half';
  return 'steady';
}

/**
 * @param {object} scenario
 * @param {number[]} answers option index for each round, in order
 */
export function evaluateRun(scenario, answers) {
  if (!scenario || !Array.isArray(answers)) throw new TypeError('scenario and answers are required');
  if (answers.length !== scenario.rounds.length) {
    throw new RangeError(`expected ${scenario.rounds.length} answers, got ${answers.length}`);
  }
  const max = maxScores(scenario);
  const totals = { de: 0, an: 0, zhen: 0 };
  const picked = [];
  scenario.rounds.forEach((round, i) => {
    const idx = answers[i];
    const option = round.options[idx];
    if (!option) throw new RangeError(`answer ${i} is out of range`);
    picked.push(option);
    for (const k of Object.keys(totals)) totals[k] += option.scores?.[k] ?? 0;
  });
  const pct = Object.fromEntries(AXES.map(a => [a.key, pctOf(totals[a.key], max[a.key])]));
  const key = pickArchetype(scenario, totals, pct, picked[picked.length - 1]);
  // A scenario may name its "honest final" ending differently (e.g. 下次一定局 uses "kept").
  const ending = scenario.endings[key] ?? (key === 'honest' ? scenario.endings.kept : null) ?? scenario.endings.steady;
  return { scenario, answers: [...answers], picked, totals, max, pct, key, ending };
}

export function deltaText(option) {
  return AXES.map(a => {
    const v = option.scores?.[a.key] ?? 0;
    return `${a.name} ${v >= 0 ? '+' : ''}${v}`;
  }).join('　');
}

export function shareText(result, url = '') {
  const p = result.pct;
  const lines = [
    `我在《超纲 · 嘴替训练器》的「${result.scenario.name}」拿了：`,
    `得体 ${p.de} / 安全 ${p.an} / 真心 ${p.zhen}`,
    `称号：${result.ending.badge}`,
    '你能答对最后一道吗？',
  ];
  if (url) lines.push(url);
  return lines.join('\n');
}

export function validateData(scenarios) {
  const errors = [];
  const ids = new Set();
  for (const s of scenarios) {
    if (!s.id || ids.has(s.id)) errors.push(`duplicate or empty scenario id: ${s.id}`);
    ids.add(s.id);
    if (!s.rounds?.length) errors.push(`${s.id}: no rounds`);
    if (!s.endings?.steady) errors.push(`${s.id}: missing steady ending`);
    for (const [i, r] of (s.rounds ?? []).entries()) {
      if (!r.q || !r.who) errors.push(`${s.id}#${i}: missing who/q`);
      if (r.options?.length !== 3) errors.push(`${s.id}#${i}: expected 3 options`);
      for (const k of Object.keys(maxScores({ rounds: [r] }))) {
        const vals = r.options.map(o => o.scores?.[k]);
        if (vals.some(v => typeof v !== 'number' || v < 0)) errors.push(`${s.id}#${i}: bad ${k} score`);
      }
    }
    const final = s.rounds[s.rounds.length - 1];
    if (!final.final || !final.red) errors.push(`${s.id}: last round must be final + red`);
    if (!final.options.some(o => o.honest)) errors.push(`${s.id}: final round needs an honest option`);
  }
  return errors;
}
