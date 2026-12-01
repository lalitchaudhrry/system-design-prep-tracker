const pptxgen = require("pptxgenjs");
const { applyTheme } = require("C:/Users/Dell/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/local-agent-mode-sessions/skills-plugin/e951e1c7-d943-4113-90ac-c90adcf2da09/b4325012-5abf-4918-9891-1bc8c685a048/skills/pptx/scripts/apply_theme.js");

const OUT = process.argv[2] || "deck.pptx";

const THEME = {
  name: "Blueprint",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0B1220", lt1: "FFFFFF", dk2: "1E293B", lt2: "F1F5F9",
    accent1: "F59E0B", accent2: "0EA5E9", accent3: "10B981",
    accent4: "8B5CF6", accent5: "F43F5E", accent6: "64748B",
    hlink: "0EA5E9", folHlink: "8B5CF6",
  },
};
const K = THEME.colors;
const NAVY = K.dk1, INK = "334155", MUTED = "64748B", CARD = "F1F5F9", WHITE = "FFFFFF";
const AMBER = K.accent1, SKY = K.accent2, GREEN = K.accent3, VIOLET = K.accent4, ROSE = K.accent5, SLATE = K.accent6;
const ACC = [AMBER, SKY, GREEN, VIOLET, ROSE, SLATE, "14B8A6"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.title = "System Design Roadmap for SDE Jobs in India";
pres.author = "Roadmap";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "DARK_TITLE",
  background: { color: NAVY },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 1.7, w: 7.6, h: 2.1, fontSize: 40, bold: true, color: WHITE, fontFace: THEME.headFontFace, valign: "bottom", margin: 0, align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.0, w: 7.4, h: 2.0, fontSize: 16, color: "CBD5E1", valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "SECTION",
  background: { color: NAVY },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 3.2, w: 11.7, h: 1.0, fontSize: 40, bold: true, color: WHITE, fontFace: THEME.headFontFace, valign: "middle", margin: 0, align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.3, w: 11.7, h: 1.2, fontSize: 18, color: "CBD5E1", valign: "top", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 12.3, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: "94A3B8", align: "right" },
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: WHITE },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.8, fontSize: 30, bold: true, color: NAVY, fontFace: THEME.headFontFace, valign: "middle", margin: 0, align: "left" }, text: "" } },
    { text: { text: "System Design → AI Roadmap  ·  SDE jobs in India", options: { x: 0.6, y: 7.0, w: 8, h: 0.3, fontSize: 10, color: "94A3B8", margin: 0 } } },
  ],
  slideNumber: { x: 12.3, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: "94A3B8", align: "right" },
});

// ---------- Helpers ----------
let curSection = "";
function section(t) { curSection = t; pres.addSection({ title: t }); }
function content(title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: curSection });
  s.addText(title, { placeholder: "title" });
  if (NOTES[title]) s.addNotes(NOTES[title]);
  return s;
}
function runs(items, size, color, opts = {}) {
  const out = [];
  items.forEach((it, i) => {
    const last = i === items.length - 1;
    const [a, b] = it.includes("|") ? it.split("|") : [null, it];
    const para = { bullet: opts.bullet === false ? false : { indent: 14 }, paraSpaceAfter: opts.gap ?? 7 };
    if (opts.bullet === false) delete para.bullet;
    if (a) {
      out.push({ text: a, options: { ...para, bold: true, color: opts.labelColor || NAVY, fontSize: size } });
      out.push({ text: b, options: { color, fontSize: size, breakLine: !last } });
    } else {
      out.push({ text: b, options: { ...para, color, fontSize: size, breakLine: !last } });
    }
  });
  return out;
}
function badge(s, x, y, d, label, fill, size = 12) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
  s.addText(label, { x, y, w: d, h: d, fontSize: size, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, isTextBox: true });
}
function card(s, o) {
  let { x, y, w, h, title, body, accent = AMBER, badgeText, fill = CARD, titleSize = 15, bodySize = 12, bullet = true, titleColor = NAVY, bodyColor = INK } = o;
  bodySize = Math.round(bodySize * 1.25); titleSize += 1;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, rectRadius: 0.08 });
  let tx = x + 0.2;
  if (badgeText !== undefined) { badge(s, x + 0.2, y + 0.2, 0.46, badgeText, accent, badgeText.length > 2 ? 9 : 12); tx = x + 0.8; }
  if (title) s.addText(title, { x: tx, y: y + 0.18, w: x + w - tx - 0.15, h: 0.5, fontSize: titleSize, bold: true, color: titleColor, valign: "middle", margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  if (body) {
    const by = title ? y + 0.78 : y + 0.2;
    s.addText(Array.isArray(body) ? runs(body, bodySize, bodyColor, { bullet }) : body,
      { x: x + 0.2, y: by, w: w - 0.4, h: y + h - by - 0.12, fontSize: bodySize, color: bodyColor, valign: "top", margin: 0, isTextBox: true });
  }
}
function table(s, rows, o) {
  let { x, y, w, colW, fontSize = 12, headFill = NAVY, rowH } = o; fontSize = Math.round(fontSize * 1.2);
  const data = rows.map((r, ri) => r.map((c, ci) => ({
    text: c,
    options: ri === 0
      ? { bold: true, color: WHITE, fill: { color: headFill }, fontSize: fontSize, valign: "middle" }
      : { color: ci === 0 ? NAVY : INK, bold: ci === 0, fill: { color: ri % 2 ? WHITE : "F8FAFC" }, fontSize, valign: "middle" },
  })));
  s.addTable(data, { x, y, w, colW, border: { type: "solid", pt: 0.75, color: "E2E8F0" }, margin: [4, 6, 4, 6], fontFace: THEME.bodyFontFace, rowH });
}
function arrow(s, x1, y1, x2, y2, color = SLATE) {
  s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1) || 0.001, h: Math.abs(y2 - y1) || 0.001, flipH: x2 < x1, flipV: y2 < y1, line: { color, width: 1.75, endArrowType: "triangle" } });
}
function node(s, x, y, w, h, label, fill, color = WHITE, size = 13) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, rectRadius: 0.08 });
  s.addText(label, { x, y, w, h, fontSize: size, bold: true, color, align: "center", valign: "middle", margin: 2, isTextBox: true });
}
function divider(num, title, sub) {
  section(title);
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: curSection });
  s.addText(num, { x: 0.8, y: 1.4, w: 4, h: 1.6, fontSize: 88, bold: true, color: AMBER, fontFace: THEME.headFontFace, margin: 0, isTextBox: true });
  s.addText(title, { placeholder: "title" });
  s.addText(sub, { placeholder: "body" });
  if (NOTES[title]) s.addNotes(NOTES[title]);
  return s;
}


const NOTES = {
  "System Design Mastery Roadmap": "Welcome. This deck is a complete, ordered plan for system-design interviews in India — from service companies to Big Tech — followed by a path into Python, ML, GenAI and agentic AI. Use it as a 6-month study guide plus a 7–8 month AI track.",
  "Agenda": "Nine parts. Phases 0–5 build the knowledge in order; part 06 turns it into interview performance; part 07 collects the most-asked questions; part 08 is the AI track that reuses everything learned here.",
  "What Indian companies actually test": "The format changes a lot by company type. Service companies mostly probe fundamentals and your project; Indian product companies love a machine-coding round; Big Tech adds dedicated HLD rounds, usually from SDE-2 / L4. Target your prep to the companies you are applying to.",
  "What is expected at your experience level": "The bar rises with experience. Freshers win with clean OOP and LLD; SDE-2 candidates must run a full HLD round with numbers; seniors are expected to lead the discussion and talk about cost, failures and migrations.",
  "Where system design fits in your interview prep": "System design is one part of the interview loop. DSA still dominates early rounds, especially for freshers and Big Tech. These splits are suggested starting points — adjust them to the rounds your target companies actually run.",
  "The 24-week roadmap at a glance": "Budget about 1.5–2 hours on weekdays and 4–5 hours on weekends. LLD runs in parallel from week 6 because machine coding needs repetition. The AI track starts in month 7 and reuses the same design skills.",
  "Phase 0 · Foundations": "Three weeks of revision. Most HLD answers rest on networking, OS and database basics — weak foundations show up quickly when an interviewer asks 'why?'.",
  "Foundations: four pillars to revise first": "Revise these from your college notes or a crash course. Be able to explain each in two minutes: TCP vs UDP, the life of an HTTPS request, process vs thread, indexing and ACID, and SOLID with a code example.",
  "Numbers every engineer should know": "Memorise orders of magnitude, not exact values. In interviews, round aggressively: a day is about 10^5 seconds, so 1 million requests a day is about 12 per second. Always state your assumptions out loud.",
  "Phase 1 · Building blocks": "Four weeks on the components that appear in almost every design. For each one, learn what problem it solves, how it fails, and one or two real products that implement it.",
  "The core building blocks": "Treat these as Lego bricks. In an interview you should be able to place each one on the diagram and justify it in one sentence — and name its trade-off.",
  "Deep dive: caching — the most asked building block": "Caching appears in nearly every HLD answer. Know cache-aside cold, know why we delete instead of update the cache key, and be ready to code an LRU cache — it is also a classic LLD and DSA question.",
  "API design and communication patterns": "Interviewers expect you to write 3–5 clean endpoints early in the round. Default to REST for clients and gRPC between services, and reach for WebSockets only when you truly need server push.",
  "Phase 2 · The data layer": "Three weeks on storage. Most trade-offs in an HLD round — consistency, latency, cost — are really decisions about how and where data is stored.",
  "Choosing the right database": "Pick the database from the access pattern. Say the read/write ratio, the shape of queries and the consistency need first, then name the database type, then an example product.",
  "Scaling a database step by step": "Never jump straight to sharding. Show the interviewer the progression: tune and cache first, add replicas for reads, partition, and shard only when one machine cannot hold the writes or the data.",
  "Phase 3 · Distributed systems": "This is where senior interviews are decided. Focus on understanding, not memorising — be able to apply each concept to a concrete design.",
  "Distributed-systems concepts to master": "Pick one real system for each concept: Cassandra for tunable consistency, etcd for Raft, Kafka for at-least-once delivery, Twitter Snowflake for IDs. Real examples make answers credible.",
  "Reliability, microservices and observability": "Good designs plan for failure. Mention timeouts, retries with jitter and circuit breakers whenever services call each other, and close every HLD answer with how you would monitor it.",
  "Cloud and security basics interviewers expect": "You do not need certifications, but you should map each box on your diagram to a real managed service and explain how users are authenticated and data is protected. Security questions often come at the end of an HLD round.",
  "Phase 4 · Low-level design": "LLD runs in parallel from week 6. It is the deciding round at many Indian product companies and the main design round for freshers.",
  "LLD: what to learn": "Learn patterns by solving problems, not by memorising definitions. For every pattern, write one small example in your main language and know one LLD problem where it fits naturally.",
  "Cracking the machine-coding round": "A working, readable solution beats a clever unfinished one. Clarify first, model the classes, get the core flow running, then show extensibility. Practise with a 90-minute timer.",
  "Phase 5 · High-level design": "Seven weeks of case studies. Use the same framework every time so it becomes automatic under interview pressure.",
  "A 7-step framework for any 45-minute HLD round": "Watch the clock: about 15 minutes for requirements, estimates, APIs and data, 10 for the diagram, the rest for depth and trade-offs. Running out of time before the deep dive is the most common failure.",
  "Worked example: design a URL shortener (bit.ly)": "This is the classic warm-up. Notice how each decision is backed by the estimate: read-heavy traffic means caching; huge key space means base62 codes; collision risk means a key-generation service.",
  "Worked example 2: design a chat system (WhatsApp)": "A harder example. The key ideas are persistent WebSocket connections, a registry of which server holds each user, a durable queue between services, and a message store partitioned by conversation. Offline users get push notifications.",
  "HLD case-study ladder: practise in this order": "Do these in order. Each level reuses ideas from the one before — the rate limiter and ID generator appear inside many advanced designs. Aim for 20–25 problems before interviews.",
  "Indian-scale systems interviewers love to discuss": "Indian interviewers like local examples. Using Hotstar's IPL spikes or Tatkal booking to explain thundering herds and flash-sale inventory shows real-world understanding.",
  "Practice, resources and mocks": "The last four weeks turn knowledge into performance: timed mocks, revision of weak areas and applying to jobs.",
  "Best resources (free and paid)": "Do not try to use everything. One book (DDIA or Alex Xu), one video channel and the system-design-primer are enough. Engineering blogs are the best source of real-world depth.",
  "Weekly routine and the 'am I ready?' checklist": "Consistency matters more than intensity. Follow this weekly loop for the full plan, and use the checklist to decide when to start applying.",
  "Most-asked interview questions": "This section collects questions that candidates commonly report. Lists change over time, so treat them as practice material, not as a guarantee.",
  "Top conceptual questions (rapid-fire round)": "These often come as short follow-ups during HLD rounds or as standalone questions in service-company interviews. Prepare a crisp 60-second answer with one example for each.",
  "HLD questions frequently reported by company": "Companies tend to ask about systems close to their own business — payments at fintechs, delivery at food apps, collaboration at Google and Atlassian. Practise these first for your target companies.",
  "LLD / machine-coding questions asked again and again": "These 16 cover most machine-coding rounds. Solve each one end-to-end with a runnable demo; the pattern hint shows the most natural design choice.",
  "Model answers to five classic trade-off questions": "Notice the structure of each answer: the mechanism, then the cost or trade-off. Interviewers reward naming the downside of your own choice.",
  "Next: Python, ML, AI and Agentic AI": "Once system design is solid, the AI track builds on it. Production AI systems are distributed systems with models inside — queues, caches, rate limits and monitoring all carry over.",
  "The AI-engineer roadmap": "Seven stages over roughly 8 months. Python and maths are the foundation; skipping them limits how far you can go with models later.",
  "Python for AI engineering: what to learn": "Spend about six weeks here. Core Python first, then the intermediate features that real codebases use, then the data and AI libraries. Build small things every week rather than only watching courses.",
  "Stage 1–4: Python, maths, ML and deep learning": "Classical ML still matters in interviews and in many jobs. Learn to train, evaluate and explain a model before jumping to LLMs.",
  "Stage 5–7: GenAI, agentic AI and AI system design": "This is where most new AI-engineer roles in India are. Focus on RAG, tool calling and evaluation, and practise designing AI systems the same way you practised HLD.",
  "Portfolio projects that get you shortlisted": "Six projects that grow in difficulty. Each should be deployed, have a README with an architecture diagram, and be explainable in an interview. The last one combines AI with your system-design skills.",
  "Most-asked ML, GenAI and agent interview questions": "Prepare short answers with one example each. For design questions, use the same 7-step HLD framework from earlier in the deck.",
  "Backend internals: what happens inside one server": "HLD boxes hide what happens inside each server. Interviewers at product companies probe this: why p99 latency spikes, why a service stalls under load. The usual suspects are connection-pool exhaustion, a saturated thread pool, or garbage-collection pauses.",
  "Messaging internals: how Kafka really works": "Kafka appears in most modern designs. Know that ordering is only guaranteed within a partition, that a consumer group reads each partition with exactly one consumer, and that committing offsets after processing gives at-least-once delivery — so consumers must be idempotent.",
  "Database internals: inside PostgreSQL and friends": "These internals explain database behaviour you see in production: why long transactions bloat tables (MVCC), how crash recovery and replication work (WAL), and why some databases favour writes (LSM) and others reads (B-tree). Isolation levels come up in payment and booking designs.",
  "Production engineering: running systems for real": "Senior interviews end with 'how would you run this in production?'. Cover the four golden signals, how you would deploy safely, what happens when a region fails, and how you would prepare for a known spike like a sale or an IPL final.",
  "Capstone project: one real distributed application": "This project connects theory to real engineering. Build a small order-processing system with separate services, a database, a cache and Kafka, then deploy and load-test it. It gives you real numbers and real stories for interviews.",
  "Capstone: build it in five milestones": "Each milestone adds one system-design idea and keeps the app working. Start in week 15 alongside HLD case studies and finish by week 24. If you prefer Python, FastAPI plus the same infrastructure teaches the same lessons.",
  "Consistency beats intensity": "Close with action: this week, revise networking basics, code an LRU cache and design a URL shortener on paper. Two focused hours a day for six months is enough.",
};

// =================== SLIDES ===================
section("Introduction");

// 1. Title
{
  const s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: curSection });
  s.addText("System Design Mastery Roadmap", { placeholder: "title" });
  s.addNotes(NOTES["System Design Mastery Roadmap"]);
  s.addText([
    { text: "What to learn, in what order, and how to practise — for SDE roles in India at service and product companies: Google, Amazon, Microsoft, Flipkart, HCLTech, Infosys, TCS and more.", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "Next stop: Python → ML → GenAI → Agentic AI", options: { color: AMBER, bold: true } },
  ], { placeholder: "body" });
  // architecture motif
  const nx = 9.2;
  node(s, nx + 1.15, 0.9, 1.6, 0.6, "Clients", SKY);
  node(s, nx + 1.15, 2.0, 1.6, 0.6, "Load Balancer", AMBER, NAVY);
  node(s, nx, 3.1, 1.5, 0.6, "Service A", "1E3A5F");
  node(s, nx + 2.3, 3.1, 1.5, 0.6, "Service B", "1E3A5F");
  node(s, nx, 4.25, 1.5, 0.6, "Cache", GREEN);
  node(s, nx + 2.3, 4.25, 1.5, 0.6, "Queue", VIOLET);
  node(s, nx + 1.15, 5.4, 1.6, 0.6, "Database", ROSE);
  arrow(s, nx + 1.95, 1.5, nx + 1.95, 2.0, "94A3B8");
  arrow(s, nx + 1.6, 2.6, nx + 0.75, 3.1, "94A3B8");
  arrow(s, nx + 2.3, 2.6, nx + 3.05, 3.1, "94A3B8");
  arrow(s, nx + 0.75, 3.7, nx + 0.75, 4.25, "94A3B8");
  arrow(s, nx + 3.05, 3.7, nx + 3.05, 4.25, "94A3B8");
  arrow(s, nx + 0.75, 4.85, nx + 1.5, 5.4, "94A3B8");
  arrow(s, nx + 3.05, 4.85, nx + 2.4, 5.4, "94A3B8");
}

// Agenda
{
  const s = content("Agenda");
  const ag = [
    ["00", "Foundations", "Networking, OS, DBMS, OOP"], ["01", "Building blocks", "Caches, APIs, backend and Kafka internals"], ["02", "The data layer", "SQL vs NoSQL, sharding, DB internals"],
    ["03", "Distributed systems", "CAP, cloud, security, production"], ["04", "Low-level design", "SOLID, patterns, machine coding"], ["05", "High-level design", "7-step framework + worked examples"],
    ["06", "Practice plan", "Capstone project, resources, routine"], ["07", "Top questions", "Concepts, HLD, LLD, model answers"], ["08", "AI track", "Python → ML → GenAI → Agentic AI"],
  ];
  ag.forEach((a, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.45 + Math.floor(i / 3) * 1.8;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.9, h: 1.6, fill: { color: i === 8 ? NAVY : CARD }, line: { type: "none" }, rectRadius: 0.08 });
    s.addText(a[0], { x: x + 0.25, y: y + 0.25, w: 1.0, h: 0.8, fontSize: 32, bold: true, color: i === 8 ? AMBER : "B45309", margin: 0, isTextBox: true, fontFace: THEME.headFontFace, valign: "top" });
    s.addText(a[1], { x: x + 1.3, y: y + 0.28, w: 2.45, h: 0.45, fontSize: 18, bold: true, color: i === 8 ? WHITE : NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(a[2], { x: x + 1.3, y: y + 0.78, w: 2.45, h: 0.7, fontSize: 14, color: i === 8 ? "CBD5E1" : INK, margin: 0, isTextBox: true, valign: "top" });
  });
}

// 2. Why it matters — company tiers
{
  const s = content("What Indian companies actually test");
  table(s, [
    ["Company tier", "Examples", "Design rounds you will see", "What they look for"],
    ["Service-based", "TCS, Infosys, HCLTech, Wipro, Cognizant, Accenture, Tech Mahindra", "Freshers: usually no dedicated round — tech interview asks OOP, DBMS, basic architecture. Specialist tracks (e.g., TCS Digital, Infosys SP / DSE) go deeper", "OOP + SOLID, SQL, REST APIs, monolith vs microservices, cloud basics, your project's design"],
    ["Indian product / unicorns", "Flipkart, Swiggy, Zomato, PhonePe, Razorpay, CRED, Meesho, Zerodha", "Machine-coding round (LLD, 90–120 min) + HLD from SDE-2 onwards", "Clean, extensible, runnable code; design patterns; handling Indian-scale traffic spikes"],
    ["Big Tech / FAANG-tier", "Google, Amazon, Microsoft, Meta, Uber, Atlassian, Adobe, Salesforce", "1–2 HLD rounds + an LLD / OOD round (HLD mostly from SDE-2 / L4). Amazon blends in Leadership Principles", "Structured approach, trade-offs, back-of-envelope maths, depth on 1–2 components"],
    ["GCCs (global capability centres)", "Walmart Global Tech, Goldman Sachs, JPMorgan, Target, Intuit", "LLD + HLD, similar to product companies", "Domain systems — payments, inventory, risk, reporting"],
  ], { x: 0.6, y: 1.45, w: 12.1, colW: [2.0, 2.9, 3.8, 3.4], fontSize: 12.5, rowH: [0.5, 1.2, 1.0, 1.0, 0.9] });
  s.addText("Bottom line: LLD (object-oriented design) gets you through service and SDE-1 interviews; HLD (distributed systems) is what separates SDE-2+ offers at product companies and Big Tech.",
    { x: 0.6, y: 6.3, w: 12.1, h: 0.55, fontSize: 14, italic: true, color: NAVY, margin: 0, isTextBox: true });
}

// 3. Expectations by level
{
  const s = content("What is expected at your experience level");
  const cols = [
    { t: "Fresher / SDE-1", sub: "0–2 years", c: SKY, b: ["OOP, SOLID and 5–6 design patterns", "LLD: parking lot, LRU cache, Splitwise", "DBMS: normalisation, indexes, transactions", "Explain the design of your own project", "May get one simple HLD (URL shortener)"] },
    { t: "SDE-2", sub: "2–5 years", c: AMBER, b: ["Full 45–60 min HLD round", "Machine coding / LLD with patterns", "Caching, queues, sharding, replication", "Capacity estimation and API design", "Defend trade-offs with numbers"] },
    { t: "Senior / SDE-3+", sub: "5+ years", c: VIOLET, b: ["1–2 HLD rounds — you drive the discussion", "Multi-region, consistency, failure modes", "Cost, observability, migration plans", "Design reviews and mentoring stories", "Ambiguous, open-ended problems"] },
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.5, w: 3.9, h: 5.2, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    badge(s, x + 0.25, 1.75, 0.7, String(i + 1), c.c, 20);
    s.addText(c.t, { x: x + 1.1, y: 1.72, w: 2.7, h: 0.45, fontSize: 20, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(c.sub, { x: x + 1.1, y: 2.15, w: 2.7, h: 0.35, fontSize: 13, color: MUTED, margin: 0, isTextBox: true });
    s.addText(runs(c.b, 16, INK, { gap: 12 }), { x: x + 0.25, y: 2.8, w: 3.4, h: 3.7, valign: "top", margin: 0, isTextBox: true });
  });
}

// Where system design fits
{
  const s = content("Where system design fits in your interview prep");
  const labels = ["Service-based", "Indian product (SDE-1)", "Big Tech (SDE-1 / L3)", "Product / Big Tech (SDE-2+)"];
  s.addChart(pres.charts.BAR, [
    { name: "DSA", labels, values: [40, 45, 65, 40] },
    { name: "LLD / OOP", labels, values: [20, 30, 15, 20] },
    { name: "HLD", labels, values: [5, 10, 5, 30] },
    { name: "CS basics, projects, behavioural", labels, values: [35, 15, 15, 10] },
  ], {
    x: 0.6, y: 1.4, w: 7.4, h: 5.3, barDir: "bar", barGrouping: "stacked", catAxisOrientation: "maxMin",
    chartColors: [SKY, AMBER, VIOLET, SLATE], showValue: true, dataLabelPosition: "ctr", dataLabelColor: WHITE, dataLabelFontSize: 12, dataLabelFormatCode: '0"%"', dataLabelFontFace: "+mn-lt",
    catAxisLabelColor: INK, catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valAxisMaxVal: 100, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "b", legendFontSize: 12, legendFontFace: "+mn-lt", legendColor: INK,
    showTitle: true, title: "Suggested share of prep time", titleFontSize: 14, titleColor: NAVY, titleFontFace: "+mn-lt",
  });
  card(s, { x: 8.3, y: 1.45, w: 4.4, h: 5.25, title: "DSA essentials to pair with design", badgeText: "D", accent: SKY, bodySize: 12,
    body: ["Arrays, strings, hashing", "Two pointers, sliding window, binary search", "Stacks, queues, linked lists", "Trees, BST, heaps, tries", "Graphs: BFS, DFS, topological sort, Dijkstra", "Recursion, backtracking, greedy, DP", "Practise|  LeetCode / GfG — Striver A2Z or NeetCode 150"] });
}

// 4. Roadmap overview
{
  const s = content("The 24-week roadmap at a glance");
  const ph = [
    ["0", "Foundations", "Wk 1–3", "Networking, OS, DBMS, OOP"],
    ["1", "Building blocks", "Wk 4–7", "LB, cache, APIs, Kafka, server internals"],
    ["2", "Data layer", "Wk 8–10", "SQL vs NoSQL, sharding, DB internals"],
    ["3", "Distributed systems", "Wk 11–13", "CAP, sagas, cloud, production ops"],
    ["4", "LLD", "Wk 6–16 (parallel)", "SOLID, patterns, machine coding"],
    ["5", "HLD case studies", "Wk 14–20", "25+ systems; capstone build from wk 15"],
    ["6", "Mock interviews", "Wk 21–24", "Timed mocks, revise, apply"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.95, y: 2.05, w: 11.4, h: 0, line: { color: "CBD5E1", width: 2 } });
  ph.forEach((p, i) => {
    const x = 0.6 + i * 1.75;
    badge(s, x + 0.35, 1.7, 0.7, p[0], ACC[i], 20);
    s.addText(p[1], { x, y: 2.6, w: 1.65, h: 0.65, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true, valign: "top", fontFace: THEME.headFontFace });
    s.addText(p[2], { x, y: 3.25, w: 1.65, h: 0.5, fontSize: 12, bold: true, color: ACC[i] === AMBER ? "B45309" : ACC[i], margin: 0, isTextBox: true, valign: "top" });
    s.addText(p[3], { x, y: 3.75, w: 1.65, h: 1.3, fontSize: 13, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });
  card(s, { x: 0.6, y: 5.0, w: 12.1, h: 1.75, fill: NAVY, title: "Then — months 7 to 14: the AI track", titleColor: AMBER,
    body: "Python mastery → Maths for ML → Classical ML → Deep learning → LLMs and RAG → Agentic AI → AI system design. Everything you learn in system design (queues, caching, APIs, scaling) is reused when you build production AI systems.",
    bodyColor: "E2E8F0", bodySize: 12 });
}

// ===== Phase 0
divider("00", "Phase 0 · Foundations", "Weeks 1–3 · You cannot design systems without knowing how computers talk, store and compute");
{
  const s = content("Foundations: four pillars to revise first");
  const items = [
    ["Networking", SKY, ["OSI vs TCP/IP model", "TCP vs UDP, 3-way handshake", "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)", "DNS resolution, TLS/HTTPS", "What happens when you type google.com"]],
    ["Operating systems", AMBER, ["Process vs thread, context switch", "Concurrency: locks, deadlock, semaphores", "Memory, paging, virtual memory", "I/O models: blocking, non-blocking, epoll"]],
    ["Databases (DBMS)", GREEN, ["SQL joins, normalisation (1NF–BCNF)", "Indexes: B-tree, composite, covering", "ACID, isolation levels, locking", "Query plans and slow-query tuning"]],
    ["OOP and code design", VIOLET, ["Encapsulation, inheritance, polymorphism", "SOLID, DRY, KISS, YAGNI", "Composition over inheritance", "UML class and sequence diagrams"]],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.45 + Math.floor(i / 2) * 2.7;
    card(s, { x, y, w: 5.95, h: 2.5, title: it[0], accent: it[1], badgeText: String(i + 1), body: it[2], bodySize: 12 });
  });
}
{
  const s = content("Numbers every engineer should know");
  s.addText("Approximate latencies", { x: 0.6, y: 1.4, w: 5.8, h: 0.4, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  table(s, [
    ["Operation", "≈ Time"],
    ["L1 cache reference", "0.5 ns"],
    ["Main memory (RAM) reference", "100 ns"],
    ["SSD random read", "~100 µs"],
    ["Round trip inside a datacenter", "0.5 ms"],
    ["HDD disk seek", "~10 ms"],
    ["Round trip Mumbai ↔ US East", "~200 ms"],
  ], { x: 0.6, y: 1.9, w: 5.8, colW: [4.0, 1.8], fontSize: 13 });
  s.addText("Back-of-envelope cheat sheet", { x: 6.9, y: 1.4, w: 5.8, h: 0.4, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  const stats = [["≈ 10⁵", "seconds in a day (86,400)"], ["12 QPS", "= 1 million requests / day"], ["×2–3", "peak traffic over average"], ["1.8 TB", "= 1 KB × 1M writes/day × 5 years"]];
  stats.forEach((st, i) => {
    const x = 6.9 + (i % 2) * 2.95, y = 1.9 + Math.floor(i / 2) * 1.55;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.8, h: 1.4, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    s.addText(st[0], { x: x + 0.15, y: y + 0.12, w: 2.5, h: 0.65, fontSize: 28, bold: true, color: "B45309", margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(st[1], { x: x + 0.15, y: y + 0.8, w: 2.5, h: 0.5, fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });
  s.addText("Availability: 99.9% = 8.8 h down/yr · 99.99% = 52.6 min/yr · 99.999% = 5.3 min/yr. Powers of two: 2¹⁰ ≈ KB, 2²⁰ ≈ MB, 2³⁰ ≈ GB, 2⁴⁰ ≈ TB.",
    { x: 0.6, y: 5.6, w: 12.1, h: 0.8, fontSize: 14, color: NAVY, italic: true, margin: 0, isTextBox: true });
}

// ===== Phase 1
divider("01", "Phase 1 · Building blocks", "Weeks 4–7 · The Lego bricks that every large system is assembled from");
{
  const s = content("The core building blocks");
  const b = [
    ["Load balancer", "L4 vs L7, round robin, least-connections, consistent hashing, health checks, sticky sessions"],
    ["Caching", "Client, CDN, app and DB caches; Redis vs Memcached; eviction policies; invalidation"],
    ["CDN", "Edge caching of static and video content; push vs pull CDNs; cache-control headers"],
    ["Message queue", "Async processing, decoupling, retries, DLQ; Kafka vs RabbitMQ vs SQS"],
    ["API gateway", "Routing, auth, throttling, request aggregation, TLS termination"],
    ["Rate limiter", "Token bucket, leaky bucket, fixed and sliding window counters"],
    ["Proxies", "Forward vs reverse proxy; Nginx and Envoy; service mesh basics"],
    ["Consistent hashing", "Hash ring, virtual nodes, minimal data movement on rebalancing"],
  ];
  b.forEach((it, i) => {
    const x = 0.6 + (i % 4) * 3.05, y = 1.45 + Math.floor(i / 4) * 2.7;
    card(s, { x, y, w: 2.9, h: 2.5, title: it[0], badgeText: String(i + 1), accent: ACC[i % 7], body: it[1], bodySize: 13, titleSize: 14 });
  });
}
{
  const s = content("Deep dive: caching — the most asked building block");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 3.15, title: "Write / read strategies", badgeText: "W", accent: SKY, bodySize: 12,
    body: ["Cache-aside|  app reads cache, falls back to DB", "Write-through|  write cache + DB together", "Write-back|  write cache, flush to DB later", "Write-around|  write DB, skip the cache"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 3.15, title: "Eviction policies", badgeText: "E", accent: GREEN, bodySize: 12,
    body: ["LRU|  least recently used (most common)", "LFU|  least frequently used", "FIFO and TTL-based expiry", "Know how to code an LRU: hashmap + doubly linked list"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 3.15, title: "Classic problems", badgeText: "!", accent: ROSE, bodySize: 12,
    body: ["Thundering herd / cache stampede", "Hot keys (one celebrity post)", "Stale data and invalidation", "Cache penetration — use bloom filters"] });
  // flow diagram
  node(s, 0.9, 5.15, 1.8, 0.75, "Client", SKY);
  node(s, 3.6, 5.15, 1.9, 0.75, "App server", NAVY);
  node(s, 6.6, 4.75, 2.2, 0.7, "Redis cache", GREEN);
  node(s, 6.6, 5.8, 2.2, 0.7, "Database", ROSE);
  arrow(s, 2.7, 5.52, 3.6, 5.52);
  arrow(s, 5.5, 5.4, 6.6, 5.1);
  arrow(s, 5.5, 5.65, 6.6, 6.15);
  s.addText(runs(["1. Cache hit → return in under 1 ms", "2. Miss: read DB, write result to cache with a TTL", "3. On update: write DB, delete the key"], 14, INK, { bullet: false, gap: 4 }),
    { x: 9.1, y: 4.8, w: 3.6, h: 1.8, valign: "middle", margin: 0, isTextBox: true });
}
{
  const s = content("API design and communication patterns");
  table(s, [
    ["Style", "Best for", "Watch out for"],
    ["REST (HTTP + JSON)", "Public, CRUD-style APIs; easy caching", "Over / under-fetching, chatty clients"],
    ["GraphQL", "Mobile apps needing flexible queries", "Caching is harder, N+1 queries"],
    ["gRPC (HTTP/2 + Protobuf)", "Fast service-to-service calls", "Not browser-native, binary payloads"],
    ["WebSockets", "Chat, live scores, collaboration", "Stateful connections, scaling sticky"],
    ["Server-Sent Events", "One-way live feeds, notifications", "Server → client only"],
    ["Webhooks", "Payment / third-party callbacks", "Retries, signature verification"],
  ], { x: 0.6, y: 1.45, w: 7.6, colW: [2.4, 2.7, 2.5], fontSize: 12, rowH: 0.6 });
  s.addText("Rule of thumb: REST for client-facing APIs, gRPC between internal services, WebSockets only when the server must push.", { x: 0.6, y: 5.95, w: 7.6, h: 0.7, fontSize: 14, italic: true, color: NAVY, margin: 0, isTextBox: true });
  card(s, { x: 8.5, y: 1.45, w: 4.2, h: 5.25, title: "API checklist for interviews", badgeText: "✓", accent: GREEN, bodySize: 14,
    body: ["Resource naming|  /users/{id}/orders", "Correct verbs and status codes", "Pagination|  cursor over offset at scale", "Idempotency keys|  for payments and retries", "Versioning|  /v1/ or header-based", "Auth|  OAuth 2.0, JWT, API keys", "Rate limits and quotas", "Timeouts, retries with backoff"] });
}

{
  const s = content("Backend internals: what happens inside one server");
  const cs = [
    ["Connection pooling", SKY, ["Opening a DB connection costs a TCP + TLS + auth round trip", "Reuse a small pool (HikariCP, PgBouncer)", "Pool exhausted → requests queue and time out", "Pool size ≈ what the DB can serve, not 'bigger is better'"]],
    ["Thread pools", AMBER, ["Thread-per-request (Tomcat) vs event loop (Node.js, Netty)", "Java 21 virtual threads for I/O-heavy work", "CPU-bound ≈ cores; I/O-bound needs more", "Bounded queue + rejection policy, never unbounded"]],
    ["JVM memory", GREEN, ["Heap (young / old gen), stacks, metaspace", "Set -Xms / -Xmx to fit the container limit", "Know OutOfMemoryError: heap vs metaspace", "Memory leaks: caches and listeners that never clear"]],
    ["Garbage collection", VIOLET, ["G1 is the default; ZGC / Shenandoah for low pauses", "Stop-the-world pauses show up as p99 spikes", "Read GC logs; reduce allocation churn", "Python note: reference counting + the GIL"]],
  ];
  cs.forEach((c, i) => card(s, { x: 0.6 + i * 3.05, y: 1.45, w: 2.9, h: 4.35, title: c[0], badgeText: String(i + 1), accent: c[1], body: c[2], bodySize: 11, titleSize: 14 }));
  card(s, { x: 0.6, y: 6.0, w: 12.1, h: 0.75, fill: NAVY, bodyColor: "E2E8F0", bodySize: 11,
    body: "Interview angle: 'p99 latency spikes every few minutes under load' → check GC pauses, connection-pool waits and thread-pool queue length before adding servers." });
}
{
  const s = content("Messaging internals: how Kafka really works");
  node(s, 0.6, 3.55, 1.3, 0.7, "Producer", SKY);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 2.35, y: 1.5, w: 3.15, h: 4.7, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
  s.addText("Topic: orders", { x: 2.5, y: 1.6, w: 2.9, h: 0.4, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  const rows = [[2.35, 5], [3.65, 4], [4.95, 5]];
  rows.forEach(([ry, n], p) => {
    s.addText("P" + p, { x: 2.5, y: ry, w: 0.5, h: 0.45, fontSize: 13, bold: true, color: ACC[p + 1] === AMBER ? "B45309" : ACC[p + 1], valign: "middle", margin: 0, isTextBox: true });
    for (let k = 0; k < n; k++) {
      s.addShape(pres.shapes.RECTANGLE, { x: 3.0 + k * 0.45, y: ry, w: 0.4, h: 0.45, fill: { color: WHITE }, line: { color: "CBD5E1", width: 0.75 } });
      s.addText(String(k), { x: 3.0 + k * 0.45, y: ry, w: 0.4, h: 0.45, fontSize: 12, color: INK, align: "center", valign: "middle", margin: 0, isTextBox: true });
    }
    s.addText("offsets →", { x: 3.0, y: ry + 0.47, w: 2.3, h: 0.3, fontSize: 11, color: MUTED, margin: 0, isTextBox: true });
    arrow(s, 1.9, 3.9, 2.5, ry + 0.22);
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.8, y: 1.5, w: 1.75, h: 4.7, fill: { color: "EDE9FE" }, line: { type: "none" }, rectRadius: 0.08 });
  s.addText("Consumer group", { x: 5.85, y: 1.6, w: 1.65, h: 0.4, fontSize: 12, bold: true, color: NAVY, align: "center", margin: 0, isTextBox: true });
  node(s, 5.95, 2.75, 1.45, 0.65, "Consumer 1", VIOLET);
  node(s, 5.95, 4.75, 1.45, 0.65, "Consumer 2", VIOLET);
  arrow(s, 5.3, 2.57, 5.95, 2.95); arrow(s, 5.3, 3.87, 5.95, 3.2); arrow(s, 5.3, 5.17, 5.95, 5.05);
  s.addText("Key = order_id → same partition → events for one order stay in order", { x: 0.6, y: 6.3, w: 7.0, h: 0.45, fontSize: 13, italic: true, color: NAVY, margin: 0, isTextBox: true });
  card(s, { x: 7.85, y: 1.45, w: 4.85, h: 5.3, title: "What interviewers probe", badgeText: "K", accent: VIOLET, bodySize: 11,
    body: ["Partitions|  ordered, append-only logs; order is per partition only", "Offsets|  each consumer's position; commit after processing = at-least-once", "Consumer groups|  one consumer per partition; parallelism ≤ partitions", "Acks|  acks=0 / 1 / all + min.insync.replicas for durability", "Rebalancing and consumer lag", "Exactly-once|  idempotent producer + transactions, or idempotent consumers", "Retries and a dead-letter topic"] });
}

// ===== Phase 2
divider("02", "Phase 2 · The data layer", "Weeks 8–10 · Most interview trade-offs are really data-storage trade-offs");
{
  const s = content("Choosing the right database");
  table(s, [
    ["Type", "Examples", "Use when"],
    ["Relational (SQL)", "PostgreSQL, MySQL", "Strong consistency, joins, transactions — payments, orders"],
    ["Key-value", "Redis, DynamoDB", "Simple lookups at huge scale — sessions, carts, counters"],
    ["Document", "MongoDB, Couchbase", "Flexible schema — catalogues, user profiles, CMS"],
    ["Wide-column", "Cassandra, HBase, Bigtable", "Write-heavy time-ordered data — chat messages, feeds, IoT"],
    ["Search", "Elasticsearch, OpenSearch", "Full-text search, autocomplete, log analytics"],
    ["Graph", "Neo4j, Neptune", "Relationships — social graphs, fraud rings, recommendations"],
    ["Time-series / OLAP", "InfluxDB, ClickHouse, BigQuery", "Metrics, analytics dashboards"],
    ["Blob / object", "S3, GCS, Azure Blob", "Images, videos, backups"],
  ], { x: 0.6, y: 1.45, w: 12.1, colW: [2.4, 3.3, 6.4], fontSize: 13, rowH: 0.5 });
  s.addText("Interview tip: always justify the choice with the access pattern (read/write ratio, query shape, consistency need), not with popularity.",
    { x: 0.6, y: 6.25, w: 12.1, h: 0.55, fontSize: 14, italic: true, color: NAVY, margin: 0, isTextBox: true });
}
{
  const s = content("Scaling a database step by step");
  const steps = [["Single DB", "Vertical scaling: bigger machine", SLATE], ["Indexes + cache", "Fix slow queries, add Redis", GREEN], ["Read replicas", "Leader–follower replication", SKY], ["Partition", "Split by feature / table", AMBER], ["Shard", "Horizontal split by key", VIOLET], ["Multi-region", "Geo-replication, failover", ROSE]];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 2.05;
    node(s, x, 1.55, 1.75, 0.8, st[0], st[2], st[2] === AMBER ? NAVY : WHITE, 14);
    s.addText(st[1], { x, y: 2.45, w: 1.75, h: 0.7, fontSize: 12, color: INK, align: "center", margin: 0, isTextBox: true, valign: "top" });
    if (i < steps.length - 1) arrow(s, x + 1.78, 1.95, x + 2.02, 1.95);
  });
  card(s, { x: 0.6, y: 3.45, w: 3.9, h: 3.25, title: "Replication", badgeText: "R", accent: SKY, bodySize: 13,
    body: ["Leader–follower vs multi-leader vs leaderless", "Sync vs async — durability vs latency", "Replication lag and read-your-writes", "Quorum: W + R > N"] });
  card(s, { x: 4.7, y: 3.45, w: 3.9, h: 3.25, title: "Sharding", badgeText: "S", accent: VIOLET, bodySize: 13,
    body: ["Range, hash, directory, geo-based keys", "Hot partitions and the celebrity problem", "Resharding with consistent hashing", "Cross-shard joins and transactions hurt"] });
  card(s, { x: 8.8, y: 3.45, w: 3.9, h: 3.25, title: "Storage internals", badgeText: "I", accent: AMBER, bodySize: 13,
    body: ["B-tree (read-optimised) vs LSM tree (write-optimised)", "Write-ahead log (WAL)", "Denormalisation for read speed", "Change data capture (CDC) via Debezium"] });
}

{
  const s = content("Database internals: inside PostgreSQL and friends");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 2.65, title: "MVCC", badgeText: "M", accent: SKY, bodySize: 11,
    body: ["Updates write a new row version", "Readers never block writers", "Old versions cleaned by VACUUM", "Long transactions → table bloat"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 2.65, title: "Write-ahead log (WAL)", badgeText: "W", accent: AMBER, bodySize: 11,
    body: ["Log the change before the data page", "Crash → replay the WAL", "Replicas stream the WAL", "Basis of CDC tools like Debezium"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 2.65, title: "B-tree vs LSM tree", badgeText: "B", accent: GREEN, bodySize: 11,
    body: ["B-tree|  update pages in place, fast reads (PostgreSQL, MySQL)", "LSM|  memtable → SSTables + compaction, fast writes (Cassandra, RocksDB)"] });
  table(s, [
    ["Isolation level", "Prevents", "Still allows", "Where you meet it"],
    ["Read committed", "Dirty reads", "Non-repeatable reads, phantoms, lost updates", "PostgreSQL default"],
    ["Repeatable read", "+ non-repeatable reads", "Phantoms (in the SQL standard), write skew", "MySQL InnoDB default"],
    ["Serializable", "All anomalies", "Slower; clients must retry on conflict", "Payments, bookings, inventory"],
  ], { x: 0.6, y: 4.35, w: 12.1, colW: [2.3, 2.6, 4.2, 3.0], fontSize: 12, rowH: 0.55 });
}

// ===== Phase 3
divider("03", "Phase 3 · Distributed systems", "Weeks 11–13 · Where senior-level interviews are won or lost");
{
  const s = content("Distributed-systems concepts to master");
  const c = [
    ["CAP and PACELC", "During a partition choose consistency or availability; otherwise trade latency vs consistency"],
    ["Consistency models", "Strong, eventual, causal, read-your-writes, monotonic reads"],
    ["Consensus", "Raft and Paxos, leader election; ZooKeeper and etcd in practice"],
    ["Distributed transactions", "2-phase commit vs Saga (choreography / orchestration), outbox pattern"],
    ["Unique IDs", "UUID vs Twitter Snowflake vs DB ticket servers; time-sortable IDs"],
    ["Time and ordering", "Clock skew, Lamport and vector clocks, idempotent consumers"],
    ["Delivery guarantees", "At-most-once, at-least-once, exactly-once (really: idempotency)"],
    ["Data structures at scale", "Bloom filter, HyperLogLog, count-min sketch, geohash, quadtree"],
  ];
  c.forEach((it, i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.45 + Math.floor(i / 2) * 1.33;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 1.18, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    badge(s, x + 0.2, y + 0.33, 0.52, String(i + 1), ACC[i % 7], 13);
    s.addText(it[0], { x: x + 0.9, y: y + 0.12, w: 4.9, h: 0.4, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(it[1], { x: x + 0.9, y: y + 0.5, w: 4.9, h: 0.62, fontSize: 14, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });
}
{
  const s = content("Reliability, microservices and observability");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 5.25, title: "Architecture", badgeText: "A", accent: SKY, bodySize: 14,
    body: ["Monolith → modular monolith → microservices", "Service discovery, API gateway", "Event-driven architecture, CQRS, event sourcing", "Containers, Docker, Kubernetes basics", "Serverless trade-offs (AWS Lambda)"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 5.25, title: "Resilience patterns", badgeText: "R", accent: ROSE, bodySize: 14,
    body: ["Retries with exponential backoff + jitter", "Circuit breaker, bulkhead, timeouts", "Graceful degradation and fallbacks", "Redundancy, failover, multi-AZ", "Backpressure and load shedding", "Chaos engineering mindset"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 5.25, title: "Observability", badgeText: "O", accent: GREEN, bodySize: 14,
    body: ["Metrics|  Prometheus + Grafana", "Logs|  ELK / OpenSearch", "Traces|  OpenTelemetry, Jaeger", "SLI → SLO → SLA, error budgets", "Alerting on symptoms, not causes", "Security: authN/Z, encryption, secrets"] });
}

{
  const s = content("Cloud and security basics interviewers expect");
  s.addText("Map your diagram boxes to managed services", { x: 0.6, y: 1.4, w: 7.2, h: 0.4, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  table(s, [
    ["Need", "AWS", "GCP / Azure equivalent"],
    ["Compute", "EC2, Lambda, ECS / EKS", "Compute Engine, Cloud Run, GKE / VMs, Functions, AKS"],
    ["Object storage", "S3", "Cloud Storage / Blob Storage"],
    ["Relational DB", "RDS, Aurora", "Cloud SQL, Spanner / Azure SQL"],
    ["NoSQL", "DynamoDB", "Firestore, Bigtable / Cosmos DB"],
    ["Cache", "ElastiCache (Redis)", "Memorystore / Azure Cache for Redis"],
    ["Messaging", "SQS, SNS, Kinesis, MSK", "Pub/Sub / Service Bus, Event Hubs"],
    ["Edge and network", "CloudFront, Route 53, ELB, VPC", "Cloud CDN, Cloud DNS / Front Door"],
  ], { x: 0.6, y: 1.9, w: 7.2, colW: [1.7, 2.4, 3.1], fontSize: 11, rowH: 0.56 });
  card(s, { x: 8.1, y: 1.45, w: 4.6, h: 5.25, title: "Security checklist", badgeText: "S", accent: ROSE, bodySize: 12,
    body: ["AuthN vs AuthZ|  — who you are vs what you may do", "OAuth 2.0 / OIDC, JWT expiry and refresh tokens", "HTTPS everywhere; encrypt data at rest", "Secrets in a vault (KMS, Secrets Manager)", "OWASP Top 10: injection, XSS, broken access control", "Least-privilege IAM roles", "Rate limiting and WAF against abuse / DDoS"] });
}

{
  const s = content("Production engineering: running systems for real");
  const cs = [
    ["Observability", GREEN, ["4 golden signals: latency, traffic, errors, saturation", "RED / USE methods", "Alert on SLO burn, not CPU"]],
    ["Incident response", ROSE, ["On-call and severity levels", "Mitigate first: roll back, shed load", "Runbooks, blameless postmortems"]],
    ["Disaster recovery", SKY, ["RPO (data loss) vs RTO (downtime)", "Backups you have test-restored", "Active-passive vs active-active regions"]],
    ["Deployments", AMBER, ["CI/CD pipelines", "Rolling, blue-green, canary", "Feature flags; expand-contract DB migrations"]],
    ["Capacity planning", VIOLET, ["Load tests with k6 or JMeter", "Keep headroom; autoscale on the right metric", "Pre-scale for sales and IPL finals"]],
  ];
  cs.forEach((c, i) => card(s, { x: 0.6 + i * 2.44, y: 1.45, w: 2.3, h: 4.45, title: c[0], badgeText: String(i + 1), accent: c[1], body: c[2], bodySize: 12, titleSize: 13 }));
  card(s, { x: 0.6, y: 6.05, w: 12.1, h: 0.7, fill: NAVY, bodyColor: "E2E8F0", bodySize: 11,
    body: "Close every HLD answer with one line each on monitoring, deployment and failure recovery — it signals production experience." });
}

// ===== Phase 4 LLD
divider("04", "Phase 4 · Low-level design", "Weeks 6–16 in parallel · The machine-coding round at Flipkart, Swiggy, PhonePe, Uber and Amazon's OOD round");
{
  const s = content("LLD: what to learn");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 5.25, title: "Principles", badgeText: "P", accent: SKY, bodySize: 14,
    body: ["SOLID — with a code example for each", "Composition over inheritance", "Interfaces and dependency injection", "Clean code: naming, small functions", "Unit-testable design", "Thread safety: locks, atomics, concurrent maps"] });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 4.7, y: 1.45, w: 8.0, h: 5.25, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
  badge(s, 4.9, 1.65, 0.46, "D", AMBER);
  s.addText("Design patterns that come up most", { x: 5.5, y: 1.63, w: 7, h: 0.5, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  const groups = [["Creational", SKY, ["Singleton", "Factory", "Abstract factory", "Builder"]], ["Structural", GREEN, ["Adapter", "Decorator", "Facade", "Proxy", "Composite"]], ["Behavioural", VIOLET, ["Strategy", "Observer", "State", "Command", "Chain of responsibility", "Template method"]]];
  groups.forEach((g, gi) => {
    const x = 4.95 + gi * 2.6;
    s.addText(g[0], { x, y: 2.35, w: 2.4, h: 0.4, fontSize: 14, bold: true, color: g[1], margin: 0, isTextBox: true });
    g[2].forEach((p, pi) => {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.85 + pi * 0.62, w: 2.35, h: 0.52, fill: { color: WHITE }, line: { color: "E2E8F0", width: 0.75 }, rectRadius: 0.08 });
      s.addText(p, { x: x + 0.1, y: 2.85 + pi * 0.62, w: 2.15, h: 0.52, fontSize: 14, color: NAVY, valign: "middle", margin: 0, isTextBox: true });
    });
  });
}
{
  const s = content("Cracking the machine-coding round");
  const steps = [["Clarify", "10 min", "List entities, actions, edge cases; agree on scope"], ["Model", "15 min", "Classes, enums, interfaces; draw relationships"], ["Code", "60 min", "Working core flow first, then extensions"], ["Demo", "10 min", "Run a driver / main with sample input"], ["Extend", "10 min", "Show how a new requirement plugs in"]];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 2.45;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.45, w: 2.25, h: 2.2, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    badge(s, x + 0.2, 1.65, 0.5, String(i + 1), ACC[i]);
    s.addText(st[0], { x: x + 0.82, y: 1.62, w: 1.4, h: 0.3, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(st[1], { x: x + 0.82, y: 1.92, w: 1.4, h: 0.3, fontSize: 12, color: MUTED, margin: 0, isTextBox: true });
    s.addText(st[2], { x: x + 0.2, y: 2.35, w: 1.95, h: 1.25, fontSize: 14, color: INK, margin: 0, isTextBox: true, valign: "top" });
    if (i < 4) arrow(s, x + 2.27, 2.55, x + 2.43, 2.55);
  });
  card(s, { x: 0.6, y: 3.95, w: 6.0, h: 2.75, title: "Evaluators score you on", badgeText: "✓", accent: GREEN, bodySize: 13,
    body: ["Code that runs end-to-end (non-negotiable)", "Separation of concerns — models, services, repositories", "Extensibility via interfaces and patterns", "Naming, readability, handling edge cases", "Bonus: in-memory store, concurrency, unit tests"] });
  card(s, { x: 6.8, y: 3.95, w: 5.9, h: 2.75, title: "Common mistakes", badgeText: "✗", accent: ROSE, bodySize: 13,
    body: ["Jumping into code before clarifying", "One god-class with all the logic", "Over-engineering with every pattern you know", "Not finishing a runnable demo", "Ignoring the language you are strongest in"] });
}

// ===== Phase 5 HLD
divider("05", "Phase 5 · High-level design", "Weeks 14–20 · A repeatable framework plus 25+ practised case studies");
{
  const s = content("A 7-step framework for any 45-minute HLD round");
  const st = [["Requirements", "5 min", "Functional + non-functional (scale, latency, availability, consistency)"], ["Estimation", "5 min", "DAU, QPS, storage, bandwidth"], ["API design", "5 min", "Core endpoints, request / response"], ["Data model", "5 min", "Entities, DB choice, keys"], ["High-level diagram", "10 min", "Clients → LB → services → cache / DB / queue"], ["Deep dive", "10 min", "1–2 hardest components in detail"], ["Wrap-up", "5 min", "Bottlenecks, failures, trade-offs, monitoring"]];
  st.forEach((p, i) => {
    const y = 1.4 + i * 0.75;
    badge(s, 0.6, y + 0.07, 0.55, String(i + 1), ACC[i], 14);
    s.addText(p[0], { x: 1.35, y, w: 2.6, h: 0.7, fontSize: 16, bold: true, color: NAVY, valign: "middle", margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(p[1], { x: 3.95, y, w: 1.0, h: 0.7, fontSize: 13, bold: true, color: "B45309", valign: "middle", margin: 0, isTextBox: true });
    s.addText(p[2], { x: 4.95, y, w: 3.55, h: 0.7, fontSize: 14, color: INK, valign: "middle", margin: 0, isTextBox: true });
  });
  card(s, { x: 8.7, y: 1.45, w: 4.0, h: 5.25, fill: NAVY, title: "Golden rules", titleColor: AMBER, bodyColor: "E2E8F0", bodySize: 13,
    body: ["Never start drawing before asking questions", "Think aloud — the interviewer grades your reasoning", "State every trade-off: 'I chose X over Y because…'", "Start simple, then scale the bottleneck", "Use numbers from your estimates to justify choices", "Let the interviewer steer the deep dive"] });
}
{
  const s = content("Worked example: design a URL shortener (bit.ly)");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 2.5, title: "Requirements and scale", badgeText: "1", accent: SKY, bodySize: 11,
    body: ["Shorten URL, redirect, optional expiry", "100M new URLs / month ≈ 40 writes/s", "Read:write ≈ 100:1 → ~4K redirects/s", "5 yrs × 6B URLs × 500 B ≈ 3 TB"] });
  card(s, { x: 0.6, y: 4.15, w: 3.9, h: 2.55, title: "API and data", badgeText: "2", accent: AMBER, bodySize: 11,
    body: ["POST /urls {longUrl} → shortCode", "GET /{code} → 301 or 302 redirect", "Table: code (PK), longUrl, userId, expiry", "Key-value / NoSQL store fits the pattern"] });
  // diagram
  node(s, 4.9, 1.6, 1.5, 0.65, "Client", SKY);
  node(s, 6.9, 1.6, 1.8, 0.65, "Load balancer", AMBER, NAVY);
  node(s, 6.9, 2.85, 1.8, 0.65, "App servers", NAVY);
  node(s, 4.9, 4.15, 1.6, 0.65, "Redis cache", GREEN);
  node(s, 6.95, 4.15, 1.7, 0.65, "NoSQL DB", ROSE);
  node(s, 9.0, 2.85, 1.7, 0.65, "Key-gen service", VIOLET, WHITE, 12);
  arrow(s, 6.4, 1.92, 6.9, 1.92); arrow(s, 7.8, 2.25, 7.8, 2.85); arrow(s, 7.4, 3.5, 5.9, 4.15); arrow(s, 7.8, 3.5, 7.8, 4.15); arrow(s, 9.0, 3.17, 8.7, 3.17);
  card(s, { x: 4.75, y: 5.1, w: 7.95, h: 1.6, title: "Key decisions to discuss", badgeText: "3", accent: VIOLET, bodySize: 12,
    body: "Base62 of a 7-char code = 62⁷ ≈ 3.5 trillion codes · pre-generated keys (KGS) avoid collisions · cache hot URLs with LRU · 301 is cacheable by browsers, 302 lets you count clicks · rate-limit creation to stop abuse." });
  s.addText("Extend: custom aliases, analytics via Kafka → ClickHouse, multi-region reads.", { x: 10.85, y: 1.6, w: 1.85, h: 2.4, fontSize: 12, italic: true, color: MUTED, margin: 0, isTextBox: true, valign: "top" });
}
{
  const s = content("Worked example 2: design a chat system (WhatsApp)");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 2.6, title: "Requirements and scale", badgeText: "1", accent: SKY, bodySize: 11,
    body: ["1:1 and group chat, sent / delivered / read ticks", "Online status, media sharing, offline delivery", "500M DAU × 40 msgs ≈ 20B msgs/day", "≈ 230K msgs/s average, more at peak"] });
  card(s, { x: 0.6, y: 4.25, w: 3.9, h: 2.45, title: "Data model", badgeText: "2", accent: AMBER, bodySize: 11,
    body: ["messages: (chat_id, msg_id) → sender, body, ts", "Cassandra partitioned by chat_id", "Snowflake msg_id gives time ordering", "Redis: user → gateway server, presence"] });
  node(s, 4.8, 1.55, 1.35, 0.6, "Sender", SKY);
  node(s, 4.8, 3.1, 1.35, 0.6, "Receiver", SKY);
  node(s, 6.6, 2.3, 1.8, 0.65, "WebSocket gateways", NAVY, WHITE, 12);
  node(s, 8.85, 1.55, 1.7, 0.6, "Chat service", "1E3A5F");
  node(s, 8.85, 3.1, 1.7, 0.6, "Kafka", VIOLET);
  node(s, 11.0, 1.55, 1.7, 0.6, "Redis registry", GREEN, WHITE, 12);
  node(s, 11.0, 2.35, 1.7, 0.6, "Cassandra", ROSE);
  node(s, 11.0, 3.15, 1.7, 0.6, "Push service", AMBER, NAVY);
  arrow(s, 6.15, 1.85, 6.6, 2.45); arrow(s, 6.6, 2.8, 6.15, 3.35); arrow(s, 8.4, 2.45, 8.85, 1.85); arrow(s, 9.7, 2.15, 9.7, 3.1);
  arrow(s, 10.55, 1.85, 11.0, 1.85); arrow(s, 10.55, 3.3, 11.0, 2.7); arrow(s, 10.55, 3.45, 11.0, 3.45); arrow(s, 8.85, 3.4, 8.4, 2.85);
  card(s, { x: 4.75, y: 4.25, w: 7.95, h: 2.45, title: "Key decisions to discuss", badgeText: "3", accent: VIOLET, bodySize: 11,
    body: ["WebSockets for real-time push; the registry finds which gateway holds the receiver", "Write to Kafka first so no message is lost if a service crashes", "Receiver offline → store, then push notification; deliver on reconnect", "Small groups: fan-out on write; large groups: fan-out on read", "Media goes to S3 + CDN; only the link travels through chat"] });
}
{
  const s = content("HLD case-study ladder: practise in this order");
  const lv = [
    ["Level 1 · Warm-up", GREEN, ["URL shortener / Pastebin", "Rate limiter", "Unique ID generator", "Key-value store", "Notification service", "Parking-lot booking"]],
    ["Level 2 · Core", AMBER, ["WhatsApp / chat system", "Instagram / news feed", "Typeahead autocomplete", "Web crawler", "BookMyShow ticketing", "Dropbox / Google Drive", "Leaderboard (Dream11)"]],
    ["Level 3 · Advanced", ROSE, ["YouTube / Netflix streaming", "Uber / Ola ride matching", "Google Docs collaboration", "Payment system / UPI", "Distributed cache / queue", "Google Maps / nearby search", "Ad click aggregation"]],
  ];
  lv.forEach((l, i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.45, w: 3.9, h: 5.25, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    node(s, x + 0.2, 1.65, 3.5, 0.6, l[0], l[1], l[1] === AMBER ? NAVY : WHITE, 15);
    s.addText(runs(l[2], 17, INK, { gap: 12 }), { x: x + 0.3, y: 2.45, w: 3.4, h: 4.1, valign: "top", margin: 0, isTextBox: true });
  });
}
{
  const s = content("Indian-scale systems interviewers love to discuss");
  const cs = [
    ["Hotstar live cricket", SKY, "Tens of millions of concurrent viewers at an IPL final; pre-scaling, CDN fan-out, adaptive bitrate, autoscaling ahead of spikes"],
    ["UPI payments (PhonePe / GPay)", GREEN, "Idempotent transactions, exactly-once debit, bank-switch timeouts, reconciliation, sagas"],
    ["Flipkart Big Billion Days", AMBER, "Flash-sale inventory: no overselling, queue-based checkout, Redis atomic decrements, virtual waiting room"],
    ["IRCTC Tatkal booking", ROSE, "Thundering herd at 10 AM, fair queuing, seat locking with TTL, bot / rate limiting"],
    ["Swiggy / Zomato delivery", VIOLET, "Live location via WebSockets, geohash-based partner matching, ETA prediction, surge"],
    ["Zerodha Kite trading", SLATE, "Low-latency order flow, market-open traffic bursts, strict ordering and audit"],
  ];
  cs.forEach((c, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.45 + Math.floor(i / 3) * 2.7;
    card(s, { x, y, w: 3.9, h: 2.5, title: c[0], accent: c[1], badgeText: String(i + 1), body: c[2], bodySize: 14, titleSize: 14 });
  });
}

// ===== Practice plan
divider("06", "Practice, resources and mocks", "Weeks 21–24 · Turn knowledge into interview performance");
{
  const s = content("Best resources (free and paid)");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 5.25, title: "Books", badgeText: "B", accent: AMBER, bodySize: 14,
    body: ["Designing Data-Intensive Applications|  — Martin Kleppmann (the bible)", "System Design Interview Vol 1 and 2|  — Alex Xu", "Head First Design Patterns", "Clean Code / Clean Architecture|  — Robert C. Martin"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 5.25, title: "Courses and sites", badgeText: "C", accent: SKY, bodySize: 14,
    body: ["system-design-primer|  (GitHub, free)", "ByteByteGo|  newsletter and course", "Hello Interview|  — guided HLD write-ups", "Grokking the System Design Interview", "refactoring.guru|  for design patterns", "Engineering blogs: Netflix, Uber, Flipkart, Swiggy, Razorpay"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 5.25, title: "YouTube (India-friendly)", badgeText: "Y", accent: ROSE, bodySize: 14,
    body: ["Gaurav Sen|  — HLD intuition", "Arpit Bhayani|  — deep engineering internals", "Concept && Coding|  — LLD and HLD in Hindi/English", "Hussein Nasser|  — backend and databases", "Jordan has no life|  — HLD depth", "Mock interviews on Pramp / interviewing.io"] });
}
{
  const s = content("Capstone project: one real distributed application");
  s.addText("Example: a mini food-ordering / e-commerce order system", { x: 0.6, y: 1.4, w: 8.0, h: 0.4, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
  node(s, 0.6, 3.5, 1.2, 0.7, "Client", SKY, WHITE, 12);
  node(s, 2.1, 3.5, 1.45, 0.7, "API gateway", AMBER, NAVY, 12);
  node(s, 2.1, 5.0, 1.45, 0.7, "Redis", GREEN, WHITE, 12);
  node(s, 3.95, 2.1, 1.75, 0.65, "Order service", NAVY, WHITE, 12);
  node(s, 3.95, 3.52, 1.75, 0.65, "Inventory service", NAVY, WHITE, 12);
  node(s, 3.95, 4.95, 1.75, 0.65, "Payment (mock)", NAVY, WHITE, 12);
  node(s, 6.15, 2.1, 1.3, 0.65, "PostgreSQL", ROSE, WHITE, 12);
  node(s, 6.15, 3.52, 1.3, 0.65, "Kafka", VIOLET, WHITE, 12);
  node(s, 7.75, 3.52, 1.0, 0.65, "Notify", "14B8A6", WHITE, 12);
  node(s, 6.15, 4.95, 2.6, 0.65, "Prometheus + Grafana", SLATE, WHITE, 12);
  arrow(s, 1.8, 3.85, 2.1, 3.85); arrow(s, 2.82, 4.2, 2.82, 5.0);
  arrow(s, 3.55, 3.65, 3.95, 2.45); arrow(s, 3.55, 3.85, 3.95, 3.85); arrow(s, 3.55, 4.05, 3.95, 5.25);
  arrow(s, 5.7, 2.42, 6.15, 2.42); arrow(s, 5.7, 2.6, 6.3, 3.52); arrow(s, 5.7, 5.1, 6.3, 4.17);
  arrow(s, 6.15, 3.85, 5.7, 3.85); arrow(s, 7.45, 3.85, 7.75, 3.85);
  s.addText("Run locally with Docker Compose → deploy to AWS (ECS / EC2 + RDS) or Render → CI/CD with GitHub Actions", { x: 0.6, y: 6.1, w: 8.2, h: 0.6, fontSize: 13, italic: true, color: NAVY, margin: 0, isTextBox: true });
  card(s, { x: 9.1, y: 1.45, w: 3.6, h: 5.3, title: "Suggested stack", badgeText: "S", accent: AMBER, bodySize: 11,
    body: ["Java 21 + Spring Boot 3", "Spring Data JPA + Flyway", "PostgreSQL", "Redis", "Kafka (or Redpanda locally)", "Docker Compose", "GitHub Actions", "Prometheus, Grafana, k6", "Python route|  FastAPI + SQLAlchemy, same infra"] });
}
{
  const s = content("Capstone: build it in five milestones");
  const ms = [
    ["Monolith", "Wk 15–16", SKY, ["REST API for products and orders", "PostgreSQL with JPA + Flyway", "Validation, errors, unit tests"]],
    ["Cache + limits", "Wk 17", GREEN, ["Redis cache-aside for reads", "Token-bucket rate limiter", "Tune the connection pool"]],
    ["Split + events", "Wk 18–19", VIOLET, ["Order, inventory, payment services", "Kafka events keyed by order_id", "Outbox pattern, idempotent consumers, DLQ"]],
    ["Ship it", "Wk 20–21", AMBER, ["Docker Compose", "CI/CD with GitHub Actions", "Deploy to the cloud, health checks"]],
    ["Prove it", "Wk 22–24", ROSE, ["Grafana dashboards", "k6 load test, find the bottleneck", "Kill a service, verify recovery"]],
  ];
  ms.forEach((m, i) => {
    const x = 0.6 + i * 2.44;
    card(s, { x, y: 1.45, w: 2.3, h: 3.75, title: m[0], badgeText: String(i + 1), accent: m[2], body: m[3], bodySize: 11, titleSize: 13 });
    s.addText(m[1], { x: x + 0.2, y: 4.75, w: 1.9, h: 0.3, fontSize: 13, bold: true, color: MUTED, margin: 0, isTextBox: true });
  });
  card(s, { x: 0.6, y: 5.4, w: 12.1, h: 1.35, title: "What to show recruiters and interviewers", badgeText: "✓", accent: GREEN, bodySize: 11,
    body: "README with architecture diagram and trade-offs · real load-test numbers (e.g., p99 latency at N requests/s) · one failure you caused and how the system recovered · link on your resume and GitHub." });
}
{
  const s = content("Weekly routine and the 'am I ready?' checklist");
  table(s, [
    ["Day", "Focus (1.5–2 h weekdays)"],
    ["Mon", "One new concept (e.g., consistent hashing) + notes"],
    ["Tue", "LLD problem — design and code it"],
    ["Wed", "Second concept + read one engineering blog"],
    ["Thu", "LLD problem — refactor with patterns"],
    ["Fri", "Revise flashcards, back-of-envelope drills"],
    ["Sat", "Full HLD case study on paper / Excalidraw (90 min)"],
    ["Sun", "Mock interview with a peer + review mistakes"],
  ], { x: 0.6, y: 1.45, w: 6.2, colW: [0.9, 5.3], fontSize: 13, rowH: 0.62 });
  card(s, { x: 7.1, y: 1.45, w: 5.6, h: 5.25, title: "You are interview-ready when you can…", badgeText: "✓", accent: GREEN, bodySize: 14,
    body: ["Design 15+ HLD problems in 45 minutes each", "Code 10+ LLD problems with runnable demos", "Explain CAP, sharding, caching and queues without notes", "Estimate QPS and storage in under 3 minutes", "Name 2 alternatives and a trade-off for every choice", "Draw a clean diagram while talking", "Score well in 3+ mock interviews", "Explain your deployed capstone end to end"] });
}

// ===== Questions
divider("07", "Most-asked interview questions", "Concepts, HLD and LLD questions — collected from commonly reported interview experiences");
{
  const s = content("Top conceptual questions (rapid-fire round)");
  const q = [
    "Vertical vs horizontal scaling — when each?", "Explain CAP theorem with a real example", "SQL vs NoSQL: how do you choose?", "How does consistent hashing work?",
    "Cache invalidation strategies and their pitfalls", "What happens when you type google.com?", "Load-balancing algorithms and L4 vs L7", "How do you make an API idempotent?",
    "Sharding strategies — and fixing hot partitions", "Kafka vs RabbitMQ; queue vs pub/sub", "Optimistic vs pessimistic locking", "Strong vs eventual consistency",
    "Rate-limiting algorithms compared", "Monolith vs microservices trade-offs", "Saga vs 2PC for distributed transactions", "How does a CDN reduce latency?",
  ];
  q.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.15, y = 1.4 + row * 0.68;
    badge(s, x, y + 0.08, 0.46, String(i + 1), ACC[i % 7], 11);
    s.addText(t, { x: x + 0.6, y, w: 5.4, h: 0.62, fontSize: 17, color: NAVY, valign: "middle", margin: 0, isTextBox: true });
  });
}
{
  const s = content("HLD questions frequently reported by company");
  table(s, [
    ["Company", "Frequently reported HLD questions"],
    ["Google", "Google Docs real-time editing, YouTube, search autocomplete, web crawler, Google Drive, distributed counter"],
    ["Amazon", "E-commerce checkout and order system, inventory, product recommendations, notification service, Prime Video"],
    ["Microsoft", "Teams / chat, OneDrive file sync, Outlook calendar and meeting scheduler, URL shortener"],
    ["Flipkart / Meesho", "Flash sale (Big Billion Days), cart and inventory, product catalogue search, order tracking"],
    ["Uber / Ola", "Ride matching, driver location tracking, surge pricing, ETA service"],
    ["Swiggy / Zomato", "Food delivery, restaurant search, delivery-partner assignment, live order tracking"],
    ["PhonePe / Razorpay / Paytm", "Payment gateway, UPI flow, wallet with ledger, reconciliation, rate limiter"],
    ["Atlassian / Adobe", "Jira-style issue tracker, tagging system, rate limiter, collaborative editing"],
    ["Service cos. (specialist roles)", "Design your project's architecture, a library / hotel management system, REST API for e-commerce"],
  ], { x: 0.6, y: 1.45, w: 12.1, colW: [3.0, 9.1], fontSize: 13, rowH: 0.5 });
}
{
  const s = content("LLD / machine-coding questions asked again and again");
  const q = [
    ["Parking lot", "Strategy, Factory"], ["Splitwise", "Strategy, Observer"], ["BookMyShow", "Seat locking, concurrency"], ["Elevator system", "State, Strategy"],
    ["Snake and ladder", "Clean game loop"], ["Vending machine", "State pattern"], ["LRU cache", "HashMap + DLL"], ["Rate limiter", "Token bucket"],
    ["Chess / Tic-tac-toe", "Polymorphism"], ["Logger framework", "Chain of responsibility"], ["Library management", "OOP basics"], ["Cab booking (Uber)", "Matching strategy"],
    ["Food ordering app", "Observer, Facade"], ["In-memory key-value store", "TTL, transactions"], ["Pub-sub / message queue", "Observer, threads"], ["Inventory / cart", "Concurrency control"],
  ];
  q.forEach((it, i) => {
    const x = 0.6 + (i % 4) * 3.05, y = 1.45 + Math.floor(i / 4) * 1.33;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.9, h: 1.18, fill: { color: CARD }, line: { type: "none" }, rectRadius: 0.08 });
    badge(s, x + 0.15, y + 0.34, 0.5, String(i + 1), ACC[i % 7], 12);
    s.addText(it[0], { x: x + 0.8, y: y + 0.15, w: 2.0, h: 0.5, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true, valign: "middle" });
    s.addText(it[1], { x: x + 0.8, y: y + 0.65, w: 2.0, h: 0.4, fontSize: 13, color: MUTED, margin: 0, isTextBox: true, valign: "top" });
  });
}
{
  const s = content("Model answers to five classic trade-off questions");
  const qa = [
    ["Why put a queue between two services?", "Decouples them, absorbs traffic spikes, enables retries and async work. Cost: extra latency and eventual consistency."],
    ["How would you prevent double payment?", "Client sends an idempotency key; server stores key → result and returns the saved result on retry; DB unique constraint as a final guard."],
    ["Fan-out on write or on read for a news feed?", "Write-time fan-out for normal users (fast reads); read-time merge for celebrities with millions of followers — a hybrid."],
    ["How do you stop overselling in a flash sale?", "Atomic decrement in Redis (or a conditional UPDATE … WHERE stock > 0), reserve with a TTL, then confirm the order asynchronously."],
    ["How do you scale WebSocket connections?", "Stateless gateway fleet holding connections, a registry (Redis) mapping user → server, and pub/sub to route messages between servers."],
  ];
  qa.forEach((p, i) => {
    const y = 1.4 + i * 1.08;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 12.1, h: 0.95, fill: { color: i % 2 ? WHITE : CARD }, line: { color: "E2E8F0", width: 0.75 }, rectRadius: 0.08 });
    badge(s, 0.8, y + 0.22, 0.5, "Q" + (i + 1), ACC[i], 11);
    s.addText(p[0], { x: 1.5, y: y + 0.05, w: 3.9, h: 0.85, fontSize: 15, bold: true, color: NAVY, valign: "middle", margin: 0, isTextBox: true });
    s.addText(p[1], { x: 5.55, y: y + 0.05, w: 7.0, h: 0.85, fontSize: 14, color: INK, valign: "middle", margin: 0, isTextBox: true });
  });
}

// ===== AI track
divider("08", "Next: Python, ML, AI and Agentic AI", "Months 7–14 · Build on your system-design base to become an AI engineer");
{
  const s = content("The AI-engineer roadmap");
  const st = [
    ["Python", "Month 7", SKY], ["Maths for ML", "Month 7–8", SLATE], ["Classical ML", "Month 8–9", GREEN], ["Deep learning", "Month 10", AMBER],
    ["LLMs and RAG", "Month 11–12", VIOLET], ["Agentic AI", "Month 12–13", ROSE], ["AI system design", "Month 14", "14B8A6"],
  ];
  st.forEach((p, i) => {
    const x = 0.6 + i * 1.75, h = 0.9 + i * 0.42, y = 5.0 - h;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 1.6, h, fill: { color: p[2] }, line: { type: "none" }, rectRadius: 0.08 });
    s.addText(String(i + 1), { x, y: y + 0.08, w: 1.6, h: 0.5, fontSize: 20, bold: true, color: p[2] === AMBER ? NAVY : WHITE, align: "center", margin: 0, isTextBox: true });
    s.addText(p[0], { x, y: 5.1, w: 1.6, h: 0.6, fontSize: 14, bold: true, color: NAVY, align: "center", margin: 0, isTextBox: true, valign: "top", fontFace: THEME.headFontFace });
    s.addText(p[1], { x, y: 5.65, w: 1.6, h: 0.35, fontSize: 12, color: MUTED, align: "center", margin: 0, isTextBox: true });
  });
  s.addText("Each step builds on the last. Do not skip Python and maths — they decide how far you can go with models later.",
    { x: 0.6, y: 6.2, w: 12.1, h: 0.5, fontSize: 14, italic: true, color: NAVY, margin: 0, isTextBox: true });
}
{
  const s = content("Python for AI engineering: what to learn");
  const cols = [
    ["Core Python", "Weeks 1–2", SKY, ["Data types, list / dict / set / tuple", "Functions, *args / **kwargs, lambdas", "Comprehensions and slicing", "OOP, dunder methods, dataclasses", "Exceptions, file I/O, modules", "venv, pip / uv, project layout"]],
    ["Intermediate", "Weeks 3–4", GREEN, ["Iterators and generators", "Decorators, context managers", "Type hints + Pydantic", "async / await with asyncio", "pytest, logging, httpx / requests", "Reading other people's code"]],
    ["Python for AI", "Weeks 5–6", VIOLET, ["NumPy, Pandas, Matplotlib", "Jupyter notebooks", "scikit-learn, PyTorch basics", "FastAPI + SQLAlchemy", "Hugging Face transformers", "OpenAI / Anthropic SDKs"]],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.1;
    card(s, { x, y: 1.45, w: 3.9, h: 4.15, title: c[0], badgeText: String(i + 1), accent: c[2], body: c[3], bodySize: 14 });
    s.addText(c[1], { x: x + 2.6, y: 1.6, w: 1.15, h: 0.4, fontSize: 12, bold: true, color: MUTED, align: "right", margin: 0, isTextBox: true });
  });
  card(s, { x: 0.6, y: 5.75, w: 12.1, h: 0.95, fill: NAVY, bodyColor: "E2E8F0", bodySize: 12,
    body: "Learn from: CS50P (Harvard, free) · Corey Schafer on YouTube · 'Fluent Python' book.   Practise: HackerRank Python track · automate one daily task · build a CLI tool and a FastAPI service." });
}
{
  const s = content("Stage 1–4: Python, maths, ML and deep learning");
  const c = [
    ["Python", SKY, ["Core: data types, OOP, comprehensions", "Generators, decorators, context managers", "Type hints, async/await, virtualenv / uv", "NumPy, Pandas, Matplotlib", "FastAPI for serving models"]],
    ["Maths for ML", SLATE, ["Linear algebra: vectors, matrices, dot product", "Probability and statistics, distributions", "Calculus: derivatives, gradient descent", "Khan Academy, 3Blue1Brown visuals"]],
    ["Classical ML", GREEN, ["scikit-learn: regression, classification", "Decision trees, random forest, XGBoost", "Clustering, PCA, feature engineering", "Metrics: precision, recall, F1, ROC-AUC", "Andrew Ng's ML Specialization"]],
    ["Deep learning", AMBER, ["PyTorch: tensors, autograd, training loop", "CNNs, RNNs, embeddings", "Attention and transformers", "Hugging Face models and datasets", "fast.ai / Andrej Karpathy 'Zero to Hero'"]],
  ];
  c.forEach((it, i) => {
    const x = 0.6 + i * 3.05;
    card(s, { x, y: 1.45, w: 2.9, h: 5.25, title: it[0], badgeText: String(i + 1), accent: it[1], body: it[2], bodySize: 14, titleSize: 15 });
  });
}
{
  const s = content("Stage 5–7: GenAI, agentic AI and AI system design");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 5.25, title: "LLMs and RAG", badgeText: "5", accent: VIOLET, bodySize: 14,
    body: ["Tokens, embeddings, context windows", "Prompt engineering, structured output", "RAG: chunking, embeddings, vector DBs (pgvector, FAISS, Pinecone)", "Hybrid search + re-ranking", "Fine-tuning basics: LoRA / QLoRA", "Evaluating answers and hallucinations"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 5.25, title: "Agentic AI", badgeText: "6", accent: ROSE, bodySize: 14,
    body: ["Tool / function calling", "Agent loop: plan → act → observe (ReAct)", "Memory: short-term and long-term", "Multi-agent orchestration and hand-offs", "MCP (Model Context Protocol) for tools", "Frameworks: LangGraph, CrewAI, OpenAI Agents SDK, Claude Agent SDK"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 5.25, title: "AI system design", badgeText: "7", accent: "14B8A6", bodySize: 14,
    body: ["Design a RAG chatbot over company docs", "LLM gateway: routing, rate limits, fallbacks", "Semantic caching to cut cost and latency", "Streaming responses, async job queues", "Evals, guardrails, tracing (LangSmith, Langfuse)", "Cost, latency and GPU-capacity trade-offs"] });
}
{
  const s = content("Portfolio projects that get you shortlisted");
  const p = [
    ["Data-analysis dashboard", "Python, Pandas, Streamlit", SKY], ["Prediction API", "scikit-learn + FastAPI + Docker", GREEN], ["Image classifier", "PyTorch, transfer learning", AMBER],
    ["RAG over your college / company docs", "Embeddings, pgvector, evals", VIOLET], ["Multi-tool research agent", "LangGraph or an agent SDK + MCP tools", ROSE], ["Production AI service", "Queue, cache, rate limits, monitoring — your system-design skills", "14B8A6"],
  ];
  p.forEach((it, i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.45 + Math.floor(i / 3) * 2.7;
    card(s, { x, y, w: 3.9, h: 2.5, title: it[0], badgeText: String(i + 1), accent: it[2], body: "Stack: " + it[1] + ". Deploy it, write a README with an architecture diagram, and push to GitHub.", bodySize: 14, titleSize: 14 });
  });
}
{
  const s = content("Most-asked ML, GenAI and agent interview questions");
  card(s, { x: 0.6, y: 1.45, w: 3.9, h: 5.25, title: "ML fundamentals", badgeText: "M", accent: GREEN, bodySize: 14,
    body: ["Bias–variance trade-off", "Overfitting and how to fix it", "L1 vs L2 regularisation", "Precision vs recall — when each matters", "How does gradient descent work?", "Bagging vs boosting"] });
  card(s, { x: 4.7, y: 1.45, w: 3.9, h: 5.25, title: "GenAI and RAG", badgeText: "G", accent: VIOLET, bodySize: 14,
    body: ["How does self-attention work?", "What is RAG and when to fine-tune instead?", "How do you choose chunk size?", "How do you reduce hallucinations?", "How do you evaluate a RAG system?", "Temperature, top-p and their effects"] });
  card(s, { x: 8.8, y: 1.45, w: 3.9, h: 5.25, title: "Agents and AI design", badgeText: "A", accent: ROSE, bodySize: 14,
    body: ["How does an agent decide which tool to call?", "How do you stop infinite agent loops?", "How do you test / evaluate an agent?", "Design a customer-support agent for Swiggy", "Design an LLM gateway for 1M users", "Prompt-injection risks and defences"] });
}

// ===== Close
section("Wrap-up");
{
  const s = pres.addSlide({ masterName: "DARK_TITLE", sectionTitle: curSection });
  s.addText("Consistency beats intensity", { placeholder: "title" });
  s.addNotes(NOTES["Consistency beats intensity"]);
  s.addText([
    { text: "Two focused hours a day for six months will take you from 'what is a load balancer?' to confidently designing Hotstar — and then into AI engineering.", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "Start this week: revise networking basics, code an LRU cache, and design a URL shortener on paper.", options: { color: AMBER, bold: true } },
  ], { placeholder: "body" });
  const steps = [["Learn", "concepts"], ["Build", "LLD + projects"], ["Design", "HLD cases"], ["Mock", "and apply"]];
  steps.forEach((t, i) => {
    const y = 1.0 + i * 1.4;
    badge(s, 9.6, y, 1.0, String(i + 1), ACC[i], 24);
    s.addText(t[0], { x: 10.8, y: y + 0.05, w: 2.0, h: 0.5, fontSize: 22, bold: true, color: WHITE, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(t[1], { x: 10.8, y: y + 0.52, w: 2.0, h: 0.4, fontSize: 14, color: "94A3B8", margin: 0, isTextBox: true });
  });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
