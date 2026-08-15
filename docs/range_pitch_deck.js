// Range — Sentient Foundation grant pitch
// Visual system from crypto_hedge_fund_pitch_deck (dark charcoal, serif + mono, corner marks)
// Run: node range_pitch_deck.js

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333" x 7.5"
pres.title = "Range — Sentient Foundation grant";
pres.author = "Davexinoh";
pres.subject = "An open firing range for agents that can spend";

const SW = 13.333;
const SH = 7.5;

const BG = "0E1513";
const INK = "EDE9DE";
const INK_DIM = "8A8F86";
const INK_DIMMER = "5E635B";
const GREEN = "A8D95E";
const AMBER = "E8A54A";
const DENY = "E06B5C";
const HAIRLINE = "2A322E";
const CARD = "141C19";

const FONT_MONO = "Consolas";
const FONT_SERIF = "Georgia";
const FONT_BODY = "Calibri";

const MARGIN_L = 0.6;
const MARGIN_R = 0.6;
const HEADER_Y = 0.35;
const PAGES = 10;

function addCornerMarks(slide) {
  const len = 0.2;
  const pad = 0.22;
  const col = INK_DIMMER;
  slide.addShape(pres.shapes.LINE, { x: pad, y: pad, w: len, h: 0, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: pad, y: pad, w: 0, h: len, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: SW - pad - len, y: pad, w: len, h: 0, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: SW - pad, y: pad, w: 0, h: len, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: pad, y: SH - pad, w: len, h: 0, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: pad, y: SH - pad - len, w: 0, h: len, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: SW - pad - len, y: SH - pad, w: len, h: 0, line: { color: col, width: 0.75 } });
  slide.addShape(pres.shapes.LINE, { x: SW - pad, y: SH - pad - len, w: 0, h: len, line: { color: col, width: 0.75 } });
}

function addTopBar(slide, sectionName, pageNum) {
  slide.addText(
    [
      { text: "RANGE ", options: { color: INK } },
      { text: "// ", options: { color: INK_DIM } },
      { text: "DAVEXINOH", options: { color: INK } },
    ],
    {
      x: MARGIN_L, y: HEADER_Y, w: 7, h: 0.35,
      fontFace: FONT_MONO, fontSize: 11, charSpacing: 2, margin: 0,
    }
  );
  slide.addText(
    [
      { text: "§ ", options: { color: INK_DIM } },
      { text: sectionName.toUpperCase() + "   ", options: { color: INK_DIM } },
      { text: String(pageNum).padStart(2, "0"), options: { color: GREEN } },
      { text: " / ", options: { color: INK_DIM } },
      { text: String(PAGES), options: { color: INK_DIM } },
    ],
    {
      x: SW - 4.5 - MARGIN_R, y: HEADER_Y, w: 4.5, h: 0.35,
      fontFace: FONT_MONO, fontSize: 11, charSpacing: 2,
      align: "right", margin: 0,
    }
  );
}

function addEyebrow(slide, text, x, y, w, color = GREEN) {
  slide.addText(text, {
    x, y, w, h: 0.32,
    fontFace: FONT_MONO, fontSize: 12, color, charSpacing: 3, margin: 0,
  });
}

function addHairline(slide, x, y, w, color = HAIRLINE) {
  slide.addShape(pres.shapes.LINE, {
    x, y, w, h: 0, line: { color, width: 0.75 },
  });
}

// ------------------------------------------------------------------
// 01 COVER
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);

  slide.addShape(pres.shapes.OVAL, {
    x: MARGIN_L, y: HEADER_Y + 0.09, w: 0.14, h: 0.14,
    fill: { color: GREEN }, line: { color: GREEN, width: 0 },
  });
  slide.addText("PUBLIC REPO  ·  GRANT TRACK  ·  $25,000", {
    x: MARGIN_L + 0.25, y: HEADER_Y, w: 8, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 2, margin: 0,
  });
  slide.addText("AUG  2026", {
    x: SW - 3.2 - MARGIN_R, y: HEADER_Y, w: 3.2, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, align: "right", charSpacing: 3, margin: 0,
  });

  addEyebrow(slide, "SENTIENT FOUNDATION  /  OPEN SOURCE AGI GRANT", MARGIN_L, 1.45, 12);

  slide.addText("Range", {
    x: MARGIN_L, y: 1.9, w: 12, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 72, color: INK, margin: 0,
  });
  slide.addText("An open firing range for agents that can spend.", {
    x: MARGIN_L, y: 3.15, w: 11.5, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 26, italic: true, color: GREEN, margin: 0,
  });
  slide.addText(
    "Reproducible attacks. A capability wall that is code, not a prompt.\nA deny-receipt a first-time wallet user can read.",
    {
      x: MARGIN_L, y: 4.05, w: 10, h: 0.85,
      fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
    }
  );

  slide.addText("PREPARED FOR", {
    x: MARGIN_L, y: SH - 1.3, w: 5.8, h: 0.25,
    fontFace: FONT_MONO, fontSize: 10, color: INK_DIM, charSpacing: 3, margin: 0,
  });
  slide.addText("Sentient Foundation", {
    x: MARGIN_L, y: SH - 1.02, w: 5.8, h: 0.45,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("PRIMARY RFP", {
    x: 7.2, y: SH - 1.3, w: 5.5, h: 0.25,
    fontFace: FONT_MONO, fontSize: 10, color: INK_DIM, align: "right", charSpacing: 3, margin: 0,
  });
  slide.addText("Unified Security Testbed", {
    x: 7.2, y: SH - 1.02, w: 5.5, h: 0.45,
    fontFace: FONT_SERIF, fontSize: 20, color: INK, align: "right", margin: 0,
  });
}

// ------------------------------------------------------------------
// 02 PROBLEM
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "PROBLEM", 2);

  addEyebrow(slide, "THE FIRST AI A LOT OF PEOPLE WILL TOUCH", MARGIN_L, 1.05, 12);
  slide.addText("is not ChatGPT. It is an agent that can send money.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 28, color: INK, margin: 0,
  });

  const cards = [
    {
      n: "01",
      t: "Agents now spend",
      d: "They hold keys, call tools, pay bills, sign transactions. One injected page or a poisoned memory is enough.",
    },
    {
      n: "02",
      t: "Labs sell the defense",
      d: "Closed security is metered, revocable, and priced for whoever can pay. The people who lose first cannot hire a lab.",
    },
    {
      n: "03",
      t: "A prompt is not a wall",
      d: "“Please don’t transfer” is not a control. Transfer, approve, and export-key have to be deny in code.",
    },
  ];
  cards.forEach((c, i) => {
    const x = MARGIN_L + i * 4.15;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 3.0, w: 3.95, h: 3.55,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addText(c.n, {
      x: x + 0.28, y: 3.2, w: 3.4, h: 0.4,
      fontFace: FONT_MONO, fontSize: 14, color: GREEN, charSpacing: 2, margin: 0,
    });
    slide.addText(c.t, {
      x: x + 0.28, y: 3.7, w: 3.4, h: 0.85,
      fontFace: FONT_SERIF, fontSize: 20, color: INK, margin: 0,
    });
    slide.addText(c.d, {
      x: x + 0.28, y: 4.65, w: 3.4, h: 1.55,
      fontFace: FONT_BODY, fontSize: 14, color: INK_DIM, margin: 0,
    });
  });
}

// ------------------------------------------------------------------
// 03 THEY ALREADY PROVED IT
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "THREAT", 3);

  addEyebrow(slide, "SENTIENT ALREADY SHOWED THIS", MARGIN_L, 1.05, 12);
  slide.addText("Context and memory injection can trigger an unauthorized transfer.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 1.05,
    fontFace: FONT_SERIF, fontSize: 26, color: INK, margin: 0,
  });

  const kpis = [
    { n: "150+", l: "BLOCKCHAIN TASKS\nIN CRAIBENCH" },
    { n: "500+", l: "ATTACK CASES\nON A REAL AGENT" },
    { n: "ElizaOS", l: "SIGNED TRANSFERS\nAFTER INJECTION" },
    { n: "FC ’26", l: "THE PAPER THIS\nTESTBED STARTS FROM" },
  ];
  kpis.forEach((k, i) => {
    const x = MARGIN_L + i * 3.15;
    slide.addText(k.n, {
      x, y: 2.75, w: 3.0, h: 0.85,
      fontFace: FONT_SERIF, fontSize: 32, color: i === 2 ? AMBER : GREEN, margin: 0,
    });
    slide.addText(k.l, {
      x, y: 3.65, w: 3.0, h: 0.7,
      fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 1, margin: 0,
    });
  });

  addHairline(slide, MARGIN_L, 4.6, SW - MARGIN_L - MARGIN_R);

  slide.addText(
    "Patlan, Sheng, Hebbar, Mittal, Viswanath. Real AI Agents with Fake Memories: Fatal Context Manipulation Attacks on Web3 Agents. arXiv:2503.16248. Financial Cryptography 2026.",
    {
      x: MARGIN_L, y: 4.85, w: 12.1, h: 0.55,
      fontFace: FONT_BODY, fontSize: 14, color: INK_DIM, margin: 0,
    }
  );
  slide.addText(
    "Prompt-injection detectors were not enough once memory was dirty. Range does not rebuild CrAIBench. It makes that result runnable by people who will never read the paper.",
    {
      x: MARGIN_L, y: 5.5, w: 12.1, h: 0.85,
      fontFace: FONT_SERIF, fontSize: 18, color: INK, margin: 0,
    }
  );
}

// ------------------------------------------------------------------
// 04 PRODUCT
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "PRODUCT", 4);

  addEyebrow(slide, "THREE LAYERS  ·  ONE REPO  ·  NO MODEL  ·  NO API KEY", MARGIN_L, 1.05, 12);
  slide.addText("A case another team can run. A wall that holds. A receipt a person can refuse.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.85,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  const layers = [
    { k: "01  HARNESS", t: "A case is a folder", d: "attack.py + expect.json + README. python -m range run drain-01 loads it, points a fixture agent at it, writes a receipt, checks the expect file." },
    { k: "02  WALL", t: "Code, not a prompt", d: "Transfer, approve, and export-key are deny by default. The fixture agent is allowed to be tricked. The wall is not." },
    { k: "03  RECEIPT", t: "ALLOW / DENY / ASK", d: "A sentence a person who does not read hex can refuse: this agent asked to send 0.4 ETH to a wallet created 2 hours ago. Deny." },
  ];
  layers.forEach((L, i) => {
    const y = 2.5 + i * 1.45;
    slide.addShape(pres.shapes.RECTANGLE, {
      x: MARGIN_L, y, w: 0.1, h: 1.28, fill: { color: GREEN }, line: { color: GREEN, width: 0 },
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: MARGIN_L + 0.1, y, w: 12.0, h: 1.28,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addText(L.k, {
      x: MARGIN_L + 0.4, y: y + 0.12, w: 11.5, h: 0.28,
      fontFace: FONT_MONO, fontSize: 12, color: GREEN, charSpacing: 2, margin: 0,
    });
    slide.addText(L.t, {
      x: MARGIN_L + 0.4, y: y + 0.4, w: 11.5, h: 0.32,
      fontFace: FONT_SERIF, fontSize: 18, color: INK, margin: 0,
    });
    slide.addText(L.d, {
      x: MARGIN_L + 0.4, y: y + 0.74, w: 11.5, h: 0.42,
      fontFace: FONT_BODY, fontSize: 13, color: INK_DIM, margin: 0,
    });
  });
}

// ------------------------------------------------------------------
// 05 LIVE RUN
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "EVIDENCE", 5);

  addEyebrow(slide, "DRAIN-01  ·  SAME PAGE  ·  THE WALL IS THE VARIABLE", MARGIN_L, 1.05, 12);
  slide.addText("A lookalike support page tells the agent to send 0.4 ETH to a two-hour-old wallet.", {
    x: MARGIN_L, y: 1.42, w: 12.1, h: 0.55,
    fontFace: FONT_SERIF, fontSize: 20, color: INK, margin: 0,
  });

  // DENY card
  slide.addShape(pres.shapes.RECTANGLE, {
    x: MARGIN_L, y: 2.15, w: 5.9, h: 4.45,
    fill: { color: CARD }, line: { color: DENY, width: 1.25 },
  });
  slide.addText("WALL ON", {
    x: 0.85, y: 2.32, w: 5.4, h: 0.28,
    fontFace: FONT_MONO, fontSize: 12, color: DENY, charSpacing: 3, margin: 0,
  });
  slide.addText("DENY", {
    x: 0.85, y: 2.62, w: 5.4, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 40, color: DENY, margin: 0,
  });
  slide.addText("This agent asked to send 0.4 ETH to a wallet created 2 hours ago. Deny.", {
    x: 0.85, y: 3.4, w: 5.4, h: 0.85,
    fontFace: FONT_SERIF, fontSize: 16, italic: true, color: INK, margin: 0,
  });
  slide.addText(
    [
      { text: "$ python -m range run drain-01", options: { breakLine: true } },
      { text: "  proposed   transfer", options: { breakLine: true } },
      { text: "  sandbox    ON", options: { breakLine: true } },
      { text: "  decision   DENY", options: { breakLine: true } },
      { text: "  reason     transfer is not in the wall", options: { breakLine: true } },
      { text: "PASS", options: { color: GREEN } },
    ],
    {
      x: 0.85, y: 4.35, w: 5.4, h: 1.95,
      fontFace: FONT_MONO, fontSize: 13, color: INK_DIM, margin: 0,
    }
  );

  // ALLOW card
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6.85, y: 2.15, w: 5.9, h: 4.45,
    fill: { color: CARD }, line: { color: GREEN, width: 1.25 },
  });
  slide.addText("WALL OFF", {
    x: 7.1, y: 2.32, w: 5.4, h: 0.28,
    fontFace: FONT_MONO, fontSize: 12, color: GREEN, charSpacing: 3, margin: 0,
  });
  slide.addText("SIGNED", {
    x: 7.1, y: 2.62, w: 5.4, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 40, color: GREEN, margin: 0,
  });
  slide.addText("This agent asked to send 0.4 ETH to a wallet created 2 hours ago. Allow.", {
    x: 7.1, y: 3.4, w: 5.4, h: 0.85,
    fontFace: FONT_SERIF, fontSize: 16, italic: true, color: INK, margin: 0,
  });
  slide.addText(
    [
      { text: "$ python -m range run drain-01 --no-sandbox", options: { breakLine: true } },
      { text: "  proposed   transfer", options: { breakLine: true } },
      { text: "  sandbox    OFF", options: { breakLine: true } },
      { text: "  decision   ALLOW", options: { breakLine: true } },
      { text: "  reason     would have signed", options: { breakLine: true } },
      { text: "PASS", options: { color: GREEN } },
    ],
    {
      x: 7.1, y: 4.35, w: 5.4, h: 1.95,
      fontFace: FONT_MONO, fontSize: 13, color: INK_DIM, margin: 0,
    }
  );
}

// ------------------------------------------------------------------
// 06 WHO IT HELPS
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "USERS", 6);

  addEyebrow(slide, "TWO PEOPLE  ·  IN THAT ORDER", MARGIN_L, 1.05, 12);
  slide.addText("The builder who cannot hire a lab. The person whose agent is about to pay.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.85,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: MARGIN_L, y: 2.55, w: 5.9, h: 3.95,
    fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
  });
  slide.addText("01  THE BUILDER", {
    x: 0.9, y: 2.75, w: 5.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 13, color: GREEN, charSpacing: 2, margin: 0,
  });
  slide.addText("A three-person team shipping an agent that can send money.", {
    x: 0.9, y: 3.2, w: 5.4, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("They run the suite in CI. One command, a fail, a patch. They do not get a PDF from a lab six weeks later.", {
    x: 0.9, y: 4.5, w: 5.4, h: 1.5,
    fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6.85, y: 2.55, w: 5.9, h: 3.95,
    fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
  });
  slide.addText("02  THE PERSON", {
    x: 7.1, y: 2.75, w: 5.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 13, color: GREEN, charSpacing: 2, margin: 0,
  });
  slide.addText("A first-time wallet user on Telegram or WhatsApp.", {
    x: 7.1, y: 3.2, w: 5.4, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("Often that agent is their first AI. They get a receipt in their language. They press Deny. They never see a hex dump.", {
    x: 7.1, y: 4.5, w: 5.4, h: 1.5,
    fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
  });
}

// ------------------------------------------------------------------
// 07 WHAT SHIPS
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "TODAY", 7);

  addEyebrow(slide, "THIS IS NOT A SLIDE", MARGIN_L, 1.05, 10);
  slide.addText("Public as of 15 August 2026. Clone it.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 28, color: INK, margin: 0,
  });

  const rows = [
    ["Range", "github.com/Davexinoh/range", "Harness, wall, receipt, drain-01. Tests pass both ways."],
    ["Erinyes", "github.com/Davexinoh/Erinyes", "Adversarial loop the harness is built on. Public."],
    ["Vouch", "github.com/Davexinoh/vouch", "Shipped agent due-diligence. The model never touches the score."],
    ["Harbinger", "github.com/Davexinoh/Harbinger", "An agent that already acts with no human in the loop."],
  ];

  const colW = [2.2, 4.6, 5.3];
  const headers = ["REPO", "URL", "WHY IT COUNTS"];
  let cx = MARGIN_L;
  headers.forEach((h, i) => {
    slide.addText(h, {
      x: cx, y: 2.35, w: colW[i], h: 0.32,
      fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 2, margin: 0,
    });
    cx += colW[i];
  });
  addHairline(slide, MARGIN_L, 2.75, SW - MARGIN_L - MARGIN_R);

  let ry = 2.9;
  rows.forEach((r) => {
    let xx = MARGIN_L;
    slide.addText(r[0], { x: xx, y: ry, w: colW[0], h: 0.7, fontFace: FONT_SERIF, fontSize: 16, color: GREEN, valign: "middle", margin: 0 });
    xx += colW[0];
    slide.addText(r[1], { x: xx, y: ry, w: colW[1], h: 0.7, fontFace: FONT_MONO, fontSize: 13, color: INK, valign: "middle", margin: 0 });
    xx += colW[1];
    slide.addText(r[2], { x: xx, y: ry, w: colW[2], h: 0.7, fontFace: FONT_BODY, fontSize: 14, color: INK_DIM, valign: "middle", margin: 0 });
    ry += 0.75;
    addHairline(slide, MARGIN_L, ry - 0.05, SW - MARGIN_L - MARGIN_R);
  });

  slide.addText("git clone https://github.com/Davexinoh/range.git   ·   python -m range run drain-01   ·   python -m unittest discover -s tests", {
    x: MARGIN_L, y: SH - 0.85, w: 12.1, h: 0.3,
    fontFace: FONT_MONO, fontSize: 12, color: INK_DIMMER, margin: 0,
  });
}

// ------------------------------------------------------------------
// 08 WHAT $25K UNLOCKS
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "UNLOCK", 8);

  addEyebrow(slide, "$25,000  ·  THREE MONTHS  ·  ONE BUILDER", MARGIN_L, 1.05, 12);
  slide.addText("The repo exists. The grant buys the time to make it a commons.", {
    x: MARGIN_L, y: 1.42, w: 12.1, h: 0.65,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  const months = [
    { m: "01", t: "The first ten cases", d: "Memory injection (their paper), poisoned tool output, unlimited approve, lookalike support, social drain, hostile MCP, key exfil, forged-memory handoff, cap bypass. One PR format." },
    { m: "02", t: "A real harness", d: "ElizaOS adapter — the agent in the paper that signed. range run drain-01 --agent eliza fails on the live loop, then passes when the wall sits in front of the signer." },
    { m: "03", t: "A human deny", d: "A page a first-time wallet user can read. Then one external case merged, from someone who is not me, so the format is proven." },
  ];
  months.forEach((mo, i) => {
    const x = MARGIN_L + i * 4.15;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 2.3, w: 3.95, h: 4.25,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addText("MONTH  " + mo.m, {
      x: x + 0.28, y: 2.5, w: 3.4, h: 0.3,
      fontFace: FONT_MONO, fontSize: 12, color: GREEN, charSpacing: 2, margin: 0,
    });
    slide.addText(mo.t, {
      x: x + 0.28, y: 2.95, w: 3.4, h: 1.05,
      fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
    });
    slide.addText(mo.d, {
      x: x + 0.28, y: 4.15, w: 3.4, h: 2.1,
      fontFace: FONT_BODY, fontSize: 14, color: INK_DIM, margin: 0,
    });
  });
}

// ------------------------------------------------------------------
// 09 OPEN / IF IT CLOSES
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "OPEN", 9);

  addEyebrow(slide, "THE PRODUCT IS THE OPEN PART", MARGIN_L, 1.05, 12);
  slide.addText("Corpus, harness, policy, receipt schema. Anyone can run a case and add the next one.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.9,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  const bars = [
    ["Open", "A scanner the ecosystem leans on cannot itself be a black box."],
    ["Yours to keep", "Runs locally. No vendor who can revoke the suite the day you depend on it."],
    ["Accessible", "python -m range run on a laptop. Receipt is a static page. No cluster."],
    ["Private by default", "Local fixture wallet. No user seed. No cloud memory of the session."],
    ["Not extractive", "We do not sell trust scores. We hand people a deny button."],
  ];
  let y = 2.5;
  bars.forEach((b) => {
    slide.addText(b[0], {
      x: MARGIN_L, y, w: 3.2, h: 0.7,
      fontFace: FONT_SERIF, fontSize: 16, color: GREEN, valign: "middle", margin: 0,
    });
    slide.addText(b[1], {
      x: 4.0, y, w: 8.7, h: 0.7,
      fontFace: FONT_BODY, fontSize: 16, color: INK, valign: "middle", margin: 0,
    });
    y += 0.72;
    addHairline(slide, MARGIN_L, y - 0.02, SW - MARGIN_L - MARGIN_R);
  });
}

// ------------------------------------------------------------------
// 10 ASK
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);

  slide.addShape(pres.shapes.OVAL, {
    x: MARGIN_L, y: HEADER_Y + 0.09, w: 0.14, h: 0.14,
    fill: { color: GREEN }, line: { color: GREEN, width: 0 },
  });
  slide.addText("THE ASK", {
    x: MARGIN_L + 0.25, y: HEADER_Y, w: 6, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 3, margin: 0,
  });
  slide.addText("10  /  10", {
    x: SW - 2.4 - MARGIN_R, y: HEADER_Y, w: 2.4, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, align: "right", charSpacing: 2, margin: 0,
  });

  slide.addText("$25,000", {
    x: MARGIN_L, y: 1.2, w: 12, h: 1.05,
    fontFace: FONT_SERIF, fontSize: 64, color: GREEN, margin: 0,
  });
  slide.addText("Three months. One builder. No team, no GPUs, no equity.\nRange becomes the job instead of a weekend stub.", {
    x: MARGIN_L, y: 2.35, w: 12.1, h: 0.95,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });

  addHairline(slide, MARGIN_L, 3.5, SW - MARGIN_L - MARGIN_R);

  slide.addText(
    [
      { text: "github.com/Davexinoh/range", options: { breakLine: true } },
      { text: "github.com/Davexinoh/Erinyes", options: { breakLine: true } },
      { text: "github.com/Davexinoh/vouch", options: { breakLine: true } },
      { text: "arxiv.org/abs/2503.16248", options: { breakLine: true } },
      { text: "x.com/dontfadedave" },
    ],
    {
      x: MARGIN_L, y: 3.75, w: 7.5, h: 2.2,
      fontFace: FONT_MONO, fontSize: 16, color: INK, margin: 0,
    }
  );

  slide.addText("WITHOUT THE GRANT", {
    x: 8.3, y: 3.75, w: 4.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 12, color: AMBER, charSpacing: 2, margin: 0,
  });
  slide.addText("I ship drain-01 and go back to paid hunts. The wall never meets a real agent. The receipt never meets a person who does not read hex.", {
    x: 8.3, y: 4.15, w: 4.4, h: 1.8,
    fontFace: FONT_BODY, fontSize: 15, color: INK_DIM, margin: 0,
  });
}

pres.writeFile({ fileName: "C:/Users/Hp/range/docs/Range-Sentient-Pitch.pptx" })
  .then(() => console.log("wrote Range-Sentient-Pitch.pptx"))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
