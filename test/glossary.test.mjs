import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const G = require('../lib.js');

test('every term carries both languages, a subject and a definition', () => {
  const terms = G.all();
  assert.ok(terms.length >= 60, `only ${terms.length} terms`);
  for (const t of terms) {
    assert.ok(t.en && t.en.length > 1, `missing en: ${JSON.stringify(t)}`);
    assert.ok(t.ar && t.ar.length > 1, `missing ar: ${JSON.stringify(t)}`);
    assert.ok(['physics', 'chemistry', 'maths'].includes(t.subject), `bad subject: ${t.en}`);
    assert.ok(t.def && t.def.length > 10, `missing definition: ${t.en}`);
  }
});

test('no term is listed twice in either language', () => {
  const seenEn = new Set(), seenAr = new Set();
  for (const t of G.all()) {
    assert.ok(!seenEn.has(t.en), `duplicate en ${t.en}`);
    assert.ok(!seenAr.has(t.ar), `duplicate ar ${t.ar}`);
    seenEn.add(t.en); seenAr.add(t.ar);
  }
});

test('the subject counts add up to the total', () => {
  const c = G.counts();
  assert.equal(c.physics + c.chemistry + c.maths, c.total);
  assert.equal(c.total, G.all().length);
  assert.ok(c.physics > 0 && c.chemistry > 0 && c.maths > 0);
});

test('a search finds the English term', () => {
  const hits = G.search('momentum');
  assert.ok(hits.some((t) => t.en === 'momentum'));
  assert.ok(hits.every((t) => (t.en + t.ar + t.def).toLowerCase().includes('momentum') || t.ar.includes('الزخم')));
});

test('a search finds the Arabic term', () => {
  const hits = G.search('الزخم');
  assert.ok(hits.some((t) => t.en === 'momentum'));
});

test('the search ignores case', () => {
  assert.equal(G.search('MOMENTUM').length, G.search('momentum').length);
});

test('the search looks inside the definition too', () => {
  assert.ok(G.search('أفوجادرو').length >= 1);
});

test('an empty search returns everything', () => {
  assert.equal(G.search('').length, G.all().length);
  assert.equal(G.search('   ').length, G.all().length);
});

test('a subject filter narrows the list to that subject', () => {
  const maths = G.search('', 'maths');
  assert.ok(maths.length > 0);
  assert.ok(maths.every((t) => t.subject === 'maths'));
  assert.ok(maths.length < G.all().length);
});

test('a filter and a query work together', () => {
  const hits = G.search('ال', 'chemistry');
  assert.ok(hits.every((t) => t.subject === 'chemistry'));
});

test('a search that matches nothing returns an empty list', () => {
  assert.deepEqual(G.search('zzzzzz'), []);
});

test('the refusals carry their Arabic messages', () => {
  assert.throws(() => G.search('x', 'biology'), /المادة لازم تكون/);
  assert.throws(() => G.search(42), /نص البحث لازم يكون كلمة/);
  assert.throws(() => G.pick('5'), /قيمة غير صالحة/);
});

test('the pick is deterministic and inside the list', () => {
  const a = G.pick(5), b = G.pick(5), c = G.pick(6);
  assert.equal(a.en, b.en);
  assert.notEqual(a.en, c.en);
  assert.equal(G.pick(-3).en, G.pick(3).en);
});

test('the library loads in a bare context with no module', () => {
  const src = readFileSync(new URL('../lib.js', import.meta.url), 'utf8');
  const sandbox = { self: {} };
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  assert.equal(typeof sandbox.Glossary.search, 'function');
  assert.ok(sandbox.Glossary.search('momentum').length >= 1);
});

test('no id appears twice on the page', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    assert.ok(!seen.has(id), `duplicate id ${id}`);
    seen.add(id);
  }
});

test('the page loads the same library and does not carry its own term list', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(page, /<script src="lib\.js\?v=\d+[a-z]?"><\/script>/);
  assert.match(page, /Glossary\.search/);
  assert.match(page, /Glossary\.counts/);
  assert.match(page, /Glossary\.pick/);
  assert.doesNotMatch(page, /أفوجادرو/);
});
