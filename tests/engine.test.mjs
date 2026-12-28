import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS } from '../src/data.js';
import { evaluateRun, maxScores, pctOf, validateData, deltaText, shareText } from '../src/engine.js';

test('scenario data is complete and consistent', () => {
  assert.deepEqual(validateData(SCENARIOS), []);
  assert.equal(SCENARIOS.length, 3);
  assert.ok(SCENARIOS.every(s => s.rounds.length >= 5));
  assert.ok(SCENARIOS.every(s => s.rounds[s.rounds.length - 1].red));
});

test('every round allows a maximum score on every axis', () => {
  for (const s of SCENARIOS) {
    const max = maxScores(s);
    for (const k of ['de', 'an', 'zhen']) {
      assert.ok(max[k] > 0, `${s.id} ${k}`);
      const best = s.rounds.map(r => Math.max(...r.options.map(o => o.scores[k])));
      assert.equal(max[k], best.reduce((a, b) => a + b, 0));
    }
  }
});

test('all standard answers produce a 100/100/0 machine (or overdue) ending', () => {
  for (const s of SCENARIOS) {
    const answers = s.rounds.map(r => r.options.findIndex(o => o.kind === '标准答案'));
    const r = evaluateRun(s, answers);
    if (s.id === 'xiaci') {
      assert.equal(r.key, 'overdue');
      assert.equal(r.pct.de < 50, true);
    } else {
      assert.equal(r.key, 'machine', s.id);
      assert.equal(r.pct.de, 100);
      assert.equal(r.pct.an, 100);
      assert.equal(r.pct.zhen, 0);
    }
  }
});

test('choosing the honest final answer always lands on the "honest" ending', () => {
  for (const s of SCENARIOS) {
    const answers = s.rounds.map((r, i) => (i === s.rounds.length - 1 ? r.options.findIndex(o => o.honest) : 0));
    const r = evaluateRun(s, answers);
    assert.equal(r.key, 'honest', s.id);
    assert.equal(r.ending.tone, 'red');
  }
});

test('overdue is reserved for "下次一定" at the final promise', () => {
  const s = SCENARIOS.find(x => x.id === 'xiaci');
  const answers = s.rounds.map((r, i) => (i === s.rounds.length - 1 ? r.options.findIndex(o => o.fail) : 1));
  const r = evaluateRun(s, answers);
  assert.equal(r.key, 'overdue');
  assert.match(r.ending.badge, /1,458/);
});

test('a mixed run can land on half, never on an undefined ending', () => {
  for (const s of SCENARIOS) {
    const n = s.rounds.length;
    for (let mask = 0; mask < 3 ** n; mask++) {
      const answers = []; let x = mask;
      for (let i = 0; i < n; i++) { answers.push(x % 3); x = Math.floor(x / 3); }
      const r = evaluateRun(s, answers);
      assert.ok(r.ending && r.ending.title && r.ending.badge, `${s.id} ${answers}`);
      for (const k of ['de', 'an', 'zhen']) assert.ok(r.pct[k] >= 0 && r.pct[k] <= 100);
    }
  }
});

test('pctOf clamps and guards zero', () => {
  assert.equal(pctOf(5, 10), 50);
  assert.equal(pctOf(-3, 10), 0);
  assert.equal(pctOf(99, 10), 100);
  assert.equal(pctOf(1, 0), 0);
});

test('input validation', () => {
  const s = SCENARIOS[0];
  assert.throws(() => evaluateRun(s, []), RangeError);
  assert.throws(() => evaluateRun(s, new Array(s.rounds.length).fill(9)), RangeError);
  assert.throws(() => evaluateRun(null, []), TypeError);
});

test('delta and share text are readable', () => {
  const opt = { scores: { de: 25, an: 20, zhen: 0 } };
  assert.equal(deltaText(opt), '得体 +25　安全 +20　真心 +0');
  const r = evaluateRun(SCENARIOS[0], [0, 0, 0, 0, 0, 0]);
  const t = shareText(r, 'https://example.test/chaogang/');
  assert.match(t, /过年 · 亲戚局/);
  assert.match(t, /得体 100 \/ 安全 100 \/ 真心 0/);
  assert.match(t, /https:\/\/example\.test\/chaogang\//);
});
