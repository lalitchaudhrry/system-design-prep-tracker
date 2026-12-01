"""Builds aws/index.html from prep-tracker.html: same design and topics, AWS sign-in and storage.
Usage: python build_page.py <region> <cognito-client-id>"""
import io, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
src = io.open(os.path.join(HERE, "..", "prep-tracker.html"), encoding="utf-8").read()
region, client_id = sys.argv[1], sys.argv[2]

def between(a, b):
    i = src.index(a); j = src.index(b, i)
    return src[i:j]

style = between("<style>", "</style>")
plan = between("const PLAN = [", "let mine = {}")          # PLAN, slug, ALL, TOTAL, $, CHEV
funcs = between("function build(){", "async function renderPeople(){")  # build, fmtDate, render

extra_css = r"""
.auth{position:relative;isolation:isolate;overflow:hidden;max-width:440px;margin:6vh auto 0;color:#fff;border-radius:28px;padding:32px 28px;
  background:linear-gradient(135deg,var(--a1) 0%,var(--a2) 55%,var(--a3) 100%);box-shadow:0 24px 48px -24px color-mix(in srgb,var(--a1) 70%,transparent)}
.auth h1{font-size:32px;line-height:1.05;margin:0;font-weight:800;letter-spacing:-.035em}
.auth .lede{margin:10px 0 20px}
.tabs{display:flex;gap:4px;background:rgba(255,255,255,.2);padding:4px;border-radius:14px;margin-bottom:18px}
.tabs button{flex:1;border:0;background:transparent;color:#fff;box-shadow:none;border-radius:10px}
.tabs button.on{background:#fff;color:var(--accent)}
.auth form{display:flex;flex-direction:column;gap:12px}
.auth label{display:flex;flex-direction:column;gap:5px;font-size:13.5px;font-weight:700}
.auth input{font:inherit;font-weight:600;padding:12px 14px;border-radius:12px;border:0;background:rgba(255,255,255,.95);color:#151A2D}
.auth input:focus{outline:2px solid #fff;outline-offset:2px}
.auth .primary{background:#151A2D;color:#fff;padding:13px;font-size:14.5px;box-shadow:0 8px 20px -10px rgba(0,0,0,.5)}
.auth .small{font-size:13px;color:rgba(255,255,255,.9);margin:0}
.auth b{color:#fff}
.linkbtn{all:unset;cursor:pointer;color:#fff;text-decoration:underline;font-weight:700;font-size:13px}
.err{color:#fff;background:rgba(0,0,0,.25);border-radius:10px;font-size:13.5px;font-weight:600;margin:12px 0 0;padding:0 12px}
.err:not(:empty){padding:9px 12px}
.who .quiet{color:#fff}
.who .quiet:hover{background:rgba(255,255,255,.2)}
.who{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
.av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;color:#fff;grid-row:span 2}
"""

body = r"""
<section class="auth" id="auth" hidden aria-label="Sign in">
  <h1>System Design Prep Tracker</h1>
  <p class="lede">Track every topic from the roadmap, together with your study group.</p>
  <div class="tabs" role="tablist"><button id="tabIn" class="on" type="button">Sign in</button><button id="tabUp" type="button">Create account</button></div>
  <form id="fIn">
    <label>Email<input id="inEmail" type="email" autocomplete="email" required></label>
    <label>Password<input id="inPw" type="password" autocomplete="current-password" required></label>
    <button class="primary" type="submit">Sign in</button>
  </form>
  <form id="fUp" hidden>
    <label>Your name<input id="upName" autocomplete="name" maxlength="40" required></label>
    <label>Email<input id="upEmail" type="email" autocomplete="email" required></label>
    <label>Password<input id="upPw" type="password" autocomplete="new-password" minlength="8" required></label>
    <p class="small">At least 8 characters, with a lowercase letter and a number.</p>
    <label>Invite code<input id="upCode" autocomplete="off" required></label>
    <button class="primary" type="submit">Create account</button>
  </form>
  <form id="fCode" hidden>
    <p class="small">We sent a 6-digit code to <b id="codeEmail"></b>. Check your inbox and spam folder.</p>
    <label>Verification code<input id="cfCode" inputmode="numeric" autocomplete="one-time-code" required></label>
    <button class="primary" type="submit">Verify and sign in</button>
    <button class="linkbtn" id="resend" type="button">Send the code again</button>
  </form>
  <p class="err" id="authErr" role="alert"></p>
</section>

<div class="wrap" id="app" hidden>
  <section class="hero" aria-label="Your roadmap">
    <div class="head">
      <h1>System Design Prep Tracker</h1>
      <div class="score"><div class="pct" id="pct">0%</div><div class="of" id="of">0 of 0 topics</div></div>
    </div>
    <p class="lede">Every topic from the roadmap deck, in study order. Tick what you finish and watch each phase fill in.</p>
    <div class="who"><div class="viewing" id="viewing">Your progress</div><button class="quiet" id="signOut">Sign out</button></div>
    <nav class="map" id="map" aria-label="Phases in study order"></nav>
  </section>

  <section class="panel" id="groupCard" aria-label="Study group">
    <h2>Study group <small id="groupCount"></small></h2>
    <div class="people" id="people"></div>
    <p class="hint">To add a friend, send them this page's link and your invite code. They create an account with their email and tick their own topics.</p>
  </section>

  <div class="note" id="otherBanner" hidden><span id="otherText"></span><button id="backMine">Back to my progress</button></div>

  <div class="toolbar">
    <label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" id="q" placeholder="Search topics, like Kafka or LRU cache" aria-label="Search topics"></label>
    <label class="toggle"><input type="checkbox" id="hide"> Hide finished</label>
    <button id="expand">Expand all</button>
    <div class="swatches" role="group" aria-label="Colour theme"><button class="sw" data-p="sunset" aria-label="Sunset colours" title="Sunset"></button><button class="sw" data-p="ocean" aria-label="Ocean colours" title="Ocean"></button><button class="sw" data-p="aurora" aria-label="Aurora colours" title="Aurora"></button><button class="sw" data-p="lime" aria-label="Lime colours" title="Lime"></button></div>
    <button id="reset" class="quiet danger">Clear my ticks</button>
  </div>
  <div class="note" id="confirmBox" hidden><span>Clear all of your ticks? This can't be undone.</span><button id="yesReset" class="danger">Clear my ticks</button><button id="noReset">Keep them</button></div>
  <div class="status" id="status">Loading saved progress…</div>

  <main id="phases"></main>
</div>
"""

tail = r"""
const CFG = {region: "__REGION__", clientId: "__CLIENT_ID__"};
let mine = {}, people = [], me = null, myName = "", viewing = null;
const personDone = id => id === me ? mine : ((people.find(p => p.id === id) || {}).done || {});
const shown = () => (viewing && viewing !== me) ? personDone(viewing) : mine;
const readOnly = () => !!(viewing && viewing !== me);
const countFor = (d, pid) => ALL.filter(x => (!pid || x.pid === pid) && d[x.id]).length;
const status = (m, warn) => { const s = $("status"); s.textContent = m; s.style.color = warn ? "var(--warn)" : ""; };
const COLORS = ["#2563EB","#0D9488","#D97706","#DB2777","#7C3AED","#059669","#DC2626","#0891B2"];
const colorFor = id => { let h = 0; for (const ch of id || "") h = (h * 31 + ch.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
const initials = n => (n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join("");

__FUNCS__

function renderPeople(){
  const list = people.filter(p => p.id !== me).map(p => ({id: p.id, name: p.name}));
  list.push({id: me, name: myName});
  list.sort((a, b) => countFor(personDone(b.id)) - countFor(personDone(a.id)));
  const cur = viewing || me, box = $("people"); box.textContent = "";
  list.forEach(p => {
    const pct = Math.round(100 * countFor(personDone(p.id)) / TOTAL);
    const row = document.createElement("div"); row.className = "person" + (cur === p.id ? " active" : "");
    const av = document.createElement("div"); av.className = "av"; av.style.background = colorFor(p.id); av.textContent = initials(p.name);
    const nm = document.createElement("div"); nm.className = "nm"; nm.textContent = p.id === me ? "You" : (p.name || "Someone");
    const meta = document.createElement("div"); meta.className = "meta";
    const bar = document.createElement("div"); bar.className = "bar"; const bi = document.createElement("i"); bi.style.width = pct + "%"; bar.appendChild(bi);
    const pt = document.createElement("span"); pt.textContent = pct + "%";
    meta.append(bar, pt);
    const btn = document.createElement("button"); btn.className = "quiet";
    btn.textContent = cur === p.id ? "Showing" : "View"; btn.disabled = cur === p.id;
    btn.addEventListener("click", () => { viewing = p.id === me ? null : p.id; render(); window.scrollTo({top: 0, behavior: "smooth"}); });
    row.append(av, nm, btn, meta); box.appendChild(row);
  });
  $("groupCount").textContent = list.length === 1 ? "Just you so far" : list.length + " people";
  const other = viewing && viewing !== me, who = other ? ((people.find(p => p.id === viewing) || {}).name || "A friend") : "";
  $("viewing").textContent = other ? who + "'s progress" : "Your progress";
  $("otherBanner").hidden = !other;
  $("otherText").textContent = other ? "You're looking at " + who + "'s ticks. Only they can change them." : "";
}

const today = () => new Date().toISOString().slice(0, 10);
function toggle(id, on){ if (readOnly()) return; if (on) mine[id] = today(); else delete mine[id]; render(); save(); }
function setPhase(pid, on){ if (readOnly()) return; ALL.filter(x => x.pid === pid).forEach(x => { if (on) { if (!mine[x.id]) mine[x.id] = today(); } else delete mine[x.id]; }); render(); save(); }

/* ---------- Cognito sign-in ---------- */
const AUTH_KEY = "sdt-auth";
let auth = null, pendingEmail = "", pendingPw = "";
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch { auth = null; }
const keepAuth = () => { try { auth ? localStorage.setItem(AUTH_KEY, JSON.stringify(auth)) : localStorage.removeItem(AUTH_KEY); } catch {} };
const claims = t => { try { return JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))))); } catch { return {}; } };

function friendly(j){
  const t = (j.__type || "").split("#").pop(), m = j.message || "";
  if (t === "NotAuthorizedException" || t === "UserNotFoundException") return "That email and password don't match. Try again or create an account.";
  if (t === "UsernameExistsException") return "There's already an account with this email. Sign in instead.";
  if (t === "UserLambdaValidationException") return m.replace(/^PreSignUp failed with error\s*/i, "").replace(/\.+$/, "") + ".";
  if (t === "CodeMismatchException") return "That verification code isn't right. Check the latest email.";
  if (t === "ExpiredCodeException") return "That code has expired. Send a new one.";
  if (t === "InvalidPasswordException") return "Use at least 8 characters, with a lowercase letter and a number.";
  if (t === "LimitExceededException" || t === "TooManyRequestsException") return "Too many tries. Wait a few minutes and try again.";
  if (t === "InvalidParameterException") return m || "Check the details and try again.";
  return m || "Something went wrong. Try again.";
}
async function cognito(action, body){
  const r = await fetch("https://cognito-idp." + CFG.region + ".amazonaws.com/", {
    method: "POST", headers: {"Content-Type": "application/x-amz-json-1.1", "X-Amz-Target": "AWSCognitoIdentityProviderService." + action},
    body: JSON.stringify(body)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(friendly(j)); e.type = (j.__type || "").split("#").pop(); throw e; }
  return j;
}
function storeTokens(res, refresh){
  auth = {id: res.IdToken, refresh: res.RefreshToken || refresh, exp: Date.now() + (res.ExpiresIn || 3600) * 1000};
  keepAuth();
}
async function idToken(){
  if (!auth) throw new Error("signed-out");
  if (Date.now() < auth.exp - 60000) return auth.id;
  try {
    const j = await cognito("InitiateAuth", {AuthFlow: "REFRESH_TOKEN_AUTH", ClientId: CFG.clientId, AuthParameters: {REFRESH_TOKEN: auth.refresh}});
    storeTokens(j.AuthenticationResult, auth.refresh); return auth.id;
  } catch { signOut("Your session ended. Sign in again."); throw new Error("signed-out"); }
}
async function signIn(email, pw){
  const j = await cognito("InitiateAuth", {AuthFlow: "USER_PASSWORD_AUTH", ClientId: CFG.clientId, AuthParameters: {USERNAME: email, PASSWORD: pw}});
  storeTokens(j.AuthenticationResult); startApp();
}
function signOut(msg){ auth = null; keepAuth(); mine = {}; people = []; me = null; viewing = null; clearInterval(pollTimer); showAuth("in"); $("authErr").textContent = msg || ""; }

function showAuth(which){
  $("app").hidden = true; $("auth").hidden = false; $("authErr").textContent = "";
  $("fIn").hidden = which !== "in"; $("fUp").hidden = which !== "up"; $("fCode").hidden = which !== "code";
  $("tabIn").classList.toggle("on", which === "in"); $("tabUp").classList.toggle("on", which === "up");
  document.querySelector(".tabs").hidden = which === "code";
}
async function busy(form, fn){
  const b = form.querySelector(".primary"), label = b.textContent; b.disabled = true; b.textContent = "Please wait…"; $("authErr").textContent = "";
  try { await fn(); } catch (e) { $("authErr").textContent = e.message; } finally { b.disabled = false; b.textContent = label; }
}
$("tabIn").addEventListener("click", () => showAuth("in"));
$("tabUp").addEventListener("click", () => showAuth("up"));
$("fIn").addEventListener("submit", e => { e.preventDefault(); const email = $("inEmail").value.trim().toLowerCase(), pw = $("inPw").value;
  busy($("fIn"), async () => { try { await signIn(email, pw); } catch (err) {
    if (err.type === "UserNotConfirmedException") { pendingEmail = email; pendingPw = pw; await cognito("ResendConfirmationCode", {ClientId: CFG.clientId, Username: email}); $("codeEmail").textContent = email; showAuth("code"); return; }
    throw err; } }); });
$("fUp").addEventListener("submit", e => { e.preventDefault();
  const name = $("upName").value.trim(), email = $("upEmail").value.trim().toLowerCase(), pw = $("upPw").value, code = $("upCode").value.trim();
  busy($("fUp"), async () => {
    await cognito("SignUp", {ClientId: CFG.clientId, Username: email, Password: pw, UserAttributes: [{Name: "email", Value: email}, {Name: "name", Value: name}], ClientMetadata: {inviteCode: code}});
    pendingEmail = email; pendingPw = pw; $("codeEmail").textContent = email; showAuth("code"); }); });
$("fCode").addEventListener("submit", e => { e.preventDefault(); const code = $("cfCode").value.trim();
  busy($("fCode"), async () => { await cognito("ConfirmSignUp", {ClientId: CFG.clientId, Username: pendingEmail, ConfirmationCode: code});
    if (pendingPw) await signIn(pendingEmail, pendingPw); else showAuth("in"); }); });
$("resend").addEventListener("click", async () => { try { await cognito("ResendConfirmationCode", {ClientId: CFG.clientId, Username: pendingEmail}); $("authErr").textContent = "A new code is on its way."; } catch (e) { $("authErr").textContent = e.message; } });
$("signOut").addEventListener("click", () => signOut());

/* ---------- progress API ---------- */
async function api(method, body){
  const t = await idToken();
  const r = await fetch("/api/progress", {method, headers: {Authorization: "Bearer " + t, "Content-Type": "application/json"}, body: body ? JSON.stringify(body) : undefined});
  if (r.status === 401) { signOut("Your session ended. Sign in again."); throw new Error("signed-out"); }
  if (!r.ok) throw new Error("http " + r.status);
  return r.json();
}
let timer = null, saving = false, again = false, dirty = false, pollTimer = null;
function save(){ dirty = true; clearTimeout(timer); timer = setTimeout(flush, 700); }
async function flush(){
  if (saving) { again = true; return; }
  saving = true; again = false;
  try { await api("PUT", {done: mine}); if (!again) dirty = false; status("Saved at " + new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})); }
  catch (e) { if (e.message !== "signed-out") status("Couldn't save just now. Your ticks will save with your next change.", true); }
  saving = false; if (again) flush();
}
async function load(first){
  try {
    const j = await api("GET");
    people = j.people || [];
    if (!dirty && !saving) { const m = people.find(p => p.id === me); mine = m ? {...m.done} : {}; }
    render();
    if (first) status(Object.keys(mine).length ? "Progress loaded. Ticks save automatically." : "Nothing ticked yet. Ticks save automatically.");
  } catch (e) { if (e.message !== "signed-out") status("Can't reach saved progress right now. Check your connection.", true); }
}
function startApp(){
  const c = claims(auth.id); me = c.sub; myName = c.name || (c.email || "").split("@")[0];
  $("auth").hidden = true; $("app").hidden = false;
  render(); load(true);
  clearInterval(pollTimer); pollTimer = setInterval(() => { if (!document.hidden && !dirty) load(false); }, 60000);
}

build();
$("q").addEventListener("input", render);
$("hide").addEventListener("change", render);
$("expand").addEventListener("click", () => { const ds = [...document.querySelectorAll("details.phase")], open = ds.some(d => !d.open); ds.forEach(d => d.open = open); $("expand").textContent = open ? "Collapse all" : "Expand all"; });
$("reset").addEventListener("click", () => { if (!readOnly()) $("confirmBox").hidden = false; });
$("noReset").addEventListener("click", () => $("confirmBox").hidden = true);
$("yesReset").addEventListener("click", () => { mine = {}; $("confirmBox").hidden = true; render(); save(); });
$("backMine").addEventListener("click", () => { viewing = null; render(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && auth && !dirty) load(false); });
if (auth && auth.refresh) startApp(); else showAuth("in");
"""

html = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        "<title>System Design Prep Tracker</title>"
        '<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">'
        + style + extra_css + "</style></head><body>" + body + "<script>\n" + plan
        + tail.replace("__FUNCS__", funcs).replace("__REGION__", region).replace("__CLIENT_ID__", client_id)
        + "</script></body></html>")
io.open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(html)
print("wrote index.html", len(html))
