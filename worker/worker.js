/* ============================================================
   MOZA code server — Cloudflare Worker
   - كل خطة ليها كودها لوحدها، والكود بيتحرق أول ما حد يستخدمه (عالميًا).
   - الخطة المجانية (free) شغالة على نفس مفاتيحها القديمة، فصفحة moza-free
     مش محتاجة أي تغيير: POST /burn بالكود لوحده = خطة free.
   - بيصدر الكود اللي بعده فورًا، وبيحتفظ بتاريخ آخر 50 استخدام لكل خطة.

   POST /burn   {plan?, code}  → 200 {next} / 409 already_used / 403 wrong
   GET  /admin?plan=<id>       → {plan, current, burns, history}  (Bearer secret)
   GET  /admin                 → {plans:{<id>:{current, burns}}}
   GET  /health                → {ok:true}
   ============================================================ */

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PLAN_RE = /^[a-z0-9_-]{1,40}$/;

function newCode(prefix = 'MZ') {
  const b = new Uint8Array(6);
  crypto.getRandomValues(b);
  let s = '';
  for (let i = 0; i < 6; i++) s += ALPHA[b[i] % ALPHA.length];
  return prefix + s;
}

function norm(v) {
  return String(v || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

function normPlan(v) {
  const p = String(v || '').trim().toLowerCase();
  return p || 'free';
}

/* خطة free بتفضل على المفاتيح القديمة بالظبط، عشان السلسلة اللي شغالة ما تتلخبطش */
function k(plan, name) {
  return plan === 'free' ? name : name + ':' + plan;
}
function usedKey(plan, code) {
  return plan === 'free' ? 'used:' + code : 'used:' + plan + ':' + code;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...CORS },
  });
}

async function currentCode(env, plan) {
  const key = k(plan, 'current');
  let c = await env.CODES.get(key);
  if (!c) {
    /* لو الـKV اتفضى: بنولّد كود عشوائي، مش كود معروف يتوقع حد */
    c = newCode();
    await env.CODES.put(key, c);
  }
  return c;
}

async function readHistory(env, plan) {
  try {
    return JSON.parse((await env.CODES.get(k(plan, 'history'))) || '[]');
  } catch (e) {
    return [];
  }
}

async function readBurns(env, plan) {
  return Number((await env.CODES.get(k(plan, 'burns'))) || '0');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    if (url.pathname === '/health') return json({ ok: true });

    if (url.pathname === '/burn' && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch (e) {}

      const plan = normPlan(body.plan);
      if (!PLAN_RE.test(plan)) return json({ ok: false, error: 'bad_plan' }, 400);

      const code = norm(body.code);
      if (!code) return json({ ok: false, error: 'empty' }, 400);

      const used = await env.CODES.get(usedKey(plan, code));
      if (used) return json({ ok: false, error: 'already_used', plan, usedAt: used }, 409);

      const cur = await currentCode(env, plan);
      if (code !== norm(cur)) return json({ ok: false, error: 'wrong', plan }, 403);

      const next = newCode();
      const at = new Date().toISOString();
      // burn first, then advance: لو حصل تعارض، الكود القديم يبقى محروق ومش هيتقبل تاني
      await env.CODES.put(usedKey(plan, code), at);
      await env.CODES.put(k(plan, 'current'), next);

      const hist = await readHistory(env, plan);
      hist.unshift({ code, next, at, country: request.headers.get('cf-ipcountry') || '' });
      await env.CODES.put(k(plan, 'history'), JSON.stringify(hist.slice(0, 50)));

      const burns = (await readBurns(env, plan)) + 1;
      await env.CODES.put(k(plan, 'burns'), String(burns));

      return json({ ok: true, plan, next, burned: code, at, burns });
    }

    if (url.pathname === '/admin') {
      const auth = request.headers.get('authorization') || '';
      const secret = env.ADMIN_SECRET || '';
      if (!secret || auth !== 'Bearer ' + secret) return json({ ok: false, error: 'unauthorized' }, 401);

      const wanted = (url.searchParams.get('plan') || '').trim().toLowerCase();
      if (wanted) {
        if (!PLAN_RE.test(wanted)) return json({ ok: false, error: 'bad_plan' }, 400);
        return json({
          ok: true,
          plan: wanted,
          current: await currentCode(env, wanted),
          burns: await readBurns(env, wanted),
          history: await readHistory(env, wanted),
        });
      }

      /* من غير plan: كل الخطط اللي ليها كود حالي */
      const listed = await env.CODES.list({ prefix: 'current', limit: 1000 });
      const plans = {};
      for (const key of listed.keys) {
        const plan = key.name === 'current' ? 'free' : key.name.slice('current:'.length);
        plans[plan] = {
          current: await env.CODES.get(key.name),
          burns: await readBurns(env, plan),
        };
      }
      return json({ ok: true, count: Object.keys(plans).length, plans });
    }

    return json({ ok: false, error: 'not_found' }, 404);
  },
};
