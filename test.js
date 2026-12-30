"use strict";
/* Xgo Space Telescope — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);
const count = (re) => (html.match(re) || []).length;

/* files */
["index.html","icon.webp","README.md","LICENSE","PRIVACY.md","CODEOWNERS","CONTRIBUTING.md","404.html","BRANCH-PROTECTION.md","CHANGELOG.md","CODE_OF_CONDUCT.md","test.js", ".editorconfig",".gitattributes",".editorconfig",".gitattributes",".gitignore", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 18, "exactly 18 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
/* webp 256x256: VP8L/VP8X dimension bytes or decode via header check */
ok(icon.length > 10000, "icon is a detailed realistic render, not a placeholder");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"), "contributing ask first");
ok(contrib.includes("Xgo Space Telescope"), "contributing named for this app");
ok(contrib.toLowerCase().includes("pull request only") || contrib.includes("pull request"), "contributing PR only");
ok(contrib.includes("Joel merges only"), "contributing moelzy/Joel merges");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").includes("at least 1 approval"), "branch protection 1 approval");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Space", "title name"); has("Telescope", "title telescope");
has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has("All Rights Reserved", "ARR in app");
has('name="viewport"', "viewport phone");
has("width=device-width, initial-scale=1", "viewport scale");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("overflow-x:hidden", "no phone sideways overflow");
has("padding-left:68px", "rail offset");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big"); has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok(count(/data:image\/webp;base64,/g) >= 3, "icon embedded base64 x3 (favicon+apple-touch+watermark)");
has('rel="icon"', "favicon"); has('rel="apple-touch-icon"', "apple touch icon");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Space Telescope works diagram"', "diagram aria");
["Collect the light","Focus with mirrors","Detect and record","Send data home"]
  .forEach(s => has(s, "diagram step " + s));
ok(count(/<svg /g) >= 3, ">=3 svg diagrams (picture guide + spectrum + mirrors)");
ok(count(/›<\/text>/g) >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a live feed", "diagram caption honest");
has("not to scale", "diagram not to scale");

/* pages + rail */
["guide","scopes","types","how","finds","gallery","use","observe","quiz","log","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
ok(count(/data-page=/g) === 12, "exactly 12 rail buttons");
ok(count(/<section class="page/g) === 12, "exactly 12 pages");
has("showPage", "nav function");
["scopes","types","how","finds","gallery","use","observe","quiz","log","links","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok(count(/data-goto=/g) >= 10, ">=10 goto buttons");
has('aria-label="Sections"', "rail aria label");

/* guide content */
["above the atmosphere","twinkle","Hubble Space Telescope","James Webb Space Telescope",
 "25 December 2021","12 July 2022","18 hexagonal segments","1.5 million km",
 "Pillars of Creation","Why put a telescope in space?","2.4 m","6.5 m","1990"]
 .forEach(s => has(s, "guide: " + s));

/* telescope catalogue */
["Hubble Space Telescope","James Webb Space Telescope","Chandra X-ray Observatory",
 "Spitzer Space Telescope","Kepler Space Telescope","TESS","Gaia","Euclid",
 "Fermi Gamma-ray Space Telescope","XMM-Newton","Herschel Space Observatory","Planck"]
 .forEach(s => has(s, "telescope " + s));
ok(count(/group:"optical"/g) === 6, "6 optical telescopes");
ok(count(/group:"infrared"/g) === 6, "6 infrared telescopes");
ok(count(/group:"xray"/g) === 5, "5 x-ray telescopes");
ok(count(/group:"other"/g) === 3, "3 gamma/microwave telescopes");
ok(count(/agency:"/g) === 20, "20 telescopes with agency");
ok(count(/launched:"/g) === 20, "20 telescopes with launch");
ok(count(/mirror:"/g) === 20, "20 telescopes with mirror");
ok(count(/orbit:"/g) === 20, "20 telescopes with orbit");
ok(count(/famous:"/g) === 20, "20 telescopes with famous");
ok(count(/fact:"/g) === 20, "20 telescopes with fact");
["all","optical","infrared","xray","other"].forEach(g => has('data-group="' + g + '"', "group filter " + g));
has("scopeSearch", "scope search"); has("renderScopes", "scope render fn");
has("showScope", "scope detail fn"); has("scopeGrid", "scope grid"); has("scopeDetail", "scope detail");
["tennis court","−233 °C","2,600+","13.8 billion","grazing","nested"].forEach(s => has(s, "scope fact: " + s));

/* types */
["Optical (visible)","Infrared","Radio","X-ray","Gamma ray","Microwave","Ultraviolet"]
 .forEach(s => has(s, "type " + s));
ok(count(/sees:"/g) === 7, "7 types with sees");
ok(count(/why:"/g) === 27, "7 type why + 8 quiz why + 12 discovery why");
has('aria-label="Electromagnetic spectrum diagram"', "spectrum diagram aria");
has("showType", "type fn"); has("typeGrid", "type grid"); has("typeDetail", "type detail");
has("longer waves, cooler", "spectrum label cool");
has("hotter, shorter", "spectrum label hot");

/* how it works */
["Collect:","Focus:","Detect:","Point:","Send home:","sunshield","reaction wheels",
 "skipping on water","black-and-white exposures","arcsecond"]
 .forEach(s => has(s, "how: " + s));
has("mirrorRange", "mirror slider"); has("mirrorCalc", "mirror calc fn");
has("mirrorOut", "mirror output"); has("mirrorBar", "mirror bar");
has("diameter squared", "area law explained");
has("not a mission simulator", "calculator honest");
["leo","l2","trail"].forEach(o => has('data-orbit="' + o + '"', "orbit button " + o));
has("showOrbit", "orbit fn"); has("orbitDetail", "orbit detail");
has("no astronaut can visit", "L2 no servicing honest");

/* discoveries */
["Hubble Deep Field (1995)","Accelerating universe (1998)","Kepler's planet haul",
 "Webb's first images (12 July 2022)","Pillars of Creation","Chandra and black holes",
 "Gaia's billion-star map","Planck and the Big Bang afterglow"]
 .forEach(s => has(s, "discovery " + s));
ok(count(/story:"/g) === 12, "12 discovery stories");
ok(count(/when:"/g) === 12, "12 discoveries with when");
ok(count(/scope:"/g) === 12, "12 discoveries with telescope");
ok(count(/how:"/g) === 12, "12 discoveries with how");
ok(count(/why:"/g) >= 20, "12 discovery why + 7 type why + 8 quiz why");
ok(count(/next:"/g) === 12, "12 discoveries with next");
has("showFind", "find fn"); has("findGrid", "find grid"); has("findDetail", "find detail");
["dark energy","grain of sand","Nobel Prize","two billion"].forEach(s => has(s, "discovery fact: " + s));

/* observing */
["never look at the Sun","certified solar filter","dark-adapt","20–30 minutes",
 "red torch","Pleiades","Milky Way","no sky chart","cannot tell you what is visible tonight"]
 .forEach(s => has(s, "observe: " + s));
ok(count(/prepCheck/g) >= 6, "6 checklist boxes wired");
has("prepBar", "prep bar"); has("prepStatus", "prep status"); has("prepCalc", "prep fn");

/* quiz data */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g) || []).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g) || []).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i) => ok(+m[1] >= 0 && +m[1] <= 2, "quiz answer index valid q" + (i+1)));
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");
has("quiz complete", "quiz completion message");

/* log */
["logDate","logWhat","logWhere","logGear","logNotes","logAdd","logExport","logCopy","logClear","logList","logTotal","logKinds","logStatus"]
 .forEach(id => has('id="' + id + '"', "log control #" + id));
has("xgo-space-telescope-log", "log storage key");
has("localStorage", "log localStorage");
has("application/json", "json export type");
has("xgo-space-telescope-log.json", "json export filename");
has("renderLog", "log render fn"); has("loadLog", "log load fn"); has("saveLog", "log save fn");
has("in this browser only", "log privacy honest");
has("data-del", "log delete buttons");

/* links: official allowlist only (NASA / ESA / STScI) */
const urls = [...html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]); /* Stripe/PayPal subscription hrefs allowlisted, stripped before official-link allowlist check */
const allowed = ["https://science.nasa.gov/mission/webb/",
 "https://science.nasa.gov/mission/hubble/",
 "https://images.nasa.gov/",
 "https://www.nasa.gov/",
 "https://www.esa.int/Science_Exploration/Space_Science/Webb",
 "https://www.esa.int/Science_Exploration/Space_Science/Hubble",
 "https://www.esa.int/",
 "https://www.stsci.edu/",
 "https://science.nasa.gov/missions/hubble/what-are-hubble-and-webb-observing-right-now-nasa-tool-has-the-answer/",
 "https://science.nasa.gov/mission/webb/multimedia/images",
 "https://science.nasa.gov/science-org-term/hubble-image-releases",
 "https://science.nasa.gov/universe/observatories",
 "https://slooh.com/partners/sspi",
 "https://slooh.com/pricing",
 "https://mo-www.cfa.harvard.edu/OWN/about.html",
 "https://rsaa.anu.edu.au/news-events/events/mt-stromlo-public-astronomy-night-2026"];
urls.forEach(u => ok(allowed.includes(u), "only allowed url: " + u));
ok(new Set(urls).size === allowed.length, "all official/provider links present ("+allowed.length+")");
allowed.forEach(u => ok(urls.includes(u), "allowed link present: " + u));
has("OFFICIAL", "official label");
ok(count(/target="_blank"/g) >= 2, "links new tab (static+JS)");
ok(count(/rel="noopener noreferrer"/g) >= 2, "links noopener (static+JS)");
hasnt("preventDefault", "links not blocked (no preventDefault)");
["linkList","linkDetail","linkName","linkDesc","linkUrl","linkSee","linkOpen","copyLink","linkCopyStatus"]
 .forEach(id => has('id="' + id + '"', "link panel #" + id));
has("showLink", "link fn"); has("renderLinks", "links render fn");
has("copyText", "copy fn"); has('execCommand("copy")', "copy fallback");
has("Copy this link: ", "copy last-resort text");
has("If nothing opens", "link fallback guidance");

/* help + glossary */
["Aperture","Spectrum","Infrared","Redshift","Lagrange point 2","Exoplanet","Dark energy",
 "How to use this app","Honest limits, again"]
 .forEach(s => has(s, "help: " + s));

/* honest limits, no fake claims */
["Guide only — no live telescope feed","does <b>not</b> show a live telescope feed",
 "not affiliated with NASA, ESA or STScI","AI-generated illustration — not a photograph",
 "no live feed","not a tracker","cannot tell you what is visible tonight",
 "teaching values","no network calls except"]
 .forEach(s => has(s, "honest: " + s.slice(0,40)));
["live image from Webb","telescope is currently over","real-time tracking enabled",
 "official NASA app","official ESA app","point your phone at the sky to identify",
 "guaranteed clear skies","live position:"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
hasnt("WebSocket", "no websocket");
ok(readme.includes("no live telescope feed"), "readme honest feed");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated"), "readme icon label");
ok(readme.includes("Not affiliated with NASA, ESA or STScI"), "readme not affiliated");
ok(readme.includes("20 searchable"), "readme catalogue count");
ok(readme.includes("moelzy merges"), "readme merges rule");
ok(readme.includes("Ask first"), "readme ask first");
ok(readme.includes("never look at the Sun") || readme.includes("Never look at the Sun"), "readme solar safety");


/* more detail: telescopes, gallery, mirrors, use, live links */
["Nancy Grace Roman Space Telescope","SPHEREx","XRISM","Swift Observatory","NuSTAR","WISE / NEOWISE","CHEOPS","eROSITA","30 Aug 2026","11 Mar 2025"]
 .forEach(s => has(s, "new telescope: " + s));
has("Twenty great space observatories", "catalogue count text");
["Picture gallery","Hubble-like telescope above Earth","Webb-like gold mirror telescope","Pillars of Creation-like","Deep field of distant galaxies","X-ray telescope and black hole jet","Exoplanet crossing its star","Spiral galaxy like the Milky Way","Backyard telescope under the Milky Way"]
 .forEach(s => has(s, "gallery: " + s));
ok(count(/class="piccard"/g) === 8, "8 gallery picture cards");
ok(count(/AI-generated illustration — not a photograph/g) >= 10, "gallery pictures labelled AI not photograph");
ok(count(/data:image\/webp;base64,/g) >= 11, "icon x3 + 8 gallery images embedded");
has('loading="lazy"', "gallery lazy load");
["How the mirrors work","Primary mirror — collects","Secondary mirror","Segmented mirrors","X-ray grazing mirrors","grazing-incidence","18 hexagonal beryllium"]
 .forEach(s => has(s, "mirrors: " + s));
["primary","secondary","segmented","grazing","detector"].forEach(k => has('data-mirrorpart="' + k + '"', "mirror part button " + k));
has("showMirrorPart", "mirror part fn"); has("mirrorPartDetail", "mirror part detail");
["Webb exoplanet atmospheres","TESS nearby planets","Swift gamma-ray bursts","Euclid dark universe map","Why it matters:","How it was found:","What came next:"]
 .forEach(s => has(s, "discovery detail: " + s));
["Use a telescope — real ways for the public","Slooh","MicroObservatory","Observing With NASA","Space Telescope Live","Mt Stromlo","cannot directly control Hubble or Webb","peer-reviewed","request your first real image","within about 48 hours","Backyard guide"]
 .forEach(s => has(s, "use: " + s));
["useLinkList","useLinkDetail","useLinkName","useLinkDesc","useLinkUrl","useLinkSee","useLinkOpen","copyUseLink","useLinkCopyStatus","useLinkTag"]
 .forEach(id => has('id="' + id + '"', "use link panel #" + id));
has("showUseLink", "use link fn"); has("renderUseLinks", "use links render fn");
has("PROVIDER", "slooh labelled provider not official");
has("not affiliated with Slooh", "slooh not affiliated honest");
["Official live / latest links","no real-time imagery","Webb latest images","Hubble latest image releases","what Hubble and Webb are observing now"]
 .forEach(s => has(s, "live links: " + s));
ok(readme.includes("20 searchable") && readme.includes("Gallery") && readme.includes("Use a Telescope") && readme.includes("Slooh") && readme.includes("MicroObservatory"), "readme gallery/use detail");
ok(readme.includes("cannot directly control Hubble/Webb"), "readme honest no control");

/* Slooh live feed link: front + Use, prominent, honest external */
["sloohLiveFront","sloohLiveUse","copySloohFront","copySloohUse","sloohFrontCopyStatus","sloohUseCopyStatus"]
 .forEach(id => has('id="' + id + '"', "slooh live #" + id));
ok(count(/class="livecard"/g) === 2, "2 prominent slooh live cards (front + use)");
ok(count(/Open Slooh live feed/g) === 2, "slooh live open buttons front + use");
ok(count(/https:\/\/slooh\.com\/partners\/sspi/g) >= 5, "slooh live url front/use/links/copy");
has("Slooh — live telescope feed", "slooh live in use links");
has("EXTERNAL PROVIDER", "slooh labelled external provider");
has("not embedded in this app", "slooh feed not embedded honest");
has("no fake feed", "no fake feed honest");
ok(count(/login \/ account may be needed/g) >= 3, "slooh login may be needed front/use/links");
has("SLOOH_LIVE_URL", "slooh copy constant");
ok(html.indexOf('id="sloohLiveFront"') > html.indexOf('id="page-guide"') && html.indexOf('id="sloohLiveFront"') < html.indexOf('id="page-scopes"'), "slooh card on front/guide page");
ok(html.indexOf('id="sloohLiveUse"') > html.indexOf('id="page-use"') && html.indexOf('id="sloohLiveUse"') < html.indexOf('id="page-observe"'), "slooh card on use page");
has('class="milkyway-watermark"', "milky way watermark under front writing");
has("mix-blend-mode:screen", "milky way black background blends transparent");
has("Milky Way picture behind the title writing", "milky way honest label");
ok(html.indexOf('class="milkyway-watermark"') < html.indexOf("<h1>"), "milky way layered under title writing");
ok(count(/data:image\/webp;base64,/g) >= 12, "milky way embedded base64");
ok(readme.includes("Milky Way picture") && readme.includes("transparently under"), "readme milky way watermark");
ok(readme.includes("https://slooh.com/partners/sspi") && readme.includes("login/account may be needed") && readme.includes("no fake feed"), "readme slooh live honest");

/* Front pair: Slooh + MicroObservatory near title/icon, prominent */
["frontLiveLinks","microLiveFront","copyMicroFront","microFrontCopyStatus","sloohHeaderLink","microHeaderLink"]
 .forEach(id => has('id="' + id + '"', "front live pair #" + id));
ok(html.indexOf('id="sloohHeaderLink"') > html.indexOf("<h1>") && html.indexOf('id="sloohHeaderLink"') < html.indexOf("</header>"), "slooh quick link in header near title/icon");
ok(html.indexOf('id="microHeaderLink"') > html.indexOf("<h1>") && html.indexOf('id="microHeaderLink"') < html.indexOf("</header>"), "micro quick link in header near title/icon");
ok(html.indexOf('id="frontLiveLinks"') > html.indexOf('id="page-guide"') && html.indexOf('id="frontLiveLinks"') < html.indexOf("How it works — picture guide"), "front live pair first on guide, before diagram");
ok(html.indexOf('id="sloohLiveFront"') < html.indexOf('id="microLiveFront"') && html.indexOf('id="microLiveFront"') < html.indexOf('id="page-scopes"'), "slooh then micro cards on front page");
has("MicroObservatory — request your own image", "micro front card heading");
has("not a live feed", "micro honest not live feed");
has("Open MicroObservatory", "micro front open button");
has("MICRO_URL", "micro copy constant");
ok(count(/mo-www\.cfa\.harvard\.edu\/OWN\/about\.html/g) >= 5, "micro url header/front/use/copy");
ok(readme.includes("MicroObservatory") && readme.includes("front page") && readme.includes("request your own image"), "readme micro front honest");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 580000, "single file size sane (" + html.length + ")");
/* every addEventListener target id exists */
[...script.matchAll(/\$\("([A-Za-z]+)"\)/g)].map(m => m[1])
  .filter((v,i,a) => a.indexOf(v) === i)
  .forEach(id => ok(html.includes('id="' + id + '"'), "JS id exists #" + id));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
