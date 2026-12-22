// Worker del juego: sirve los archivos estáticos, gestiona el inicio de sesión
// con Freebuff (correos reales de Google, GitHub o Apple) y guarda la partida
// de cada jugador en D1, siempre asociada al id de usuario (user.sub).
import { createFreebuffAuth, isSameOriginRequest } from '@freebuff/auth';

let auth;        // una sola instancia por isolate (cachea claves y descubrimiento)
let app;         // handler ya envuelto con las rutas /auth/freebuff/*
let schemaDone = false;

// Crea la tabla de partidas si aún no existe (se ejecuta una vez por isolate)
async function ensureSchema(env) {
  if (schemaDone) return;
  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS saves (owner TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)'
  ).run();
  schemaDone = true;
}

function setup(env) {
  if (!auth) {
    const local = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(env.APP_ORIGIN || '');
    auth = createFreebuffAuth({
      clientId: env.FREEBUFF_CLIENT_ID,
      issuer: env.FREEBUFF_ISSUER,
      baseUrl: env.APP_ORIGIN,
      allowInsecureLocalhost: local
    });
  }
  const signedIn = auth;
  if (!app) {
    app = signedIn.wrap(async (request, env) => {
      const url = new URL(request.url);
      if (url.pathname === '/api/save') {
        if (request.method === 'GET') {
          const user = await signedIn.getUser(request);
          if (!user) return Response.json({ error: 'signin_required' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } });
          if (!env.DB) return Response.json({ error: 'db_missing' }, { status: 503 });
          await ensureSchema(env);
          const row = await env.DB.prepare('SELECT data FROM saves WHERE owner = ?').bind(user.sub).first();
          let save = null;
          if (row && row.data) { try { save = JSON.parse(row.data); } catch (e) { save = null; } }
          return Response.json({ save }, { headers: { 'Cache-Control': 'private, no-store' } });
        }
        if (request.method === 'POST') {
          // Los cambios solo se aceptan desde el mismo sitio (protección CSRF)
          if (!isSameOriginRequest(request, env.APP_ORIGIN)) return new Response(null, { status: 403 });
          const user = await signedIn.getUser(request);
          if (!user) return Response.json({ error: 'signin_required' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } });
          if (!env.DB) return Response.json({ error: 'db_missing' }, { status: 503 });
          let body;
          try { body = await request.json(); } catch (e) { return Response.json({ error: 'bad_json' }, { status: 400 }); }
          const data = body && body.save && typeof body.save === 'object' && !Array.isArray(body.save) ? body.save : null;
          const text = data ? JSON.stringify(data) : '';
          if (!data || text.length > 20000) return Response.json({ error: 'bad_save' }, { status: 400 });
          await ensureSchema(env);
          await env.DB.prepare(
            'INSERT INTO saves (owner, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(owner) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
          ).bind(user.sub, text, Date.now()).run();
          return Response.json({ ok: true }, { headers: { 'Cache-Control': 'private, no-store' } });
        }
        return new Response(null, { status: 405 });
      }
      return env.ASSETS.fetch(request);
    });
  }
  return app;
}

export default {
  fetch(request, env) {
    return setup(env)(request, env);
  }
};
