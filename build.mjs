// node build.mjs  -> writes ./site (HTML). CSS/JS live in site/css and site/js.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { SITUATIONS, AREAS, STAGES, FAQ } from './src/content.mjs';
import { DETAIL, FAQ_KONTAKT } from './src/detail.mjs';
const OUT = process.env.OUT || 'site';
const C = { name: 'Strafverteidigung Markus Eisenberg', person: 'Markus Eisenberg', street: 'Bahnhofstraße 12', zip: '86445', city: 'Dasing',
  phone: '173 41682957', tel: '17341682957', email: 'info@kanzlei-eisenberg.de', url: 'https://www.kanzlei-eisenberg.de', staging: true };
const tel = `tel:${C.tel}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ICON = { phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', arrow: 'M5 12h14M13 6l6 6-6 6', check: 'M5 12.5l4.5 4.5L19 7', x: 'M6 6l12 12M18 6L6 18', door: 'M6 21V4h12v17M3 21h18M14 12h.1', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', badge: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4', mail: 'M3 6h18v12H3zM3 7l9 6 9-6', court: 'M3 9l9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 21h18', pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', plus: 'M12 5v14M5 12h14', print: 'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z', down: 'M12 4v12M6 11l6 6 6-6M5 21h14' };
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`;
const has = (f) => fs.existsSync(path.join(OUT, f));
const pic = (n, alt, eager = false, sizes = '(min-width:900px) 45vw, 100vw') => has(`img/${n}-1400.webp`)
  ? `<img src="/img/${n}-1400.webp" srcset="/img/${n}-800.webp 800w, /img/${n}-1400.webp 1400w" sizes="${sizes}" width="1400" height="933" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
  : `<span class="ph" role="img" aria-label="${esc(alt)}"></span>`;
const logo = (v) => has(`img/logo-${v}.png`) ? `<img src="/img/logo-${v}.png" alt="">` : `<span class="logo-t">Markus Eisenberg</span>`;
const brand = (v) => `<a class="brand" href="/" aria-label="${C.name}, Rechtsanwalt, Startseite">${logo(v)}</a>`;
const NAV = [['#soforthilfe', 'Soforthilfe'], ['#frist', 'Fristrechner'], ['/leistungen/', 'Leistungen'], ['#verfahren', 'Verfahren'], ['#faq', 'FAQ'], ['/kontakt/', 'Kontakt']];
const nav = (n, cur) => `<a href="${n[0].startsWith('#') && cur !== '/' ? '/' + n[0] : n[0]}"${n[0] === cur ? ' aria-current="page"' : ''}>${n[1]}</a>`;

const header = (cur) => `<a class="skip" href="#main">Zum Inhalt springen</a><header class="hd" id="hd"><div class="wrap hd-in">${brand('dunkel')}
<nav class="nav" id="nav" aria-label="Hauptnavigation"><ul>${NAV.map((n) => `<li>${nav(n, cur)}</li>`).join('')}</ul></nav>
<a class="btn btn-r hd-call" href="${tel}">${ic('phone')}<span>${C.phone}</span></a>
<button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menü öffnen"><span></span><span></span></button></div></header>`;
const footer = () => `<footer class="ft"><div class="wrap ft-g"><div>${brand('hell')}<p>Rechtsanwalt für Strafverteidigung in Dasing. Vertretung in Ermittlungs- und Strafverfahren.</p></div>
<div><h2>Kanzlei</h2><p>${C.street}<br>${C.zip} ${C.city}</p><p><a href="${tel}">${C.phone}</a><br><a href="mailto:${C.email}">${C.email}</a></p></div>
<div><h2>Rechtliches</h2><p><a href="/impressum/">Impressum</a><br><a href="/datenschutz/">Datenschutz</a></p></div></div>
<div class="wrap ft-b"><p>© ${new Date().getFullYear()} ${C.name}. Die Inhalte sind allgemeine Informationen und ersetzen keine Rechtsberatung im Einzelfall.</p></div></footer>
<a class="bar" href="${tel}">${ic('phone')}Verteidiger anrufen</a>`;

const home = `
<section class="hero" id="soforthilfe"><div class="hero-bg">${pic('flur', 'Wohnungstür in einem stillen Treppenhaus im frühen Morgenlicht', true, '100vw')}</div>
<div class="wrap hero-in"><p class="eye">Strafverteidigung · Dasing bei Augsburg</p>
<h1 data-split>Beschuldigt? Erst schweigen. <em>Dann anrufen.</em></h1>
<p class="lead">Die ersten Stunden entscheiden oft über den Verlauf eines Verfahrens. Wählen Sie, was passiert ist, und sehen Sie sofort, was jetzt richtig ist.</p>
<p class="q" id="q-l">Was ist gerade passiert?</p>
<div class="tabs" role="tablist" aria-labelledby="q-l">${SITUATIONS.map((s, i) => `<button type="button" role="tab" id="t-${s.k}" aria-controls="p-${s.k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${ic(s.ic)}<span>${s.tab}</span></button>`).join('')}</div>
<div class="panels">${SITUATIONS.map((s, i) => `<div class="panel${i === 0 ? ' on' : ''}" role="tabpanel" id="p-${s.k}" aria-labelledby="t-${s.k}"><div class="panel-img">${pic(s.img, s.alt, i === 0, '(min-width:900px) 34vw, 92vw')}<span class="ref">${s.ref}</span></div>
<div class="panel-bd"><h2>${s.h}</h2><div class="dd"><div><h3>Jetzt richtig</h3><ul class="do">${s.do.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul></div><div><h3>Bitte nicht</h3><ul class="dont">${s.dont.map((x) => `<li>${ic('x')}${x}</li>`).join('')}</ul></div></div>
<div class="panel-cta"><a class="btn btn-r" href="${tel}">${ic('phone')}Jetzt anrufen</a><a class="btn btn-o" href="#kontakt" data-pick="${esc(s.tab)}">Schriftlich schildern ${ic('arrow')}</a></div></div></div>`).join('')}</div></div></section>

<section class="sec" id="rechte"><div class="wrap rights"><div><p class="eye">Ihre Rechte</p><h2 class="h2" data-reveal>Schweigen ist kein Schuldeingeständnis. Es ist Ihr Recht.</h2>
<ul class="rl" data-stagger><li><span>§ 136 StPO</span><div><b>Sie müssen nichts zur Sache sagen.</b><p>Nur Angaben zur Person sind verlangt. Aus Ihrem Schweigen darf nicht auf Schuld geschlossen werden.</p></div></li>
<li><span>§ 137 StPO</span><div><b>Sie dürfen jederzeit einen Verteidiger fragen.</b><p>Auch vor und während einer Vernehmung. Sagen Sie klar, dass Sie zuerst mit Ihrem Verteidiger sprechen möchten.</p></div></li>
<li><span>§ 114c StPO</span><div><b>Bei Festnahme darf eine Vertrauensperson erfahren, wo Sie sind.</b><p>Verlangen Sie, dass ein Angehöriger benachrichtigt wird.</p></div></li></ul></div>
<div class="cardw"><div class="card" id="card"><p class="card-k">Meine Rechte</p><p class="card-s">Ich mache zur Sache keine Angaben.<br>Ich möchte zuerst mit meinem Verteidiger sprechen.</p><p class="card-v">Verteidiger<b>Rechtsanwalt ${C.person}</b>${C.city} · ${C.phone}</p></div>
<div class="card-b"><button type="button" class="btn btn-k" id="card-save">${ic('down')}Als Bild speichern</button><button type="button" class="btn btn-o" id="card-print">${ic('print')}Drucken</button></div><p class="small">Fürs Portemonnaie oder als Foto auf dem Handy.</p></div></div></section>

<section class="sec sec-bone" id="frist"><div class="wrap frist"><div><p class="eye">Strafbefehl erhalten?</p><h2 class="h2" data-reveal>Sie haben zwei Wochen. Ab dem Tag der Zustellung.</h2><p class="mut">Ohne rechtzeitigen Einspruch steht der Strafbefehl einem rechtskräftigen Urteil gleich (§ 410 StPO). Das Zustelldatum steht in der Regel auf dem gelben Umschlag.</p>
<div class="env">${pic('brief', 'Gelber amtlicher Briefumschlag auf einem Küchentisch', false, '(min-width:900px) 40vw, 92vw')}</div></div>
<form class="tool" id="fr" novalidate><h3>Fristrechner Einspruch</h3><label for="fr-d">Wann wurde der Strafbefehl zugestellt?</label><input type="date" id="fr-d" name="d"><p class="err" id="fr-e" role="alert" hidden></p><button class="btn btn-r btn-w" type="submit">Frist berechnen ${ic('arrow')}</button>
<div class="res" id="fr-r" aria-live="polite" hidden></div><p class="small">Berechnet nach § 43 StPO mit Wochenenden und bayerischen Feiertagen. Ohne Gewähr. Verlassen Sie sich nicht auf den letzten Tag.</p></form></div></section>

<section class="sec sec-bone" id="leistungen"><div class="wrap"><div class="files-h"><div><p class="eye">Leistungen</p><h2 class="h2" data-reveal>Verteidigung in den Bereichen, die am häufigsten treffen.</h2></div><p class="mut">Sechs Akten, sechs Bereiche. Blättern Sie durch Scrollen oder wählen Sie einen Reiter.</p></div>
<div class="files">${AREAS.map((a, i) => `<article class="file${i === 0 ? ' on' : ''}" style="--n:${i}"><button type="button" class="file-tab"><span>0${i + 1}</span>${a.tab}</button><div class="file-body"><div class="file-tx"><h3>${a.t}</h3><p>${a.p}</p><ul>${a.pts.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul><div class="file-cta"><a class="btn btn-r" href="#kontakt" data-pick="Etwas anderes">Fall schildern ${ic('arrow')}</a><a class="btn btn-o" href="${tel}">${ic('phone')}Anrufen</a></div><a class="file-more" href="/leistungen/#${DETAIL[a.tab].id}">Mehr zu ${a.tab} ${ic('arrow')}</a></div><div class="file-img">${pic(a.img, a.alt, false, '(min-width:900px) 40vw, 92vw')}</div></div></article>`).join('')}</div></div></section>

<section class="sec sec-ink" id="verfahren"><div class="wrap"><p class="eye eye-l">So läuft ein Strafverfahren</p><h2 class="h2" data-reveal>Je früher die Verteidigung beginnt, desto mehr Möglichkeiten gibt es.</h2>
<div class="stages"><span class="line" aria-hidden="true"><i></i></span><ol>${STAGES.map((s, i) => `<li class="stage${i === 0 ? ' on' : ''}" tabindex="0"><span class="dot">${i + 1}</span><div class="box"><h3>${s.t}</h3><p>${s.p}</p><p class="we"><b>Die Verteidigung</b>${s.we}</p></div></li>`).join('')}</ol></div></div></section>

<section class="sec"><div class="wrap firm"><div class="firm-img" data-par>${pic('gericht', 'Holzbänke in einem hellen Gerichtssaal', false)}</div><div><p class="eye">Die Kanzlei</p><h2 class="h2" data-reveal>Ein Verteidiger. Ihr Fall bleibt in einer Hand.</h2><p class="mut"><b>${C.person}</b> ist Rechtsanwalt in ${C.city} und verteidigt Beschuldigte aus Dasing, Friedberg, Aichach und Augsburg. Sie sprechen von Anfang an mit dem Anwalt, der auch die Akte liest und Sie vor Gericht vertritt.</p>
<ul class="firm-l" data-stagger><li>${ic('lock')}<span><b>Verschwiegen</b>Was Sie uns sagen, bleibt vertraulich.</span></li><li>${ic('badge')}<span><b>Klar</b>Sie erfahren, wo Sie stehen, ohne Versprechen zum Ausgang.</span></li><li>${ic('pin')}<span><b>Vor Ort</b>${C.street}, ${C.zip} ${C.city}</span></li></ul></div></div></section>

<section class="sec sec-bone" id="faq"><div class="wrap faq"><div><p class="eye">FAQ</p><h2 class="h2" data-reveal>Fragen, die meistens zuerst kommen.</h2></div><div class="faq-l">${FAQ.map((f, i) => `<details name="faq"${i === 0 ? ' open' : ''}><summary>${esc(f[0])}${ic('plus')}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></div></section>

<section class="sec sec-red" id="kontakt"><div class="wrap contact"><div><p class="eye eye-l">Kontakt</p><h2 class="h2" data-reveal>Rufen Sie an. Oder schreiben Sie in wenigen Worten.</h2><a class="bigtel" href="${tel}">${ic('phone')}${C.phone}</a><p>Bitte schreiben Sie keine Einzelheiten zum Tatvorwurf. Die besprechen wir im Gespräch.</p></div>
<form class="form" id="kf" novalidate action="/danke/" method="post"><fieldset><legend>Was ist passiert?</legend><div class="chips">${SITUATIONS.map((s) => s.tab).concat('Etwas anderes').map((t, i) => `<label><input type="radio" name="anliegen" value="${esc(t)}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
<div class="f2"><div class="fl"><label for="k-n">Name</label><input id="k-n" name="name" autocomplete="name"><p class="err" hidden></p></div><div class="fl"><label for="k-t">Telefon</label><input id="k-t" name="tel" type="tel" autocomplete="tel"><p class="err" hidden></p></div></div>
<div class="fl"><label for="k-x">Nachricht (optional)</label><textarea id="k-x" name="text" rows="3" maxlength="600"></textarea></div><input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="fl chk"><input type="checkbox" id="k-c" name="consent"><label for="k-c">Ich willige ein, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden. <a href="/datenschutz/">Datenschutz</a></label><p class="err" hidden></p></div>
<button class="btn btn-r btn-w" type="submit">Anfrage senden ${ic('arrow')}</button></form></div></section>`;

const phero = (img, alt, eye, h1, lead, extra = '') => `<section class="phero">${img ? `<div class="hero-bg">${pic(img, alt, true, '100vw')}</div>` : ''}<div class="wrap hero-in"><p class="eye eye-l">${eye}</p><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${extra}</div></section>`;
const qa = (items, group) => `<div class="faq-l">${items.map((f) => `<details name="${group}"><summary>${esc(f[0])}${ic('plus')}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>`;
const chips = (list, on = 0) => `<div class="chips">${list.map((t, i) => `<label><input type="radio" name="anliegen" value="${esc(t)}"${i === on ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;

const leistungen = phero('gericht', 'Holzbänke in einem hellen Gerichtssaal', 'Leistungen', 'Verteidigung in sechs Bereichen', 'Was Ihnen vorgeworfen wird, bestimmt den Weg. Hier finden Sie, was jetzt wichtig ist und wie die Verteidigung ansetzt.', `<ul class="jump">${AREAS.map((a, i) => `<li><a href="#${DETAIL[a.tab].id}"><span>0${i + 1}</span>${a.tab}</a></li>`).join('')}</ul>`)
  + `<nav class="subnav" aria-label="Bereiche auf dieser Seite"><div>${AREAS.map((a) => `<a href="#${DETAIL[a.tab].id}">${a.tab}</a>`).join('')}</div></nav>`
  + AREAS.map((a, i) => { const d = DETAIL[a.tab]; return `<section class="sec svc${i % 2 ? ' sec-bone' : ''}" id="${d.id}" data-sec><div class="wrap svc-g${i % 2 ? ' rev' : ''}"><div class="svc-m"><div class="svc-img" data-par>${pic(a.img, a.alt, false, '(min-width:1000px) 42vw, 92vw')}<span class="ref">${d.ref}</span></div>
<div class="now"><p class="now-h">Jetzt richtig</p><ul>${d.now.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul></div></div>
<div class="svc-t"><p class="eye eye-n">0${i + 1} · ${a.tab}</p><h2 class="h2" data-reveal>${a.t}</h2>${d.intro.map((t) => `<p class="mut">${t}</p>`).join('')}
<h3 class="sm">Typische Vorwürfe und Themen</h3><ul class="ticks" data-stagger>${a.pts.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
<h3 class="sm">Häufige Fragen</h3>${qa(d.faq, d.id)}
<div class="panel-cta"><a class="btn btn-r" href="${tel}">${ic('phone')}Jetzt anrufen</a><a class="btn btn-o" href="/kontakt/?anliegen=${encodeURIComponent(a.tab)}">Fall schildern ${ic('arrow')}</a></div></div></div></section>`; }).join('')
  + `<section class="sec sec-red"><div class="wrap band"><div><h2 class="h2" data-reveal>Unsicher, wo Ihr Vorwurf einzuordnen ist?</h2><p>Rufen Sie an. Wir ordnen ihn mit Ihnen ein.</p></div><a class="bigtel" href="${tel}">${ic('phone')}${C.phone}</a></div></section>`;

const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${C.street}, ${C.zip} ${C.city}`);
const TOPICS = SITUATIONS.map((x) => x.tab).concat(AREAS.map((x) => x.tab), 'Etwas anderes');
const kontakt = phero('flur', 'Wohnungstür in einem stillen Treppenhaus', 'Kontakt', 'Rufen Sie an. Wir hören zu.', 'Bei Durchsuchung, Festnahme oder Frist ist der Anruf der schnellste Weg.', `<ul class="ways"><li><a class="way way-r" href="${tel}">${ic('phone')}<span><small>Telefon</small><b>${C.phone}</b></span></a></li><li><a class="way" href="mailto:${C.email}">${ic('mail')}<span><small>E-Mail</small><b>${C.email}</b></span></a></li><li><a class="way" href="${maps}" target="_blank" rel="noopener">${ic('pin')}<span><small>Kanzlei</small><b>${C.street}, ${C.city}</b></span></a></li></ul>`)
  + `<section class="sec sec-bone" id="anfrage"><div class="wrap kgrid"><div><p class="eye">Schriftlich</p><h2 class="h2" data-reveal>Schildern Sie es in wenigen Worten.</h2><p class="mut">Bitte keine Einzelheiten zum Vorwurf. Die besprechen wir persönlich.</p>
<ol class="next" data-stagger><li><span>1</span><div><b>Anfrage geht ein</b>Vertraulich, nur für die Kanzlei.</div></li><li><span>2</span><div><b>Wir rufen zurück</b>Zur gewünschten Tageszeit.</div></li><li><span>3</span><div><b>Erstes Gespräch</b>Lage, Fristen, Unterlagen und Kosten.</div></li></ol></div>
<form class="form" id="kf" novalidate action="/danke/" method="post"><fieldset><legend>Worum geht es?</legend>${chips(TOPICS)}</fieldset>
<div class="f2"><div class="fl"><label for="k-n">Name</label><input id="k-n" name="name" autocomplete="name"><p class="err" hidden></p></div><div class="fl"><label for="k-t">Telefon</label><input id="k-t" name="tel" type="tel" autocomplete="tel"><p class="err" hidden></p></div></div>
<fieldset><legend>Wann dürfen wir zurückrufen?</legend><div class="chips">${['Vormittags', 'Nachmittags', 'Abends', 'Egal'].map((t, i) => `<label><input type="radio" name="rueckruf" value="${t}"${i === 3 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
<div class="fl"><label for="k-x">Nachricht (optional)</label><textarea id="k-x" name="text" rows="4" maxlength="600"></textarea></div><input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="fl chk"><input type="checkbox" id="k-c" name="consent"><label for="k-c">Ich willige ein, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden. <a href="/datenschutz/">Datenschutz</a></label><p class="err" hidden></p></div>
<button class="btn btn-r btn-w" type="submit">Anfrage senden ${ic('arrow')}</button></form></div></section>
<section class="sec"><div class="wrap firm"><div class="firm-img" data-par>${pic('vorladung', 'Schlichter Besprechungstisch mit Wasserglas', false)}</div><div><p class="eye">Anfahrt</p><h2 class="h2" data-reveal>In Dasing, nahe Augsburg.</h2><p class="mut">${C.name}<br>${C.street}<br>${C.zip} ${C.city}</p><p><a class="btn btn-k" href="${maps}" target="_blank" rel="noopener">${ic('pin')}Route planen</a></p></div></div></section>
<section class="sec sec-bone"><div class="wrap faq"><div><p class="eye">FAQ</p><h2 class="h2" data-reveal>Vor Ihrer Anfrage</h2></div>${qa(FAQ_KONTAKT, 'fk')}</div></section>`;

const simple = (h, body) => phero('', '', C.name, h, '') + `<section class="sec page"><div class="wrap prose">${body}</div></section>`;
const pages = [
  { path: '/', title: 'Strafverteidiger Dasing & Augsburg | Markus Eisenberg', desc: 'Strafverteidigung in Dasing bei Augsburg: Hilfe bei Durchsuchung, Festnahme, Vorladung, Strafbefehl und Anklage. Mit Fristrechner für den Einspruch.', body: home, faq: FAQ, hero: 'flur' },
  { path: '/leistungen/', title: 'Leistungen Strafrecht | Strafverteidiger Dasing & Augsburg', desc: 'Verkehrsstrafrecht, Betäubungsmittel, Körperverletzung, Eigentum, Jugend- und Wirtschaftsstrafrecht: Was jetzt wichtig ist und wie die Verteidigung ansetzt.', body: leistungen, faq: Object.values(DETAIL).flatMap((d) => d.faq), hero: 'gericht' },
  { path: '/kontakt/', title: 'Kontakt | Strafverteidiger Markus Eisenberg in Dasing', desc: 'Strafverteidigung in Dasing erreichen: Telefon, E-Mail, Adresse und vertrauliche Anfrage mit Rückrufwunsch.', body: kontakt, faq: FAQ_KONTAKT, hero: 'flur' },
  { path: '/danke/', noindex: true, title: 'Vielen Dank | Strafverteidigung Markus Eisenberg', desc: 'Ihre Anfrage ist eingegangen.', body: simple('Ihre Anfrage ist angekommen.', `<p>Wir melden uns vertraulich bei Ihnen. In dringenden Fällen rufen Sie bitte an: <a href="${tel}">${C.phone}</a>.</p><p><a class="btn btn-k" href="/">Zur Startseite</a></p>`) },
  { path: '/impressum/', noindex: true, title: 'Impressum | Strafverteidigung Markus Eisenberg', desc: 'Impressum.', body: simple('Impressum', `<h2>Angaben gemäß § 5 DDG</h2><p>Rechtsanwalt ${C.person}<br>${C.street}<br>${C.zip} ${C.city}</p><h2>Kontakt</h2><p>Telefon: ${C.phone}<br>E-Mail: ${C.email}</p><h2>Berufsbezeichnung</h2><p>Rechtsanwalt</p><h2>Inhaltlich verantwortlich</h2><p>${C.person}, Anschrift wie oben</p>`) },
  { path: '/datenschutz/', noindex: true, title: 'Datenschutz | Strafverteidigung Markus Eisenberg', desc: 'Datenschutzerklärung.', body: simple('Datenschutz', `<h2>Verantwortlicher</h2><p>Rechtsanwalt ${C.person}, ${C.street}, ${C.zip} ${C.city}, ${C.email}</p><h2>Server-Logdateien</h2><p>Beim Aufruf werden technisch notwendige Daten kurzzeitig verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).</p><h2>Anfrageformular</h2><p>Ihre Angaben werden nur zur Bearbeitung der Anfrage verarbeitet (Art. 6 Abs. 1 lit. a und b DSGVO), unterliegen der anwaltlichen Verschwiegenheit und werden gelöscht, sobald sie nicht mehr erforderlich sind.</p><h2>Fristrechner und Rechtekarte</h2><p>Beides läuft ausschließlich in Ihrem Browser. Es wird nichts übertragen.</p><h2>Cookies und Tracking</h2><p>Keine Tracking-Cookies, keine externen Schriften oder Dienste.</p><h2>Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Beschwerde bei einer Aufsichtsbehörde.</p>`) },
  { path: '/404.html', file: '404.html', noindex: true, title: 'Seite nicht gefunden', desc: 'Diese Seite gibt es nicht.', body: simple('Diese Seite gibt es nicht.', `<p><a class="btn btn-k" href="/">Zur Startseite</a></p>`) }
];

function schema(p) {
  const o = [{ '@context': 'https://schema.org', '@type': ['LegalService', 'Attorney'], '@id': `${C.url}/#kanzlei`, name: C.name, url: C.url, telephone: C.phone, email: C.email, address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.zip, addressLocality: C.city, addressCountry: 'DE' }, areaServed: ['Dasing', 'Friedberg', 'Aichach', 'Augsburg'], knowsAbout: AREAS.map((a) => a.t) }];
  if (p.faq) o.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  return o.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('');
}
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(OUT, f))).digest('hex').slice(0, 8);
const page = (p) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><script>document.documentElement.classList.add("js")</script><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}"><meta name="robots" content="${C.staging || p.noindex ? 'noindex, nofollow' : 'index, follow'}"><link rel="canonical" href="${C.url}${p.path}">
<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${C.url}/img/flur-1400.webp">
<meta name="theme-color" content="#121316"><link rel="icon" href="/favicon.png"><link rel="preload" href="/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/public-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${p.hero && has(`img/${p.hero}-1400.webp`) ? `<link rel="preload" as="image" href="/img/${p.hero}-1400.webp" imagesrcset="/img/${p.hero}-800.webp 800w, /img/${p.hero}-1400.webp 1400w" imagesizes="100vw" fetchpriority="high">` : ''}<link rel="stylesheet" href="/css/main.css?v=${ver('css/main.css')}">${schema(p)}</head><body class="${p.path === '/' ? 'home' : 'sub'}">${header(p.path)}<main id="main">${p.body}</main>${footer()}
<script src="/vendor/gsap.min.js" defer></script><script src="/vendor/ScrollTrigger.min.js" defer></script><script src="/js/main.js?v=${ver('js/main.js')}" defer></script></body></html>`;
// H1 words reveal one by one; <em> keeps its colour across the words it wraps
const split = (html) => html.replace(/<h1 data-split>(.*?)<\/h1>/gs, (m, inner) => { let i = 0, em = false; const w = inner.replace(/<em>/g, ' <em> ').replace(/<\/em>/g, ' </em> ').split(/\s+/).filter(Boolean).map((t) => { if (t === '<em>') { em = true; return ''; } if (t === '</em>') { em = false; return ''; } return `<span class="w"><span${em ? ' class="red"' : ''} style="--i:${i++}">${t}</span></span>`; }).filter(Boolean).join(' '); return `<h1 class="is-split" aria-label="${inner.replace(/<[^>]+>/g, '')}">${w}</h1>`; });
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), s); };
for (const p of pages) write(p.file || (p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html'), split(page(p)));
write('robots.txt', C.staging ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n');
console.log('built', pages.length, 'pages');
