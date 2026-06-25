#!/usr/bin/env node
/*
 * build_racd_docx.js — Build an Edgar Allan brand-styled
 * Requirements & Acceptance Criteria Document (.docx) from a JSON content file.
 *
 * Usage:
 *   node build_racd_docx.js <content.json> <output.docx>
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * content.json schema
 * ─────────────────────────────────────────────────────────────────────────────
 * {
 *   "title":      "Resource Hub Search & Filtering",
 *   "subtitle":   "Requirements & Acceptance Criteria",   // optional
 *   "client":     "Northwind Health",
 *   "project":    "Northwind Marketing Site",             // optional
 *   "version":    "0.1",
 *   "date":       "2026-06-25",
 *   "author":     "Jane Doe",
 *   "status":     "For Approval",                          // Draft | For Approval | Approved
 *   "approvals":  [                                         // optional approval-status table rows
 *     { "name": "Client Lead", "role": "Approver", "status": "Pending", "date": "" }
 *   ],
 *   "sections": [
 *     { "label": "01", "heading": "Purpose & Background", "blocks": [ <block>, ... ] }, ...
 *   ]
 * }
 *
 * Blocks (shared with prose sections):
 *   { "type": "p",       "text": "..." }
 *   { "type": "h2",      "text": "..." }
 *   { "type": "h3",      "text": "..." }
 *   { "type": "bullets", "items": ["...", ...] }
 *   { "type": "numbers", "items": ["...", ...] }
 *   { "type": "callout", "text": "..." }                    // blue-pale box (assumptions / notes)
 *   { "type": "table",   "headers": [...], "rows": [[...], ...] }
 *   { "type": "appendix_note" }
 *
 * Requirements + acceptance criteria use dedicated block types:
 *
 *   // A functional requirement with a stable ID. Acceptance criteria reference these IDs.
 *   { "type": "requirement",
 *     "id": "FR-01",
 *     "title": "Instant search",
 *     "description": "Visitors can search all Resource Hub items.",
 *     "priority": "Must",                                  // Must | Should | Could | Won't (MoSCoW), optional
 *     "criteria": [                                         // acceptance criteria for THIS requirement
 *       { "id": "AC-01", "given": "a visitor on the Resource Hub page",
 *         "when": "they type a query into the search box",
 *         "then": "matching results update without a page reload" },
 *       ...
 *     ]
 *   }
 *
 *   // A traceability matrix mapping requirement IDs → acceptance criteria IDs.
 *   { "type": "traceability" }   // auto-built from all "requirement" blocks seen so far
 *
 * Inline emphasis: **double asterisks** → semibold (brand-correct emphasis; never color).
 */

const fs = require("fs");
const path = require("path");

let docx;
try { docx = require("docx"); }
catch (e) {
  try { docx = require(path.join(__dirname, "node_modules", "docx")); }
  catch (e2) {
    console.error("ERROR: 'docx' not installed. Run: npm install docx --prefix " + __dirname);
    process.exit(1);
  }
}

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, BorderStyle, WidthType,
  ShadingType, HeadingLevel, PageNumber, PageBreak, VerticalAlign, ImageRun,
  TabStopType,
} = docx;

// ── EA Brand tokens ─────────────────────────────────────────────────────────
const C = {
  blue: "2B4EF0", blueDark: "1A38D4", bluePale: "EEF1FE",
  cream: "FEFFF8", creamDark: "F6F4EA",
  ink: "111111", inkMid: "555550", inkLight: "8A8880",
  white: "FFFFFF", border: "E2DDD5", amber: "E89B20",
  green: "1A7A40", greenPale: "E8F5EE",
};
const FONT = "Epilogue";
const FONT_SERIF = "Petrona";
const CONTENT_WIDTH = 9360; // US Letter, 1" margins

// ── Logo assets ─────────────────────────────────────────────────────────────
const ASSETS_DIR = path.join(__dirname, "..", "assets");
const LOGO_WHITE = path.join(ASSETS_DIR, "ea-logo-white.png");
const LOGO_BLUE = path.join(ASSETS_DIR, "ea-logo-blue.png");
const LOGO_ASPECT = 240 / 1921;
function logoRun(file, widthPx) {
  return new ImageRun({ data: fs.readFileSync(file), type: "png",
    transformation: { width: widthPx, height: Math.round(widthPx * LOGO_ASPECT) } });
}

// ── inline runs with **bold** parsing ───────────────────────────────────────
function runs(text, base = {}) {
  const out = [];
  String(text).split(/(\*\*[^*]+\*\*)/g).forEach((part) => {
    if (!part) return;
    if (part.startsWith("**") && part.endsWith("**"))
      out.push(new TextRun({ ...base, text: part.slice(2, -2), bold: true }));
    else out.push(new TextRun({ ...base, text: part }));
  });
  if (!out.length) out.push(new TextRun({ ...base, text: "" }));
  return out;
}

// ── primitives ──────────────────────────────────────────────────────────────
function body(text) {
  return new Paragraph({ spacing: { after: 160, line: 330 },
    children: runs(text, { font: FONT, size: 22, color: C.inkMid }) });
}
function sectionLabel(text) {
  return new Paragraph({ spacing: { before: 120, after: 60 }, children: [
    new TextRun({ font: FONT, size: 20, bold: true, color: C.blue, text: "—  " }),
    new TextRun({ font: FONT, size: 20, bold: true, color: C.blue, text: String(text).toUpperCase(), characterSpacing: 30 }),
  ] });
}
function h1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 80, after: 120 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: C.blue, space: 6 } },
    children: runs(text, { font: FONT, size: 40, bold: true, color: C.ink }) });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 220, after: 100 },
    children: runs(text, { font: FONT, size: 30, bold: true, color: C.ink }) });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, spacing: { before: 160, after: 80 },
    children: runs(text, { font: FONT, size: 24, bold: true, color: C.ink }) });
}
function bullet(text) {
  return new Paragraph({ numbering: { reference: "ea-bullets", level: 0 }, spacing: { after: 60, line: 320 },
    children: runs(text, { font: FONT, size: 22, color: C.inkMid }) });
}
function numbered(text, reference) {
  return new Paragraph({ numbering: { reference: reference || "ea-numbers", level: 0 }, spacing: { after: 60, line: 320 },
    children: runs(text, { font: FONT, size: 22, color: C.inkMid }) });
}

// dynamic numbering so each numbered list restarts at 1
const numberingConfigs = [
  { reference: "ea-bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] },
];
let numCounter = 0;
function newNumberRef() {
  const ref = "ea-numbers-" + (numCounter++);
  numberingConfigs.push({ reference: ref, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] });
  return ref;
}

function callout(text) {
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA }, columnWidths: [CONTENT_WIDTH],
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: C.blue },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: C.blue },
      left: { style: BorderStyle.SINGLE, size: 24, color: C.blue },
      right: { style: BorderStyle.SINGLE, size: 4, color: C.blue },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: C.bluePale },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: C.bluePale },
    },
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      shading: { fill: C.bluePale, type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 120, bottom: 120, left: 200, right: 160 },
      children: [new Paragraph({ spacing: { after: 0, line: 300 }, children: runs(text, { font: FONT, size: 21, color: C.ink }) })],
    })] })],
  });
}

function genericTable(headers, rows) {
  const n = headers.length;
  const colW = Math.floor(CONTENT_WIDTH / n);
  const widths = Array(n).fill(colW); widths[n - 1] = CONTENT_WIDTH - colW * (n - 1);
  const cb = { style: BorderStyle.SINGLE, size: 2, color: C.border };
  const borders = { top: cb, bottom: cb, left: cb, right: cb };
  const headerRow = new TableRow({ tableHeader: true, children: headers.map((h, i) => new TableCell({
    width: { size: widths[i], type: WidthType.DXA }, shading: { fill: C.bluePale, type: ShadingType.CLEAR, color: "auto" },
    margins: { top: 90, bottom: 90, left: 140, right: 140 }, borders, verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: runs(h, { font: FONT, size: 20, bold: true, color: C.ink }) })],
  })) });
  const bodyRows = rows.map((r, ri) => new TableRow({ children: r.map((cell, ci) => new TableCell({
    width: { size: widths[ci], type: WidthType.DXA },
    shading: ri % 2 === 1 ? { fill: C.creamDark, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 80, bottom: 80, left: 140, right: 140 }, borders, verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ children: runs(cell, { font: FONT, size: 20, color: C.inkMid }) })],
  })) }));
  return new Table({ width: { size: CONTENT_WIDTH, type: WidthType.DXA }, columnWidths: widths, rows: [headerRow, ...bodyRows] });
}

// ── requirement registry (for traceability matrix) ──────────────────────────
const requirements = []; // { id, title, criteriaIds: [] }

function priorityPill(priority) {
  if (!priority) return [];
  return [new TextRun({ font: FONT, size: 16, bold: true, color: C.blue, text: "   " + priority.toUpperCase(), characterSpacing: 20 })];
}

// Render a single functional requirement with its acceptance criteria.
function requirementBlock(b) {
  const els = [];
  const critIds = (b.criteria || []).map((c) => c.id).filter(Boolean);
  requirements.push({ id: b.id || "(unnumbered)", title: b.title || "", criteriaIds: critIds });

  // Requirement heading line: ID + title (+ optional priority)
  els.push(new Paragraph({
    spacing: { before: 200, after: 60 },
    keepNext: true,
    children: [
      new TextRun({ font: FONT, size: 24, bold: true, color: C.blue, text: (b.id ? b.id + "  " : "") }),
      ...runs(b.title || "", { font: FONT, size: 24, bold: true, color: C.ink }),
      ...priorityPill(b.priority),
    ],
  }));
  if (b.description) els.push(body(b.description));

  // Acceptance criteria as an ID-keyed Given/When/Then table
  if (b.criteria && b.criteria.length) {
    els.push(new Paragraph({ spacing: { before: 40, after: 60 },
      children: [new TextRun({ font: FONT, size: 18, bold: true, color: C.inkLight, text: "ACCEPTANCE CRITERIA", characterSpacing: 24 })] }));

    const idW = 1100, gwtW = CONTENT_WIDTH - idW;
    const cb = { style: BorderStyle.SINGLE, size: 2, color: C.border };
    const borders = { top: cb, bottom: cb, left: cb, right: cb };
    const rows = [];
    b.criteria.forEach((c, ri) => {
      const gwt = [];
      const line = (lbl, val) => new Paragraph({ spacing: { after: 30, line: 290 }, children: [
        new TextRun({ font: FONT, size: 18, bold: true, color: C.blue, text: lbl + " " }),
        ...runs(val || "", { font: FONT, size: 20, color: C.inkMid }),
      ] });
      if (c.given) gwt.push(line("GIVEN", c.given));
      if (c.when) gwt.push(line("WHEN", c.when));
      if (c.then) gwt.push(line("THEN", c.then));
      if (!gwt.length && c.text) gwt.push(new Paragraph({ children: runs(c.text, { font: FONT, size: 20, color: C.inkMid }) }));
      rows.push(new TableRow({ children: [
        new TableCell({ width: { size: idW, type: WidthType.DXA },
          shading: { fill: C.bluePale, type: ShadingType.CLEAR, color: "auto" },
          margins: { top: 90, bottom: 90, left: 120, right: 100 }, borders, verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({ children: [new TextRun({ font: FONT, size: 20, bold: true, color: C.ink, text: c.id || ("AC-" + (ri + 1)) })] })] }),
        new TableCell({ width: { size: gwtW, type: WidthType.DXA },
          margins: { top: 90, bottom: 90, left: 140, right: 140 }, borders, verticalAlign: VerticalAlign.TOP,
          children: gwt }),
      ] }));
    });
    els.push(new Table({ width: { size: CONTENT_WIDTH, type: WidthType.DXA }, columnWidths: [idW, gwtW], rows }));
    els.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
  }
  return els;
}

function traceabilityBlock() {
  const headers = ["Requirement", "Title", "Acceptance criteria"];
  const rows = requirements.map((r) => [r.id, r.title, (r.criteriaIds.length ? r.criteriaIds.join(", ") : "—")]);
  if (!rows.length) rows.push(["—", "No requirements defined", "—"]);
  return [genericTable(headers, rows), new Paragraph({ spacing: { after: 140 }, children: [] })];
}

const APPENDIX_NOTE = "This appendix is intended for technical reviewers and maintainers and may be omitted from a client executive summary.";

function renderBlock(b) {
  switch (b.type) {
    case "p": return [body(b.text)];
    case "h2": return [h2(b.text)];
    case "h3": return [h3(b.text)];
    case "bullets": return (b.items || []).map(bullet);
    case "numbers": { const ref = newNumberRef(); return (b.items || []).map((it) => numbered(it, ref)); }
    case "callout": return [callout(b.text), new Paragraph({ spacing: { after: 120 }, children: [] })];
    case "table": return [genericTable(b.headers || [], b.rows || []), new Paragraph({ spacing: { after: 140 }, children: [] })];
    case "requirement": return requirementBlock(b);
    case "traceability": return traceabilityBlock();
    case "appendix_note": return [new Paragraph({ spacing: { after: 160 },
      children: [new TextRun({ font: FONT, size: 18, italics: true, color: C.inkLight, text: APPENDIX_NOTE })] })];
    default: return [body(b.text || "")];
  }
}

// ── cover ───────────────────────────────────────────────────────────────────
function coverBlock(meta) {
  const metaLine = (lbl, val) => new Paragraph({ spacing: { after: 40 }, children: [
    new TextRun({ font: FONT, size: 18, bold: true, color: C.white, text: lbl + "  ", characterSpacing: 20 }),
    new TextRun({ font: FONT, size: 20, color: C.white, text: val || "—" }),
  ] });
  const inner = new TableCell({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    shading: { fill: C.blue, type: ShadingType.CLEAR, color: "auto" },
    margins: { top: 520, bottom: 520, left: 420, right: 420 },
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: C.blue }, bottom: { style: BorderStyle.NONE, size: 0, color: C.blue },
      left: { style: BorderStyle.NONE, size: 0, color: C.blue }, right: { style: BorderStyle.NONE, size: 0, color: C.blue },
    },
    children: [
      new Paragraph({ spacing: { after: 60 }, children: [logoRun(LOGO_WHITE, 200)] }),
      new Paragraph({ spacing: { before: 200, after: 60 }, children: [new TextRun({ font: FONT, size: 18, bold: true, color: C.white, text: (meta.subtitle || "REQUIREMENTS & ACCEPTANCE CRITERIA").toUpperCase(), characterSpacing: 30 })] }),
      new Paragraph({ spacing: { after: 260 }, children: runs(meta.title || "Untitled", { font: FONT, size: 64, bold: true, color: C.white }) }),
      metaLine("CLIENT", meta.client),
      ...(meta.project ? [metaLine("PROJECT", meta.project)] : []),
      metaLine("VERSION", meta.version || "0.1"),
      metaLine("DATE", meta.date || new Date().toISOString().slice(0, 10)),
      ...(meta.author ? [metaLine("AUTHOR", meta.author)] : []),
      metaLine("STATUS", meta.status || "Draft"),
    ],
  });
  return new Table({ width: { size: CONTENT_WIDTH, type: WidthType.DXA }, columnWidths: [CONTENT_WIDTH], rows: [new TableRow({ children: [inner] })] });
}

// optional approval-status table (not a signature block)
function approvalsTable(approvals) {
  const headers = ["Name", "Role", "Status", "Date"];
  const rows = approvals.map((a) => [a.name || "", a.role || "", a.status || "Pending", a.date || ""]);
  return [
    sectionLabel("Approval status"),
    new Paragraph({ spacing: { after: 100 }, children: runs("This document is the agreed definition of done for the implementation below. Development proceeds once the client records approval here.", { font: FONT, size: 22, color: C.inkMid }) }),
    genericTable(headers, rows),
    new Paragraph({ spacing: { after: 160 }, children: [] }),
  ];
}

// ── main ──────────────────────────────────────────────────────────────────
function main() {
  const [, , contentPath, outPath] = process.argv;
  if (!contentPath || !outPath) { console.error("Usage: node build_racd_docx.js <content.json> <output.docx>"); process.exit(1); }
  const meta = JSON.parse(fs.readFileSync(contentPath, "utf8"));
  const children = [];

  children.push(coverBlock(meta));
  children.push(new Paragraph({ children: [new PageBreak()] }));

  if (Array.isArray(meta.approvals) && meta.approvals.length) {
    approvalsTable(meta.approvals).forEach((el) => children.push(el));
  }

  (meta.sections || []).forEach((sec) => {
    if (sec.label) children.push(sectionLabel(sec.label));
    children.push(h1(sec.heading || ""));
    (sec.blocks || []).forEach((b) => renderBlock(b).forEach((el) => children.push(el)));
    children.push(new Paragraph({ spacing: { after: 80 }, children: [] }));
  });

  const docTitle = meta.title || "Requirements & Acceptance Criteria";

  const doc = new Document({
    styles: {
      default: { document: { run: { font: FONT, size: 22, color: C.inkMid } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 40, bold: true, color: C.ink }, paragraph: { spacing: { before: 80, after: 120 }, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 30, bold: true, color: C.ink }, paragraph: { spacing: { before: 220, after: 100 }, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 24, bold: true, color: C.ink }, paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2 } },
      ],
    },
    numbering: { config: numberingConfigs },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      headers: { default: new Header({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
        border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: C.border, space: 4 } },
        children: [ logoRun(LOGO_BLUE, 92), new TextRun({ text: "\t" }),
          new TextRun({ font: FONT, size: 16, color: C.inkLight, text: docTitle, characterSpacing: 16 }) ],
      })] }) },
      footers: { default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER, children: [
          new TextRun({ font: FONT, size: 16, color: C.inkLight, text: "Edgar Allan   •   " }),
          new TextRun({ font: FONT, size: 16, color: C.inkLight, children: ["Page ", PageNumber.CURRENT] }),
        ] })] }) },
      children,
    }],
  });

  Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(outPath, buf); console.log("Wrote " + outPath); });
}

main();
