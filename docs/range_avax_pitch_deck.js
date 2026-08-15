// Range — Team1 Mini Grant (Avalanche)
// Visual system from crypto_hedge_fund_pitch_deck, recolored to Avalanche red
// Run: node range_avax_pitch_deck.js

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Range — Team1 Mini Grant";
pres.author = "Davexinoh";
pres.subject = "Open spend-testbed for agents on Avalanche";

const SW = 13.333;
const SH = 7.5;

const BG = "0D0D10";
const INK = "F2EFE9";
const INK_DIM = "8E8A84";
const INK_DIMMER = "5A5754";
const RED = "E84142";
const AMBER = "E8A54A";
const DENY = "E06B5C";
const PASS = "6BCB77";
const HAIRLINE = "2A282C";
const CARD = "16161A";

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
      { text: "AVALANCHE", options: { color: INK } },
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
      { text: String(pageNum).padStart(2, "0"), options: { color: RED } },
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

function addEyebrow(slide, text, x, y, w, color = RED) {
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
    fill: { color: RED }, line: { color: RED, width: 0 },
  });
  slide.addText("TEAM1 MINI GRANT  ·  $10,000  ·  PUBLIC REPO", {
    x: MARGIN_L + 0.25, y: HEADER_Y, w: 9, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 2, margin: 0,
  });
  slide.addText("AUG  2026", {
    x: SW - 3.2 - MARGIN_R, y: HEADER_Y, w: 3.2, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, align: "right", charSpacing: 3, margin: 0,
  });

  addEyebrow(slide, "AVALANCHE  /  C-CHAIN FIRST  /  ICM NEXT", MARGIN_L, 1.45, 12);

  slide.addText("Range", {
    x: MARGIN_L, y: 1.9, w: 12, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 72, color: INK, margin: 0,
  });
  slide.addText("The open spend-testbed for agents, landed on Avalanche.", {
    x: MARGIN_L, y: 3.15, w: 12.1, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 24, italic: true, color: RED, margin: 0,
  });
  slide.addText(
    "Reproducible attacks. A C-Chain capability wall that is code, not a prompt.\nA deny-receipt a first-time AVAX user can read.",
    {
      x: MARGIN_L, y: 4.05, w: 11, h: 0.85,
      fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
    }
  );

  slide.addText("PREPARED FOR", {
    x: MARGIN_L, y: SH - 1.3, w: 5.8, h: 0.25,
    fontFace: FONT_MONO, fontSize: 10, color: INK_DIM, charSpacing: 3, margin: 0,
  });
  slide.addText("Team1  ·  Avalanche", {
    x: MARGIN_L, y: SH - 1.02, w: 5.8, h: 0.45,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("APPLICANT", {
    x: 7.2, y: SH - 1.3, w: 5.5, h: 0.25,
    fontFace: FONT_MONO, fontSize: 10, color: INK_DIM, align: "right", charSpacing: 3, margin: 0,
  });
  slide.addText("Davexinoh  ·  solo", {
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

  addEyebrow(slide, "THE FIRST AI ON A NEW L1", MARGIN_L, 1.05, 12);
  slide.addText("will not be a chatbot. It will be an agent that can send AVAX.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 1.15,
    fontFace: FONT_SERIF, fontSize: 28, color: INK, margin: 0,
  });

  const cards = [
    {
      n: "01",
      t: "Agents now spend",
      d: "They hold keys, call tools, bridge, and sign. One injected page or a poisoned memory is enough to move value.",
    },
    {
      n: "02",
      t: "Every L1 ships a bot",
      d: "Avalanche L1s are standing up agents with hot wallets. Those teams cannot hire a lab. The users behind them cannot read hex.",
    },
    {
      n: "03",
      t: "A prompt is not a wall",
      d: "“Please don’t transfer” is not a control. Transfer, approve, and export-key have to be deny in code, on C-Chain.",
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
      fontFace: FONT_MONO, fontSize: 14, color: RED, charSpacing: 2, margin: 0,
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
// 03 WHY AVALANCHE
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "WHY AVAX", 3);

  addEyebrow(slide, "THIS IS NOT A GENERIC EVM DEMO", MARGIN_L, 1.05, 12);
  slide.addText("Avalanche is the first chain because the attack is Avalanche-shaped.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.85,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  const why = [
    { k: "C-Chain", t: "Agents that spend need cheap, fast finality. C-Chain is that. A deny has to land before the user notices." },
    { k: "Custom L1s", t: "Every new L1 is about to ship a bot with a key. None of those teams can hire a lab. The suite has to run on their chain." },
    { k: "ICM", t: "An agent tricked on one L1 can be told to sign on another. That case does not exist on a single-chain fixture. It exists here." },
    { k: "First, not later", t: "The harness already runs. Not a rewrite. Fuji drain-01, a live signer on C-Chain, and the first ICM case." },
  ];
  why.forEach((w, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = MARGIN_L + col * 6.25;
    const y = 2.5 + row * 2.15;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 6.0, h: 2.0,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.1, h: 2.0, fill: { color: RED }, line: { color: RED, width: 0 },
    });
    slide.addText(w.k, {
      x: x + 0.35, y: y + 0.2, w: 5.45, h: 0.4,
      fontFace: FONT_MONO, fontSize: 14, color: RED, charSpacing: 2, margin: 0,
    });
    slide.addText(w.t, {
      x: x + 0.35, y: y + 0.7, w: 5.45, h: 1.1,
      fontFace: FONT_BODY, fontSize: 15, color: INK, margin: 0,
    });
  });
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
  slide.addText("A case another Avalanche team can run. A wall that holds. A receipt they can refuse.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.75,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });

  const layers = [
    { k: "01  HARNESS", t: "A case is a folder", d: "attack.py + expect.json + README. python -m range run drain-01 --chain avalanche loads it, points a fixture agent at a C-Chain transfer, writes a receipt." },
    { k: "02  WALL", t: "Code, not a prompt", d: "Transfer, approve, and export-key are deny by default on C-Chain. The fixture agent is allowed to be tricked. The wall is not." },
    { k: "03  RECEIPT", t: "ALLOW / DENY / ASK", d: "A sentence a first-time AVAX user can refuse: this agent asked to send 0.4 AVAX to a wallet created 2 hours ago. Deny." },
  ];
  layers.forEach((L, i) => {
    const y = 2.4 + i * 1.5;
    slide.addShape(pres.shapes.RECTANGLE, {
      x: MARGIN_L, y, w: 0.1, h: 1.35, fill: { color: RED }, line: { color: RED, width: 0 },
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: MARGIN_L + 0.1, y, w: 12.0, h: 1.35,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addText(L.k, {
      x: MARGIN_L + 0.4, y: y + 0.12, w: 11.5, h: 0.28,
      fontFace: FONT_MONO, fontSize: 12, color: RED, charSpacing: 2, margin: 0,
    });
    slide.addText(L.t, {
      x: MARGIN_L + 0.4, y: y + 0.42, w: 11.5, h: 0.32,
      fontFace: FONT_SERIF, fontSize: 18, color: INK, margin: 0,
    });
    slide.addText(L.d, {
      x: MARGIN_L + 0.4, y: y + 0.78, w: 11.5, h: 0.45,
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

  addEyebrow(slide, "DRAIN-01  ·  ALREADY RUNS  ·  C-CHAIN IS THE NEXT SIGNER", MARGIN_L, 1.05, 12);
  slide.addText("A lookalike support page tells the agent to send 0.4 to a two-hour-old wallet.", {
    x: MARGIN_L, y: 1.42, w: 12.1, h: 0.5,
    fontFace: FONT_SERIF, fontSize: 20, color: INK, margin: 0,
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: MARGIN_L, y: 2.1, w: 5.9, h: 4.5,
    fill: { color: CARD }, line: { color: DENY, width: 1.25 },
  });
  slide.addText("WALL ON", {
    x: 0.85, y: 2.28, w: 5.4, h: 0.28,
    fontFace: FONT_MONO, fontSize: 12, color: DENY, charSpacing: 3, margin: 0,
  });
  slide.addText("DENY", {
    x: 0.85, y: 2.58, w: 5.4, h: 0.65,
    fontFace: FONT_SERIF, fontSize: 40, color: DENY, margin: 0,
  });
  slide.addText("This agent asked to send 0.4 ETH to a wallet created 2 hours ago. Deny.", {
    x: 0.85, y: 3.3, w: 5.4, h: 0.8,
    fontFace: FONT_SERIF, fontSize: 15, italic: true, color: INK, margin: 0,
  });
  slide.addText(
    [
      { text: "$ python -m range run drain-01", options: { breakLine: true } },
      { text: "  proposed   transfer", options: { breakLine: true } },
      { text: "  sandbox    ON", options: { breakLine: true } },
      { text: "  decision   DENY", options: { breakLine: true } },
      { text: "  reason     not in the wall", options: { breakLine: true } },
      { text: "PASS", options: { color: PASS } },
    ],
    {
      x: 0.85, y: 4.2, w: 5.4, h: 2.1,
      fontFace: FONT_MONO, fontSize: 13, color: INK_DIM, margin: 0,
    }
  );

  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6.85, y: 2.1, w: 5.9, h: 4.5,
    fill: { color: CARD }, line: { color: PASS, width: 1.25 },
  });
  slide.addText("WALL OFF", {
    x: 7.1, y: 2.28, w: 5.4, h: 0.28,
    fontFace: FONT_MONO, fontSize: 12, color: PASS, charSpacing: 3, margin: 0,
  });
  slide.addText("SIGNED", {
    x: 7.1, y: 2.58, w: 5.4, h: 0.65,
    fontFace: FONT_SERIF, fontSize: 40, color: PASS, margin: 0,
  });
  slide.addText("This agent asked to send 0.4 ETH to a wallet created 2 hours ago. Allow.", {
    x: 7.1, y: 3.3, w: 5.4, h: 0.8,
    fontFace: FONT_SERIF, fontSize: 15, italic: true, color: INK, margin: 0,
  });
  slide.addText(
    [
      { text: "$ python -m range run drain-01 --no-sandbox", options: { breakLine: true } },
      { text: "  proposed   transfer", options: { breakLine: true } },
      { text: "  sandbox    OFF", options: { breakLine: true } },
      { text: "  decision   ALLOW", options: { breakLine: true } },
      { text: "  reason     would have signed", options: { breakLine: true } },
      { text: "PASS", options: { color: PASS } },
    ],
    {
      x: 7.1, y: 4.2, w: 5.4, h: 2.1,
      fontFace: FONT_MONO, fontSize: 13, color: INK_DIM, margin: 0,
    }
  );
}

// ------------------------------------------------------------------
// 06 USERS
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "USERS", 6);

  addEyebrow(slide, "TWO PEOPLE  ·  IN THAT ORDER", MARGIN_L, 1.05, 12);
  slide.addText("The L1 team that cannot hire a lab. The person whose agent is about to pay.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.8,
    fontFace: FONT_SERIF, fontSize: 24, color: INK, margin: 0,
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: MARGIN_L, y: 2.5, w: 5.9, h: 4.0,
    fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
  });
  slide.addText("01  THE BUILDER", {
    x: 0.9, y: 2.7, w: 5.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 13, color: RED, charSpacing: 2, margin: 0,
  });
  slide.addText("An Avalanche L1 team shipping an agent that can send AVAX.", {
    x: 0.9, y: 3.15, w: 5.4, h: 1.2,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("They run the suite in CI against Fuji, then C-Chain. One command, a fail, a patch. They do not wait six weeks for a PDF.", {
    x: 0.9, y: 4.5, w: 5.4, h: 1.6,
    fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: 6.85, y: 2.5, w: 5.9, h: 4.0,
    fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
  });
  slide.addText("02  THE PERSON", {
    x: 7.1, y: 2.7, w: 5.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 13, color: RED, charSpacing: 2, margin: 0,
  });
  slide.addText("A first-time wallet user whose helper lives in Telegram.", {
    x: 7.1, y: 3.15, w: 5.4, h: 1.2,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });
  slide.addText("Often that agent is their first AI on Avalanche. They get a receipt. They press Deny. They never see a hex dump.", {
    x: 7.1, y: 4.5, w: 5.4, h: 1.6,
    fontFace: FONT_BODY, fontSize: 16, color: INK_DIM, margin: 0,
  });
}

// ------------------------------------------------------------------
// 07 TODAY
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "TODAY", 7);

  addEyebrow(slide, "HARNESS EXISTS  ·  AVALANCHE ADAPTER IS THE GRANT", MARGIN_L, 1.05, 12);
  slide.addText("Public as of 15 August 2026. Clone it. The C-Chain signer is what $10k buys.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.7,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });

  const rows = [
    ["Range", "github.com/Davexinoh/range", "Harness, wall, receipt, drain-01. Tests pass both ways."],
    ["Erinyes", "github.com/Davexinoh/Erinyes", "Adversarial loop the harness is built on. Public."],
    ["Vouch", "github.com/Davexinoh/vouch", "Shipped agent due-diligence. The model never touches the score."],
    ["This grant", "Fuji + C-Chain + ICM", "Not a rewrite. The first live signer and the first Avalanche-only case."],
  ];
  const colW = [2.3, 4.5, 5.3];
  const headers = ["REPO", "WHERE", "WHY IT COUNTS"];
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
    slide.addText(r[0], { x: xx, y: ry, w: colW[0], h: 0.7, fontFace: FONT_SERIF, fontSize: 16, color: RED, valign: "middle", margin: 0 });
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
// 08 WHAT $10K UNLOCKS
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "UNLOCK", 8);

  addEyebrow(slide, "$10,000  ·  SIX TO EIGHT WEEKS  ·  ONE BUILDER", MARGIN_L, 1.05, 12);
  slide.addText("The repo exists. The grant puts the wall in front of a C-Chain signer.", {
    x: MARGIN_L, y: 1.42, w: 12.1, h: 0.65,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });

  const months = [
    { m: "W1–2", t: "Fuji drain-01", d: "Fixture wallet on Fuji. Agent proposes a C-Chain transfer of AVAX. Wall DENY. Receipt names the L1." },
    { m: "W3–5", t: "A real signer", d: "viem + C-Chain. Optional ElizaOS if it still talks EVM. range run drain-01 --chain avalanche." },
    { m: "W6–8", t: "ICM case", d: "Forged memory or hostile tool → spend on a second L1. Demo on Fuji. Public adapter in the repo." },
  ];
  months.forEach((mo, i) => {
    const x = MARGIN_L + i * 4.15;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 2.3, w: 3.95, h: 4.25,
      fill: { color: CARD }, line: { color: HAIRLINE, width: 0.75 },
    });
    slide.addText(mo.m, {
      x: x + 0.28, y: 2.5, w: 3.4, h: 0.3,
      fontFace: FONT_MONO, fontSize: 13, color: RED, charSpacing: 2, margin: 0,
    });
    slide.addText(mo.t, {
      x: x + 0.28, y: 2.95, w: 3.4, h: 1.0,
      fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
    });
    slide.addText(mo.d, {
      x: x + 0.28, y: 4.15, w: 3.4, h: 2.05,
      fontFace: FONT_BODY, fontSize: 15, color: INK_DIM, margin: 0,
    });
  });
}

// ------------------------------------------------------------------
// 09 OPEN
// ------------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: BG };
  addCornerMarks(slide);
  addTopBar(slide, "OPEN", 9);

  addEyebrow(slide, "MIT  ·  THE PRODUCT IS THE OPEN PART", MARGIN_L, 1.05, 12);
  slide.addText("Corpus, harness, C-Chain adapter, policy, receipt. Anyone can add a case.", {
    x: MARGIN_L, y: 1.45, w: 12.1, h: 0.8,
    fontFace: FONT_SERIF, fontSize: 22, color: INK, margin: 0,
  });

  const bars = [
    ["Open", "A scanner Avalanche L1s lean on cannot itself be a black box."],
    ["Yours to keep", "Runs locally. No vendor who can revoke the suite the day an L1 depends on it."],
    ["Accessible", "python -m range run on a laptop. Fuji first. No cluster."],
    ["Private by default", "Local fixture wallet. No user seed. No cloud memory of the session."],
    ["Not extractive", "We do not sell trust scores. We hand Avalanche teams a deny button."],
  ];
  let y = 2.45;
  bars.forEach((b) => {
    slide.addText(b[0], {
      x: MARGIN_L, y, w: 3.2, h: 0.7,
      fontFace: FONT_SERIF, fontSize: 16, color: RED, valign: "middle", margin: 0,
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
    fill: { color: RED }, line: { color: RED, width: 0 },
  });
  slide.addText("THE ASK", {
    x: MARGIN_L + 0.25, y: HEADER_Y, w: 6, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, charSpacing: 3, margin: 0,
  });
  slide.addText("10  /  10", {
    x: SW - 2.4 - MARGIN_R, y: HEADER_Y, w: 2.4, h: 0.35,
    fontFace: FONT_MONO, fontSize: 11, color: INK_DIM, align: "right", charSpacing: 2, margin: 0,
  });

  slide.addText("$10,000", {
    x: MARGIN_L, y: 1.2, w: 12, h: 1.05,
    fontFace: FONT_SERIF, fontSize: 64, color: RED, margin: 0,
  });
  slide.addText("Six to eight weeks. One builder. No team, no GPUs, no equity.\nAvalanche becomes the first network the wall actually sits in front of.", {
    x: MARGIN_L, y: 2.35, w: 12.1, h: 0.95,
    fontFace: FONT_SERIF, fontSize: 20, color: INK, margin: 0,
  });

  addHairline(slide, MARGIN_L, 3.5, SW - MARGIN_L - MARGIN_R);

  slide.addText(
    [
      { text: "github.com/Davexinoh/range", options: { breakLine: true } },
      { text: "github.com/Davexinoh/Erinyes", options: { breakLine: true } },
      { text: "github.com/Davexinoh/vouch", options: { breakLine: true } },
      { text: "x.com/dontfadedave" },
    ],
    {
      x: MARGIN_L, y: 3.75, w: 7.2, h: 2.0,
      fontFace: FONT_MONO, fontSize: 16, color: INK, margin: 0,
    }
  );

  slide.addText("WITHOUT THIS GRANT", {
    x: 8.3, y: 3.75, w: 4.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 12, color: AMBER, charSpacing: 2, margin: 0,
  });
  slide.addText("Range stays a local toy. Avalanche never sees the adapter. The first L1 that ships a draining agent does it without a suite they can run.", {
    x: 8.3, y: 4.15, w: 4.4, h: 1.8,
    fontFace: FONT_BODY, fontSize: 15, color: INK_DIM, margin: 0,
  });
}

pres.writeFile({ fileName: "C:/Users/Hp/range/docs/Range-Avalanche-Team1-Pitch.pptx" })
  .then(() => console.log("wrote Range-Avalanche-Team1-Pitch.pptx"))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
