import questions from "../questions.json";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return new Response(page, { headers: { "content-type": "text/html;charset=utf-8" } });
    }
    const id = env.QUIZ_ROOM.idFromName("motoyama-2026");
    return env.QUIZ_ROOM.get(id).fetch(request);
  }
};

const page = `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MotoYama Weihnachtsquiz 2026</title>
<style>
body{font:16px system-ui;background:#111;color:#fff;margin:0}header{background:#c71920;padding:20px;font-size:24px;font-weight:bold}
main{max-width:720px;margin:25px auto;padding:16px}.card{background:#24262b;padding:22px;border-radius:14px}
input,button{font:inherit;padding:12px;border-radius:8px;margin:6px 0}input{width:95%}button{background:#c71920;color:white;border:0}
</style><header>🏍️ Das große MotoYama Weihnachtsquiz 2026 – Wer holt sich den Titel?</header>
<main><div class="card"><h2>Teilnehmerzugang</h2><p>Die Teilnehmer geben hier ihren Namen ein und warten auf den Spielleiter.</p><input placeholder="Dein Name"><button>Beitreten (noch nicht aktiviert)</button>
<hr><h2>Spielleiterzugang</h2><p>Der separate, passwortgeschützte Spielleiterzugang wird nach Einrichtung des Backends aktiviert.</p></div></main></html>