/* ============================================================
   MOZA free-plan code server — Cloudflare Worker
   - كود واحد شغال في أي وقت، بيتحرق أول ما حد يستخدمه (على مستوى العالم).
   - بيصدر الكود اللي بعده فورًا، وبيحتفظ بتاريخ آخر 50 استخدام.
   - GET /admin بيرجّع الكود الحالي وعدّاد الاستخدام — محمي بـBearer secret.
   ============================================================ */

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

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

async function currentCode(env) {
  let c = await env.CODES.get('current');
  if (!c) {
    /* لو الـKV اتفضى: بنولّد كود عشوائي، مش كود معروف يتوقع حد */
    c = newCode();
    await env.CODES.put('current', c);
  }
  return c;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    if (url.pathname === '/health') return json({ ok: true });

    if (url.pathname === '/burn' && request.method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch (e) {}
      const code = norm(body.code);
      if (!code) return json({ ok: false, error: 'empty' }, 400);

      const used = await env.CODES.get('used:' + code);
      if (used) return json({ ok: false, error: 'already_used', usedAt: used }, 409);

      const cur = await currentCode(env);
      if (code !== norm(cur)) return json({ ok: false, error: 'wrong' }, 403);

      const next = newCode();
      const at = new Date().toISOString();
      // burn first, then advance: لو حصل تعارض، الكود القديم يبقى محروق ومش هيتقبل تاني
      await env.CODES.put('used:' + code, at);
      await env.CODES.put('current', next);

      let hist = [];
      try { hist = JSON.parse((await env.CODES.get('history')) || '[]'); } catch (e) {}
      hist.unshift({ code, next, at, country: request.headers.get('cf-ipcountry') || '' });
      await env.CODES.put('history', JSON.stringify(hist.slice(0, 50)));

      const burns = Number((await env.CODES.get('burns')) || '0') + 1;
      await env.CODES.put('burns', String(burns));

      return json({ ok: true, next, burned: code, at, burns });
    }

    if (url.pathname === '/admin') {
      const auth = request.headers.get('authorization') || '';
      const secret = env.ADMIN_SECRET || '';
      if (!secret || auth !== 'Bearer ' + secret) return json({ ok: false, error: 'unauthorized' }, 401);
      let hist = [];
      try { hist = JSON.parse((await env.CODES.get('history')) || '[]'); } catch (e) {}
      return json({
        ok: true,
        current: await currentCode(env),
        burns: Number((await env.CODES.get('burns')) || '0'),
        history: hist,
      });
    }

    return json({ ok: false, error: 'not_found' }, 404);
  },
};
