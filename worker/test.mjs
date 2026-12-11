// اختبار محلي بKV وهمي (Map) — بيشغّل نفس منطق الـWorker
import worker from './worker.js';

function fakeKV() {
  const m = new Map();
  return {
    async get(k) { return m.has(k) ? m.get(k) : null; },
    async put(k, v) { m.set(k, v); },
    _map: m,
  };
}

const env = { CODES: fakeKV(), ADMIN_SECRET: 's3cret' };
const call = (path, init = {}) => worker.fetch(new Request('https://x' + path, init), env);

let fails = 0;
const check = (name, cond, extra = '') => {
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : ''));
  if (!cond) fails++;
};

// 1) الكود الأول
let r = await call('/admin', { headers: { authorization: 'Bearer s3cret' } });
let j = await r.json();
check('admin shows a random initial code', /^MZ[A-Z2-9]{6}$/.test(j.current), j.current);
const first = j.current;
r = await call('/admin', { headers: { authorization: 'Bearer s3cret' } });
j = await r.json();
check('seeded code is stable between calls', j.current === first, j.current);

// 2) سر غلط
r = await call('/admin', { headers: { authorization: 'Bearer nope' } });
check('admin rejects wrong secret', r.status === 401);

// 3) كود غلط
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: 'WRONG' }) });
check('wrong code rejected', r.status === 403);

// 4) الكود الصح بيشتغل ويرجّع الجديد
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: first }) });
j = await r.json();
const next = j.next;
check('correct code burns and returns next', r.status === 200 && /^MZ[A-Z2-9]{6}$/.test(next || ''), next);

// 5) نفس الكود تاني → مرفوض
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: first }) });
check('same code cannot be reused', r.status === 409);

// 6) الكود الجديد شغال
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: next }) });
j = await r.json();
check('next code works', r.status === 200, j.next);

// 7) العدّاد والتاريخ
r = await call('/admin', { headers: { authorization: 'Bearer s3cret' } });
j = await r.json();
check('burn counter = 2', j.burns === 2, String(j.burns));
check('history has 2 entries', j.history.length === 2, String(j.history.length));
check('current advanced', j.current !== first, j.current);

// 8) حالة الأحرف والشرطات
const cur = j.current;
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: cur.toLowerCase().replace(/(.{4})/, '$1-') }) });
check('case/dash insensitive', r.status === 200);

console.log(fails === 0 ? '\nALL PASS' : `\n${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
