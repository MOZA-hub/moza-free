// اختبار محلي بKV وهمي (Map) — بيشغّل نفس منطق الـWorker
import worker from './worker.js';

function fakeKV() {
  const m = new Map();
  return {
    async get(k) { return m.has(k) ? m.get(k) : null; },
    async put(k, v) { m.set(k, v); },
    async list({ prefix = '' } = {}) {
      return { keys: [...m.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name })) };
    },
    _map: m,
  };
}

const env = { CODES: fakeKV(), ADMIN_SECRET: 's3cret' };
const call = (path, init = {}) => worker.fetch(new Request('https://x' + path, init), env);
const admin = (path = '/admin') => call(path, { headers: { authorization: 'Bearer s3cret' } });

let fails = 0;
const check = (name, cond, extra = '') => {
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : ''));
  if (!cond) fails++;
};

/* ---------- الخطة المجانية: نفس السلوك القديم بالظبط ---------- */
let r = await admin();
let j = await r.json();
check('admin without plan lists plans', j.ok && j.count === 0, String(j.count));

r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: 'NOPE' }) });
check('free plan: wrong code rejected', r.status === 403);

r = await admin('/admin?plan=free');
j = await r.json();
const freeFirst = j.current;
check('free plan seeds a random code', /^MZ[A-Z2-9]{6}$/.test(freeFirst), freeFirst);

r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: freeFirst }) });
j = await r.json();
const freeNext = j.next;
check('free plan burns with code only (no plan field)', r.status === 200 && j.plan === 'free', j.plan);

r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: freeFirst }) });
check('free plan: same code refused', r.status === 409);

/* ---------- خطة مدفوعة ---------- */
r = await admin('/admin?plan=azhSec1');
j = await r.json();
const paidFirst = j.current;
check('paid plan seeds its own random code', /^MZ[A-Z2-9]{6}$/.test(paidFirst), paidFirst);
check('paid plan code differs from free', paidFirst !== freeFirst);

r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: paidFirst }) });
j = await r.json();
const paidNext = j.next;
check('paid plan opens with its code', r.status === 200 && j.plan === 'azhsec1', paidNext);
check('paid plan returns a new code', /^MZ[A-Z2-9]{6}$/.test(paidNext) && paidNext !== paidFirst);

r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: paidFirst }) });
check('paid plan: burned code refused', r.status === 409);

r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: paidNext }) });
check('paid plan: new code works', r.status === 200);

/* ---------- العزل بين الخطط ---------- */
r = await admin('/admin?plan=sec3sci');
j = await r.json();
const otherCode = j.current;
r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: otherCode }) });
check('another plan\'s code does not open azhSec1', r.status === 403);
r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'prep6', code: otherCode }) });
check('code is refused on a third plan too', r.status === 403);

r = await admin('/admin?plan=sec3sci');
j = await r.json();
check('untouched plan keeps its code', j.current === otherCode, j.current);
check('untouched plan has no burns', j.burns === 0, String(j.burns));

/* ---------- عدّاد وتاريخ لكل خطة ---------- */
r = await admin('/admin?plan=azhSec1');
j = await r.json();
check('paid plan burn counter = 2', j.burns === 2, String(j.burns));
check('paid plan history has 2 entries', j.history.length === 2, String(j.history.length));
r = await admin('/admin?plan=free');
j = await r.json();
check('free plan counter is separate', j.burns === 1, String(j.burns));

r = await admin();
j = await r.json();
check('admin lists every plan with a code', j.count >= 3 && !!j.plans.free && !!j.plans.azhsec1 && !!j.plans.sec3sci, String(j.count));

/* ---------- الحماية ---------- */
r = await call('/admin', { headers: { authorization: 'Bearer nope' } });
check('admin rejects wrong secret', r.status === 401);
r = await admin('/admin?plan=..%2Fetc');
check('admin rejects a bad plan id', r.status === 400);
r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'a b!', code: 'X' }) });
check('burn rejects a bad plan id', r.status === 400);
r = await call('/burn', { method: 'POST', body: JSON.stringify({ code: '' }) });
check('burn rejects an empty code', r.status === 400);
r = await call('/burn', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: (await (await admin('/admin?plan=azhSec1')).json()).current.toLowerCase().replace(/(.{4})/, '$1-') }) });
check('case/dash insensitive', r.status === 200);

/* ---------- المحتوى: مش بيتسلم غير بكود صح ---------- */
r = await call('/content', { method: 'PUT', body: JSON.stringify({ plan: 'azhSec1', content: { name: 'x' } }) });
check('content upload needs the secret', r.status === 401);

r = await call('/content', { method: 'PUT', headers: { authorization: 'Bearer s3cret', 'content-type': 'application/json' }, body: JSON.stringify({ plan: 'azhSec1', content: { name: 'خطة أولى ثانوي أزهري', days: [{ d: 1 }] } }) });
j = await r.json();
check('content upload works with the secret', r.status === 200 && j.ok, String(j.bytes));

r = await admin('/admin?plan=azhSec1');
j = await r.json();
check('admin reports the plan has content', j.hasContent === true, String(j.contentBytes));

const liveCode = j.current;
r = await call('/unlock', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: 'WRONG' }) });
check('unlock refuses a wrong code', r.status === 403);

r = await call('/unlock', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: liveCode }) });
j = await r.json();
check('unlock returns the content with a good code', r.status === 200 && j.ok && j.content && j.content.name === 'خطة أولى ثانوي أزهري' && !!j.next);

r = await call('/unlock', { method: 'POST', body: JSON.stringify({ plan: 'azhSec1', code: liveCode }) });
check('unlock refuses a burned code', r.status === 409);

r = await admin('/admin?plan=prep3');
j = await r.json();
r = await call('/unlock', { method: 'POST', body: JSON.stringify({ plan: 'prep3', code: j.current }) });
check('plan with no content answers no_content (and still burns)', r.status === 404);

console.log(fails === 0 ? '\nALL PASS' : `\n${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
