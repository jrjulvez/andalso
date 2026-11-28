#!/usr/bin/env python3
"""Genera las páginas públicas de and also (empresa y privacidad, en español e inglés).
Uso: python3 herramientas/paginas.py midominio.app
El correo de contacto pasa a ser hola@<dominio>."""
import sys, pathlib, datetime
dominio = sys.argv[1] if len(sys.argv) > 1 else 'DOMINIO-PENDIENTE'
correo = 'hola@' + dominio
app = 'https://' + dominio + '/' if '.' in dominio else 'https://jrjulvez.github.io/andalso/'
raiz = pathlib.Path(__file__).resolve().parent.parent
hoy = datetime.date.today().strftime('%Y-%m-%d')

CSS = """@font-face{font-family:'Archivo';src:url(fonts/archivo.woff2) format('woff2');font-weight:100 900;font-display:swap}
:root{--ink:#111;--paper:#F4F4F1;--fluo:#E4FF1A;--grey:#5C5B57;--line:#B9B7B1}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:'Archivo',system-ui,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.5}
main{max-width:680px;margin:0 auto;padding:28px 22px 60px}a{color:inherit}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:18px;border-bottom:2px solid var(--ink)}
.logo{font-weight:700;font-size:26px;letter-spacing:-.03em;text-decoration:none}.logo b{background:var(--fluo);padding:0 .12em}
.lang{font-size:14px;font-weight:600}
h1{font-size:44px;line-height:1;letter-spacing:-.035em;margin:34px 0 12px}h2{font-size:22px;letter-spacing:-.02em;margin:36px 0 8px}
p,li{font-size:17px}.lead{font-size:20px}.small{font-size:14px;color:var(--grey)}
dl{display:grid;grid-template-columns:minmax(120px,auto) 1fr;gap:8px 18px;margin:0}dt{font-weight:700}dd{margin:0}
.cta{display:inline-block;margin-top:14px;background:var(--ink);color:var(--paper);text-decoration:none;font-weight:700;padding:14px 20px}
footer{margin-top:48px;padding-top:16px;border-top:2px solid var(--ink);font-size:14px;color:var(--grey)}"""

def pagina(lang, titulo, otra, otra_txt, cuerpo, desc):
    return f"""<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo}</title><meta name="description" content="{desc}"><link rel="icon" href="icons/icon-192.png"><style>{CSS}</style></head>
<body><main><header><a class="logo" href="{app}">and <b>also</b></a><a class="lang" href="{otra}">{otra_txt}</a></header>
{cuerpo}
<footer>and also · Madrid, España · <a href="mailto:{correo}">{correo}</a> · {hoy}</footer></main></body></html>"""

ES = f"""<h1>Lo que te llega es una parte. Cuenta el resto.</h1>
<p class="lead">and also es una aplicación web gratuita para el móvil. Pegas lo que te ha llegado (un mensaje reenviado, una captura, un enlace o una pregunta) y te explica qué hay detrás, con fuentes.</p>
<a class="cta" href="{app}">Probar and also</a>
<h2>Qué hace</h2>
<ul><li>Busca en fuentes y explica de qué va lo que te ha llegado, quién lo dice y por qué importa.</li>
<li>Dice en qué punto está: confirmado, anunciado, en discusión, desmentido u opinión.</li>
<li>Comprueba cada afirmación por separado, con su fuente y su enlace.</li>
<li>Te deja seguir preguntando y compartir la explicación como fichas, un post o un enlace.</li></ul>
<h2>Para quién</h2>
<p>Para gente que se informa por WhatsApp, Instagram o TikTok y quiere entender lo que recibe antes de reenviarlo. Sin cuenta y sin pagar.</p>
<h2>Principios</h2>
<ul><li>Neutralidad política: explicamos, no tomamos partido.</li><li>Siempre con fuentes enlazadas.</li><li>Nunca nombramos a personas privadas.</li><li>Comprobar no es el gancho, es la garantía.</li></ul>
<h2>Datos del proyecto</h2>
<dl><dt>Nombre</dt><dd>and also</dd><dt>Qué es</dt><dd>Proyecto independiente, autofinanciado</dd><dt>Fundador</dt><dd>Jorge Rodríguez Júlvez</dd>
<dt>Desde</dt><dd>2026</dd><dt>Sede</dt><dd>Madrid, España</dd><dt>Fase</dt><dd>Beta pública</dd><dt>Modelo</dt><dd>Gratis para el público; plan Pro para creadores de contenido</dd>
<dt>Contacto</dt><dd><a href="mailto:{correo}">{correo}</a></dd></dl>
<p class="small"><a href="privacidad.html">Privacidad</a></p>"""

EN = f"""<h1>What reaches you is only part of it. Tell the rest.</h1>
<p class="lead">and also is a free mobile web app. Paste whatever reached you (a forwarded message, a screenshot, a link or a question) and it explains what is behind it, with sources.</p>
<a class="cta" href="{app}">Try and also</a>
<h2>What it does</h2>
<ul><li>Searches sources and explains what the message is about, who is saying it and why it matters.</li>
<li>States where things stand: confirmed, announced, disputed, debunked or opinion.</li>
<li>Checks every claim separately, each with its source and link.</li>
<li>Lets you keep asking and share the explanation as cards, a social post or a link.</li></ul>
<h2>Who it is for</h2>
<p>People who get their news through WhatsApp, Instagram or TikTok and want to understand what they receive before forwarding it. No account, no payment.</p>
<h2>Principles</h2>
<ul><li>Political neutrality: we explain, we do not take sides.</li><li>Always with linked sources.</li><li>We never name private individuals.</li><li>Verification is not the hook, it is the guarantee.</li></ul>
<h2>Company details</h2>
<dl><dt>Name</dt><dd>and also</dd><dt>Type</dt><dd>Independent, self-funded project</dd><dt>Founder</dt><dd>Jorge Rodríguez Júlvez</dd>
<dt>Founded</dt><dd>2026</dd><dt>Based in</dt><dd>Madrid, Spain</dd><dt>Stage</dt><dd>Public beta</dd><dt>Business model</dt><dd>Free for the public; Pro plan for content creators</dd>
<dt>Contact</dt><dd><a href="mailto:{correo}">{correo}</a></dd></dl>
<p class="small"><a href="privacy.html">Privacy</a></p>"""

PRIV_ES = f"""<h1>Privacidad</h1>
<p class="lead">and also no te pide cuenta, ni nombre, ni correo.</p>
<h2>Qué pasa con lo que pegas</h2>
<p>El texto, el enlace o la captura que pegas se envía a proveedores de inteligencia artificial y de búsqueda web para preparar la explicación. Hoy son Anthropic y Cloudflare; más adelante pueden sumarse Amazon Web Services, Groq, Tavily o Exa. No pegues datos personales de otras personas.</p>
<h2>Qué se guarda</h2>
<ul><li>Tus piezas y tus capturas se guardan solo en tu móvil. Puedes borrarlas cuando quieras.</li>
<li>Si creas un enlace para compartir, la explicación (sin tu captura) se guarda en servidores de Cloudflare hasta un año, y la puede abrir cualquiera que tenga el enlace.</li>
<li>Para evitar repetir trabajo, se guarda unos días una copia de la explicación, identificada por una huella del texto y no por tu persona.</li>
<li>Contamos visitas y usos por día, sin saber quién eres ni qué has preguntado. No usamos cookies de seguimiento ni publicidad.</li></ul>
<h2>Tus derechos</h2>
<p>Para pedir que se borre una pieza compartida o cualquier consulta, escribe a <a href="mailto:{correo}">{correo}</a>. Responsable: Jorge Rodríguez Júlvez, Madrid (España).</p>
<p class="small">Última actualización: {hoy}. <a href="empresa.html">Sobre and also</a></p>"""

PRIV_EN = f"""<h1>Privacy</h1>
<p class="lead">and also does not ask for an account, a name or an email.</p>
<h2>What happens to what you paste</h2>
<p>The text, link or screenshot you paste is sent to artificial intelligence and web search providers to prepare the explanation. Today these are Anthropic and Cloudflare; Amazon Web Services, Groq, Tavily or Exa may be added later. Do not paste other people's personal data.</p>
<h2>What is stored</h2>
<ul><li>Your pieces and screenshots are stored only on your phone. You can delete them at any time.</li>
<li>If you create a link to share, the explanation (without your screenshot) is stored on Cloudflare servers for up to one year, and anyone with the link can open it.</li>
<li>To avoid repeating work, a copy of the explanation is kept for a few days, identified by a fingerprint of the text, not by you.</li>
<li>We count visits and uses per day without knowing who you are or what you asked. No tracking or advertising cookies.</li></ul>
<h2>Your rights</h2>
<p>To ask for a shared piece or any data to be deleted, write to <a href="mailto:{correo}">{correo}</a>. Controller: Jorge Rodríguez Júlvez, Madrid (Spain).</p>
<p class="small">Last updated: {hoy}. <a href="about.html">About and also</a></p>"""

D_ES = 'and also explica lo que te llega por WhatsApp o redes, con fuentes.'
D_EN = 'and also explains what reaches you on WhatsApp or social media, with sources.'
(raiz / 'empresa.html').write_text(pagina('es', 'Sobre and also', 'about.html', 'English', ES, D_ES))
(raiz / 'about.html').write_text(pagina('en', 'About and also', 'empresa.html', 'Español', EN, D_EN))
(raiz / 'privacidad.html').write_text(pagina('es', 'Privacidad · and also', 'privacy.html', 'English', PRIV_ES, D_ES))
(raiz / 'privacy.html').write_text(pagina('en', 'Privacy · and also', 'privacidad.html', 'Español', PRIV_EN, D_EN))
print('Páginas generadas para', dominio, '·', correo)
