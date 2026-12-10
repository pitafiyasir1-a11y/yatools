"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PrintStyles } from "../doc-convert-parts";
import { CURRENCIES, formatMoney } from "../currency";

/**
 * Invoice Generator — 100% in-browser. No account, no upload, no server.
 * Branding (logo, accent, templates, editable labels, payment box, signature),
 * flexible math (unlimited items, discount, shipping, amount paid, per-item tax,
 * units, drag reorder), privacy-first save & re-edit (localStorage business
 * profile, .json drafts, auto-incrementing invoice numbers), and a true
 * one-click PDF download drawn natively with jsPDF (no screenshot library,
 * so the PDF stays crisp and never depends on page colours).
 */

type Unit = "hrs" | "pcs" | "days" | "fixed";
type Item = { desc: string; qty: string; unit: Unit; rate: string; taxable: boolean };
type CustomField = { label: string; value: string };
type TemplateId = "modern" | "minimal" | "classic";

const EMPTY_ITEM: Item = { desc: "", qty: "1", unit: "fixed", rate: "", taxable: true };
const UNITS: { v: Unit; label: string }[] = [
  { v: "hrs", label: "hrs" },
  { v: "pcs", label: "pcs" },
  { v: "days", label: "days" },
  { v: "fixed", label: "fixed" },
];
const DOC_TYPES = ["INVOICE", "TAX INVOICE", "QUOTE", "ESTIMATE", "RECEIPT"] as const;
const TAX_LABELS = ["Tax", "GST", "VAT", "Sales Tax"] as const;
const ACCENT_PRESETS = ["#e0263c", "#2e6df2", "#1f8a4c", "#7c3aed", "#b45309", "#0f766e"];
const LS_BIZ = "yatools-invoice-business";
const LS_NEXT = "yatools-invoice-next";
const LS_MODE = "yatools-invoice-mode";

const FULL_EXAMPLE_ITEMS: Item[] = [
  { desc: "Website design — homepage + 4 pages", qty: "6", unit: "hrs", rate: "2500", taxable: true },
  { desc: "Logo design (2 concepts, 2 revisions)", qty: "1", unit: "fixed", rate: "8000", taxable: true },
  { desc: "Monthly website maintenance", qty: "30", unit: "days", rate: "500", taxable: false },
  { desc: "Printed brand stationery pack", qty: "50", unit: "pcs", rate: "120", taxable: true },
];

const SIMPLE_EXAMPLE_ITEMS: Item[] = [
  { desc: "Website design — homepage + 4 pages", qty: "6", unit: "hrs", rate: "2500", taxable: true },
  { desc: "Logo design (2 concepts, 2 revisions)", qty: "1", unit: "fixed", rate: "8000", taxable: true },
];

// The sample logo is the YATools logo itself: same-origin fetch, then a
// Base64 data URL, so it renders in the preview and in the jsPDF download
// exactly like an uploaded logo. Never a broken image — a failed fetch just
// means no logo (with a drawn monogram as a last resort).
async function fetchSiteLogo(): Promise<string> {
  try {
    const res = await fetch("/logo-lockup.png");
    if (!res.ok) return "";
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) return "";
    return await new Promise<string>((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => resolve("");
      r.readAsDataURL(blob);
    });
  } catch {
    return "";
  }
}

// Last-resort logo if the site logo cannot be fetched: a plain "YA" monogram
// on the brand accent colour, drawn on a canvas (solid background, so the
// PDF never shows a transparency artefact).
function drawMonogramDataUrl(accentHex: string): string {
  try {
    const c = document.createElement("canvas");
    c.width = 440;
    c.height = 440;
    const ctx = c.getContext("2d");
    if (!ctx) return "";
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 440, 440);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 180px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("YA", 220, 232);
    return c.toDataURL("image/png");
  } catch {
    return "";
  }
}

// Sample signature for the example invoice: the founder's name in a
// handwritten-style cursive, drawn on a white canvas (white background, so
// it renders cleanly in the PDF with no transparency issues).
function drawSignatureDataUrl(): string {
  try {
    const c = document.createElement("canvas");
    c.width = 480;
    c.height = 160;
    const ctx = c.getContext("2d");
    if (!ctx) return "";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 480, 160);
    ctx.fillStyle = "#141210";
    ctx.strokeStyle = "#141210";
    ctx.font = "italic 64px 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive";
    ctx.textBaseline = "middle";
    ctx.fillText("Yasir Abbas", 18, 66);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(18, 116);
    ctx.bezierCurveTo(150, 130, 320, 106, 462, 120);
    ctx.stroke();
    return c.toDataURL("image/png");
  } catch {
    return "";
  }
}

function sanitizeFileName(s: string): string {
  const clean = s.replace(/[^a-zA-Z0-9-_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return clean || "invoice";
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function nextInvoiceNumber(current: string): string {
  const m = current.match(/^(.*?)(\d+)$/);
  if (!m) return current;
  const num = parseInt(m[2], 10) + 1;
  return m[1] + String(num).padStart(m[2].length, "0");
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("read failed"));
    r.readAsDataURL(file);
  });
}

function imageSize(dataUrl: string): Promise<{ w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => reject(new Error("bad image"));
    img.src = dataUrl;
  });
}

type BizProfile = {
  bizName: string;
  bizEmail: string;
  bizAddr: string;
  logoDataUrl: string;
  payBank: string;
  payAccount: string;
  payMethod: string;
  payQrDataUrl: string;
  sigDataUrl: string;
  accent: string;
  template: TemplateId;
  taxLabel: string;
};

export default function InvoiceGeneratorClient() {
  const [docLabel, setDocLabel] = useState("INVOICE");
  // Full (default) shows everything; Simple shows just the basics for a
  // small shop. The last choice is remembered in this browser.
  const [mode, setMode] = useState<"simple" | "full">("full");
  const isSimple = mode === "simple";
  const [template, setTemplate] = useState<TemplateId>("modern");
  const [accent, setAccent] = useState("#e0263c");
  const [bizName, setBizName] = useState("");
  const [bizEmail, setBizEmail] = useState("");
  const [bizAddr, setBizAddr] = useState("");
  const [logoDataUrl, setLogoDataUrl] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientAddr, setClientAddr] = useState("");
  const [invNo, setInvNo] = useState("INV-001");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState("");
  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const [items, setItems] = useState<Item[]>([{ ...EMPTY_ITEM }]);
  const [taxPct, setTaxPct] = useState("0");
  const [taxLabel, setTaxLabel] = useState("Tax");
  const [currency, setCurrency] = useState("USD");
  const [discOn, setDiscOn] = useState(false);
  const [discType, setDiscType] = useState<"pct" | "flat">("pct");
  const [discVal, setDiscVal] = useState("0");
  const [shipOn, setShipOn] = useState(false);
  const [shipVal, setShipVal] = useState("");
  const [amountPaid, setAmountPaid] = useState("");
  const [payBank, setPayBank] = useState("");
  const [payAccount, setPayAccount] = useState("");
  const [payMethod, setPayMethod] = useState("");
  const [payQrDataUrl, setPayQrDataUrl] = useState("");
  const [sigDataUrl, setSigDataUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [remember, setRemember] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [draftMsg, setDraftMsg] = useState("");
  const [imgError, setImgError] = useState("");
  const draftInputRef = useRef<HTMLInputElement>(null);
  const dragIdx = useRef<number | null>(null);

  // Load the remembered business profile + next invoice number once, on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_BIZ);
      if (raw) {
        const p = JSON.parse(raw) as Partial<BizProfile>;
        if (p.bizName) setBizName(p.bizName);
        if (p.bizEmail) setBizEmail(p.bizEmail);
        if (p.bizAddr) setBizAddr(p.bizAddr);
        if (p.logoDataUrl) setLogoDataUrl(p.logoDataUrl);
        if (p.payBank) setPayBank(p.payBank);
        if (p.payAccount) setPayAccount(p.payAccount);
        if (p.payMethod) setPayMethod(p.payMethod);
        if (p.payQrDataUrl) setPayQrDataUrl(p.payQrDataUrl);
        if (p.sigDataUrl) setSigDataUrl(p.sigDataUrl);
        if (p.accent) setAccent(p.accent);
        if (p.template) setTemplate(p.template);
        if (p.taxLabel) setTaxLabel(p.taxLabel);
        setRemember(true);
      }
      const next = localStorage.getItem(LS_NEXT);
      if (next) setInvNo(next);
      const savedMode = localStorage.getItem(LS_MODE);
      if (savedMode === "simple") setMode("simple");
    } catch {
      /* private mode / quota — the tool still works, just without memory */
    }
    setLoaded(true);
  }, []);

  // Persist the business profile while "Remember my business details" is on.
  useEffect(() => {
    if (!loaded) return;
    try {
      if (remember) {
        const p: BizProfile = { bizName, bizEmail, bizAddr, logoDataUrl, payBank, payAccount, payMethod, payQrDataUrl, sigDataUrl, accent, template, taxLabel };
        localStorage.setItem(LS_BIZ, JSON.stringify(p));
      } else {
        localStorage.removeItem(LS_BIZ);
      }
    } catch {
      /* storage full (big logo) — the invoice itself still works */
    }
  }, [loaded, remember, bizName, bizEmail, bizAddr, logoDataUrl, payBank, payAccount, payMethod, payQrDataUrl, sigDataUrl, accent, template, taxLabel]);

  const totals = useMemo(() => {
    const amounts = items.map((it) => (parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0));
    const subtotal = amounts.reduce((s, a) => s + a, 0);
    const taxableSubtotal = amounts.reduce((s, a, i) => s + (items[i].taxable ? a : 0), 0);
    const pct = parseFloat(taxPct) || 0;
    let discount = 0;
    if (discOn) {
      discount = discType === "pct" ? subtotal * ((parseFloat(discVal) || 0) / 100) : parseFloat(discVal) || 0;
      discount = Math.max(0, Math.min(discount, subtotal));
    }
    const afterDiscount = subtotal - discount;
    // Tax is charged on the taxable share of the discounted subtotal.
    const taxableBase = subtotal > 0 ? afterDiscount * (taxableSubtotal / subtotal) : 0;
    const tax = taxableBase * (pct / 100);
    const shipping = shipOn ? Math.max(0, parseFloat(shipVal) || 0) : 0;
    const total = afterDiscount + tax + shipping;
    const paid = Math.max(0, parseFloat(amountPaid) || 0);
    const balance = Math.max(0, total - paid);
    return { subtotal, discount, tax, shipping, total, paid, balance, taxableSubtotal };
  }, [items, taxPct, discOn, discType, discVal, shipOn, shipVal, amountPaid]);

  // In Simple mode the PDF and the preview show the basic math only: the
  // advanced extras (discount, shipping, amount paid, per-item tax) are
  // ignored here, so the simple invoice never shows a field the shop never
  // filled in. The underlying values stay in state — switching back to Full
  // brings them back untouched.
  const eff = useMemo(() => {
    if (!isSimple) return totals;
    const tax = totals.subtotal * ((parseFloat(taxPct) || 0) / 100);
    const total = totals.subtotal + tax;
    return { ...totals, discount: 0, tax, shipping: 0, total, paid: 0, balance: total };
  }, [isSimple, totals, taxPct]);

  const switchMode = (next: "simple" | "full") => {
    setMode(next);
    try {
      localStorage.setItem(LS_MODE, next);
    } catch {
      /* private mode — the tool still works, the choice just is not kept */
    }
  };

  // "Fill with example" fills according to the CURRENT mode. In Full mode
  // it fills everything, so the preview and the PDF show the complete tool.
  // In Simple mode it fills only the basics AND clears any Full-mode values
  // hiding in state, so the Simple sample is truly clean — nothing from
  // Full mode shows in the Simple preview or PDF at all. (Switching modes
  // by itself still never loses data; only this button resets the sample.)
  const fillExample = async () => {
    const due = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    setCurrency("PKR");
    setInvNo("INV-001");
    setDate(new Date().toISOString().slice(0, 10));
    setDueDate(due);
    setNotes("Payment due within 14 days. Thank you for your business!");

    if (isSimple) {
      setDocLabel("INVOICE");
      setTemplate("modern");
      setAccent("#e0263c");
      setBizName("YATools");
      setBizEmail("yasirabbas@relianceengineering.com.pk");
      setBizAddr("");
      setLogoDataUrl("");
      setClientName("Northwind Traders");
      setClientEmail("");
      setClientAddr("");
      setCustomFields([]);
      setItems(SIMPLE_EXAMPLE_ITEMS.map((i) => ({ ...i })));
      setTaxPct("0");
      setTaxLabel("Tax");
      setDiscOn(false);
      setDiscType("pct");
      setDiscVal("0");
      setShipOn(false);
      setShipVal("");
      setAmountPaid("");
      setPayBank("");
      setPayAccount("");
      setPayMethod("");
      setPayQrDataUrl("");
      setSigDataUrl("");
      return;
    }

    setDocLabel("TAX INVOICE");
    setTaxLabel("GST");
    setTaxPct("18");
    setAccent("#e0263c");
    setTemplate("modern");
    setBizName("YATools");
    setBizEmail("yasirabbas@relianceengineering.com.pk");
    setBizAddr("Karachi, Pakistan");
    setClientName("Northwind Traders");
    setClientEmail("accounts@northwind.example");
    setClientAddr("Karachi, Pakistan");
    setCustomFields([
      { label: "PO Number", value: "PO-2026-0142" },
      { label: "Project Name", value: "Website redesign" },
    ]);
    setItems(FULL_EXAMPLE_ITEMS.map((i) => ({ ...i })));
    setDiscOn(true);
    setDiscType("pct");
    setDiscVal("10");
    setShipOn(true);
    setShipVal("1500");
    setAmountPaid("20000");
    setPayBank("Meezan Bank");
    setPayAccount("PK00 MEZN 0001 2345 6789");
    setPayMethod("Raast ID: 0300-1234567");
    setPayQrDataUrl(""); // no fake QR — one that scans to nothing is worse than none
    // Real YATools logo from the site itself; drawn monogram only if the
    // fetch fails. The signature is the founder's name, drawn on a canvas.
    const logo = await fetchSiteLogo();
    setLogoDataUrl(logo || drawMonogramDataUrl("#e0263c"));
    setSigDataUrl(drawSignatureDataUrl());
  };

  const clearAll = () => {
    // Clears the invoice itself; the remembered business profile stays put.
    setDocLabel("INVOICE");
    setClientName(""); setClientEmail(""); setClientAddr("");
    setDueDate(""); setCustomFields([]); setItems([{ ...EMPTY_ITEM }]);
    setTaxPct("0"); setTaxLabel("Tax");
    setDiscOn(false); setDiscVal("0"); setShipOn(false); setShipVal("");
    setAmountPaid(""); setNotes("");
    if (!remember) {
      setBizName(""); setBizEmail(""); setBizAddr(""); setLogoDataUrl("");
      setPayBank(""); setPayAccount(""); setPayMethod(""); setPayQrDataUrl("");
      setSigDataUrl(""); setAccent("#e0263c"); setTemplate("modern");
    }
    setInvNo("INV-001");
    setDraftMsg("");
  };

  const updateItem = (i: number, patch: Partial<Item>) =>
    setItems(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));

  const moveItem = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
  };

  const handleImage = async (file: File | undefined, set: (v: string) => void) => {
    setImgError("");
    if (!file) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
      setImgError("Please choose a PNG or JPG image.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setImgError("That image is over 2 MB — please use a smaller logo or stamp.");
      return;
    }
    try {
      set(await fileToDataUrl(file));
    } catch {
      setImgError("Could not read that image. Try a different file.");
    }
  };

  const invoiceState = () => ({
    app: "yatools-invoice-draft",
    version: 1,
    mode,
    docLabel, template, accent, bizName, bizEmail, bizAddr, logoDataUrl,
    clientName, clientEmail, clientAddr, invNo, date, dueDate, customFields,
    items, taxPct, taxLabel, currency, discOn, discType, discVal,
    shipOn, shipVal, amountPaid, payBank, payAccount, payMethod, payQrDataUrl,
    sigDataUrl, notes,
  });

  const exportDraft = () => {
    try {
      const blob = new Blob([JSON.stringify(invoiceState(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${sanitizeFileName(invNo)}-draft.json`;
      a.click();
      URL.revokeObjectURL(url);
      setDraftMsg("Draft saved — keep the .json file to re-edit this invoice later.");
    } catch {
      setDraftMsg("Could not save the draft in this browser.");
    }
  };

  const importDraft = async (file: File | undefined) => {
    setDraftMsg("");
    if (!file) return;
    try {
      const raw = await file.text();
      const d = JSON.parse(raw) as Record<string, unknown>;
      if (typeof d !== "object" || d === null) throw new Error("not an object");
      const str = (k: string, fallback: string) => (typeof d[k] === "string" ? (d[k] as string) : fallback);
      const bool = (k: string, fallback: boolean) => (typeof d[k] === "boolean" ? (d[k] as boolean) : fallback);
      setDocLabel(str("docLabel", "INVOICE"));
      if (d.mode === "full" || d.mode === "simple") setMode(d.mode as "simple" | "full");
      setTemplate(d.template === "minimal" || d.template === "classic" ? (d.template as TemplateId) : "modern");
      setAccent(str("accent", "#e0263c"));
      setBizName(str("bizName", "")); setBizEmail(str("bizEmail", "")); setBizAddr(str("bizAddr", ""));
      setLogoDataUrl(str("logoDataUrl", ""));
      setClientName(str("clientName", "")); setClientEmail(str("clientEmail", "")); setClientAddr(str("clientAddr", ""));
      setInvNo(str("invNo", "INV-001")); setDate(str("date", new Date().toISOString().slice(0, 10))); setDueDate(str("dueDate", ""));
      setCustomFields(Array.isArray(d.customFields) ? (d.customFields as CustomField[]).filter((f) => f && typeof f.label === "string") : []);
      setItems(
        Array.isArray(d.items) && d.items.length > 0
          ? (d.items as Partial<Item>[]).map((it) => ({
              desc: String(it.desc ?? ""),
              qty: String(it.qty ?? "1"),
              unit: (["hrs", "pcs", "days", "fixed"].includes(String(it.unit)) ? it.unit : "fixed") as Unit,
              rate: String(it.rate ?? ""),
              taxable: it.taxable !== false,
            }))
          : [{ ...EMPTY_ITEM }]
      );
      setTaxPct(str("taxPct", "0")); setTaxLabel(str("taxLabel", "Tax")); setCurrency(str("currency", "USD"));
      setDiscOn(bool("discOn", false)); setDiscType(d.discType === "flat" ? "flat" : "pct"); setDiscVal(str("discVal", "0"));
      setShipOn(bool("shipOn", false)); setShipVal(str("shipVal", ""));
      setAmountPaid(str("amountPaid", ""));
      setPayBank(str("payBank", "")); setPayAccount(str("payAccount", "")); setPayMethod(str("payMethod", ""));
      setPayQrDataUrl(str("payQrDataUrl", "")); setSigDataUrl(str("sigDataUrl", ""));
      setNotes(str("notes", ""));
      setDraftMsg("Draft loaded — edit anything and download a fresh PDF.");
    } catch {
      setDraftMsg("That file is not a YATools invoice draft (.json).");
    }
  };

  const bumpInvoiceNumber = () => {
    try {
      const next = nextInvoiceNumber(invNo);
      setInvNo(next);
      localStorage.setItem(LS_NEXT, next);
    } catch {
      /* ignore — the PDF is already downloaded */
    }
  };

  // One-click PDF, drawn natively with jsPDF (vector text, multi-page table).
  // No screenshot library: the PDF stays crisp and never depends on page CSS.
  const downloadPdf = async () => {
    setPdfBusy(true);
    setPdfError("");
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const [ar, ag, ab] = hexToRgb(accent);
      const INK: [number, number, number] = [20, 18, 16];
      const MUTED: [number, number, number] = [76, 70, 54];
      const LINE: [number, number, number] = [216, 205, 178];
      const M = 15; // margin
      const W = 210 - M * 2; // content width 180
      const BOTTOM = 282;
      let y = M;

      const ensureSpace = (h: number) => {
        if (y + h > BOTTOM) {
          doc.addPage();
          y = M;
        }
      };

      // --- Header: logo + document label + number/dates ---
      let headerH = 26;
      let logoDims: { w: number; h: number } | null = null;
      if (logoDataUrl && !isSimple) {
        try {
          logoDims = await imageSize(logoDataUrl);
          headerH = Math.max(headerH, 20);
        } catch {
          logoDims = null;
        }
      }
      const centerHeader = template === "classic";
      if (logoDataUrl && logoDims) {
        const boxW = 34;
        const boxH = Math.min(20, (boxW * logoDims.h) / logoDims.w);
        const fmt = logoDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
        doc.addImage(logoDataUrl, fmt, centerHeader ? 105 - boxW / 2 : M, y, boxW, boxH);
        if (centerHeader) y += boxH + 3;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(...INK);
      doc.text(docLabel || "INVOICE", centerHeader ? 105 : M, y + 8, centerHeader ? { align: "center" } : undefined);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...MUTED);
      const metaLines = [`${invNo || "INV-001"}`, date ? `Date: ${date}` : "", dueDate ? `Due: ${dueDate}` : "", ...(!isSimple ? customFields.filter((f) => f.label || f.value).map((f) => `${f.label || "Field"}: ${f.value}`) : [])];
      const meta = metaLines.filter(Boolean);
      if (centerHeader) {
        meta.forEach((line, i) => doc.text(line, 105, y + 15 + i * 5, { align: "center" }));
        y += 15 + meta.length * 5 + 2;
      } else {
        meta.forEach((line, i) => doc.text(line, 195, y + (i === 0 ? 2 : 7 + (i - 1) * 5), { align: "right" }));
        y += Math.max(15 + (meta.length - 1) * 5, headerH) + 4;
      }
      doc.setDrawColor(...INK);
      doc.setLineWidth(template === "classic" ? 0.4 : 0.8);
      if (template === "classic") doc.setLineDashPattern([2, 2], 0);
      doc.line(M, y, 195, y);
      doc.setLineDashPattern([], 0);
      y += 8;

      // --- From / Bill to ---
      const colY = y;
      const block = (x: number, title: string, name: string, email: string, addr: string) => {
        let yy = colY;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(...MUTED);
        doc.text(title.toUpperCase(), x, yy);
        yy += 5;
        doc.setFontSize(10);
        doc.setTextColor(...INK);
        doc.text(doc.splitTextToSize(name || (title === "From" ? "Your business" : "Client"), 82), x, yy);
        yy += 5;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...MUTED);
        if (email) { doc.text(doc.splitTextToSize(email, 82), x, yy); yy += 5; }
        if (addr) { doc.text(doc.splitTextToSize(addr, 82), x, yy); yy += 5; }
        return yy;
      };
      const endL = block(M, "From", bizName, bizEmail, bizAddr);
      const endR = block(105, "Bill to", clientName, clientEmail, clientAddr);
      y = Math.max(endL, endR) + 6;

      // --- Items table (paginates across A4 pages) ---
      // Simple PDF: no Unit column — Description, Qty, Rate, Amount only.
      const cols = isSimple
        ? [
            { x: M, w: 96, align: "left" as const, head: "Description" },
            { x: 113, w: 14, align: "right" as const, head: "Qty" },
            { x: 129, w: 26, align: "right" as const, head: "Rate" },
            { x: 157, w: 38, align: "right" as const, head: "Amount" },
          ]
        : [
            { x: M, w: 80, align: "left" as const, head: "Description" },
            { x: 97, w: 14, align: "right" as const, head: "Qty" },
            { x: 113, w: 16, align: "right" as const, head: "Unit" },
            { x: 131, w: 24, align: "right" as const, head: "Rate" },
            { x: 157, w: 38, align: "right" as const, head: "Amount" },
          ];
      const drawTableHead = (yy: number) => {
        if (template === "modern") {
          doc.setFillColor(ar, ag, ab);
          doc.rect(M, yy, W, 8, "F");
          doc.setTextColor(255, 255, 255);
        } else {
          doc.setTextColor(...INK);
          doc.setDrawColor(...INK);
          doc.setLineWidth(0.6);
          doc.line(M, yy + 8, 195, yy + 8);
        }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        cols.forEach((c) => doc.text(c.head, c.align === "right" ? c.x + c.w : c.x, yy + 5.5, c.align === "right" ? { align: "right" } : undefined));
        doc.setTextColor(...INK);
        return yy + 8;
      };
      const shown = items.filter((i) => i.desc || i.rate);
      y = drawTableHead(y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      if (shown.length === 0) {
        doc.setTextColor(...MUTED);
        doc.text("Add a line item — it shows here.", M, y + 6);
        y += 12;
      }
      shown.forEach((it) => {
        const amt = (parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0);
        const descLines = doc.splitTextToSize(it.desc || "—", cols[0].w);
        const rowH = Math.max(8, descLines.length * 5 + 3);
        if (y + rowH > BOTTOM) {
          doc.addPage();
          y = drawTableHead(M);
        }
        doc.setDrawColor(...LINE);
        doc.setLineWidth(0.3);
        doc.line(M, y + rowH, 195, y + rowH);
        doc.setTextColor(...INK);
        doc.text(descLines, cols[0].x, y + 5.5);
        doc.text(it.qty || "1", cols[1].x + cols[1].w, y + 5.5, { align: "right" });
        if (isSimple) {
          doc.text(formatMoney(parseFloat(it.rate) || 0, currency), cols[2].x + cols[2].w, y + 5.5, { align: "right" });
          doc.text(formatMoney(amt, currency), cols[3].x + cols[3].w, y + 5.5, { align: "right" });
        } else {
          doc.text(it.unit, cols[2].x + cols[2].w, y + 5.5, { align: "right" });
          doc.text(formatMoney(parseFloat(it.rate) || 0, currency), cols[3].x + cols[3].w, y + 5.5, { align: "right" });
          doc.text(formatMoney(amt, currency), cols[4].x + cols[4].w, y + 5.5, { align: "right" });
        }
        y += rowH;
      });
      y += 4;

      // --- Totals ---
      const tRow = (label: string, value: string, bold = false, big = false, color: [number, number, number] = INK) => {
        ensureSpace(8);
        doc.setFont("helvetica", bold ? "bold" : "normal");
        doc.setFontSize(big ? 12 : 10);
        doc.setTextColor(...color);
        doc.text(label, 195 - 70, y + 5);
        doc.text(value, 195, y + 5, { align: "right" });
        y += big ? 8 : 7;
      };
      tRow("Subtotal", formatMoney(eff.subtotal, currency));
      if (eff.discount > 0) tRow(`Discount${discType === "pct" ? ` (${parseFloat(discVal) || 0}%)` : ""}`, `−${formatMoney(eff.discount, currency)}`);
      tRow(`${taxLabel} (${parseFloat(taxPct) || 0}%)`, formatMoney(eff.tax, currency));
      if (eff.shipping > 0) tRow("Shipping / Handling", formatMoney(eff.shipping, currency));
      doc.setDrawColor(...INK);
      doc.setLineWidth(0.6);
      doc.line(125, y + 1, 195, y + 1);
      y += 2;
      tRow("Total due", formatMoney(eff.total, currency), true, true, [ar, ag, ab]);
      if (eff.paid > 0) {
        tRow("Amount paid", `−${formatMoney(eff.paid, currency)}`);
        tRow("Balance due", formatMoney(eff.balance, currency), true, true, [ar, ag, ab]);
      }
      y += 4;

      // --- Payment details box ---
      const payLines: string[] = [];
      if (payBank) payLines.push(`Bank: ${payBank}`);
      if (payAccount) payLines.push(`Account / IBAN: ${payAccount}`);
      if (payMethod) payLines.push(payMethod);
      if ((payLines.length > 0 || payQrDataUrl) && !isSimple) {
        const boxH = 8 + payLines.length * 5 + (payQrDataUrl ? 26 : 0);
        ensureSpace(boxH + 4);
        doc.setDrawColor(...INK);
        doc.setLineWidth(0.5);
        doc.rect(M, y, W, boxH, "S");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(...MUTED);
        doc.text("PAYMENT DETAILS", M + 3, y + 5);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...INK);
        payLines.forEach((line, i) => doc.text(doc.splitTextToSize(line, W - 6), M + 3, y + 11 + i * 5));
        if (payQrDataUrl) {
          try {
            const qr = await imageSize(payQrDataUrl);
            const s = Math.min(24, (24 * qr.h) / qr.w);
            const fmt = payQrDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
            doc.addImage(payQrDataUrl, fmt, 195 - 27, y + boxH - 26, 24, s);
          } catch { /* skip a broken QR image */ }
        }
        y += boxH + 6;
      }

      // --- Notes ---
      if (notes) {
        ensureSpace(12);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...MUTED);
        doc.text(doc.splitTextToSize(notes, W), M, y + 5);
        y += 5 + doc.splitTextToSize(notes, W).length * 5;
      }

      // --- Signature / stamp (Full mode only) ---
      if (sigDataUrl && !isSimple) {
        ensureSpace(28);
        try {
          const sg = await imageSize(sigDataUrl);
          const w = 45;
          const h = Math.min(20, (w * sg.h) / sg.w);
          const fmt = sigDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
          doc.addImage(sigDataUrl, fmt, 195 - w, y + 2, w, h);
          doc.setDrawColor(...INK);
          doc.setLineWidth(0.4);
          doc.line(150, y + 24, 195, y + 24);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8);
          doc.setTextColor(...MUTED);
          doc.text("Authorized signature", 195, y + 29, { align: "right" });
          y += 32;
        } catch { /* skip a broken signature image */ }
      }

      // --- Footer ---
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(150, 148, 140);
      doc.text("Made with YATools — free invoice generator, 100% in-browser", 105, 290, { align: "center" });

      const fname = `${sanitizeFileName(invNo)}-${sanitizeFileName(clientName)}.pdf`;
      doc.save(fname);
      bumpInvoiceNumber();
    } catch {
      setPdfError("PDF creation failed in this browser. Try the Print button instead, or refresh and try again.");
    } finally {
      setPdfBusy(false);
    }
  };

  const tmpl =
    template === "minimal"
      ? { border: "1px solid #d8cdb2", radius: 6, shadow: "none", headRule: "1px solid #d8cdb2", headFill: "transparent", headText: accent, rowBorder: "1px solid #eee6d2", align: "left" as const }
      : template === "classic"
        ? { border: "3px double #141210", radius: 2, shadow: "none", headRule: "1px dashed #141210", headFill: "transparent", headText: "#141210", rowBorder: "1px dashed #d8cdb2", align: "center" as const }
        : { border: "2.5px solid var(--ink)", radius: 12, shadow: "5px 5px 0 var(--ink)", headRule: "3px solid #141210", headFill: accent, headText: "#fff", rowBorder: "1px solid #d8cdb2", align: "left" as const };

  const input = "input";
  const f = (label: string, value: string, set: (v: string) => void, ph: string, id: string, type = "text") => (
    <div>
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} type={type} className={input} value={value} placeholder={ph} onChange={(e) => set(e.target.value)} autoComplete="off" />
    </div>
  );

  const pickFile = (accept: string, onFile: (file: File | undefined) => void) => {
    const el = document.createElement("input");
    el.type = "file";
    el.accept = accept;
    el.onchange = () => onFile(el.files?.[0]);
    el.click();
  };

  return (
    <div>
      <PrintStyles rootId="invoice-print" />
      <style>{`@media print { #invoice-print tr, #invoice-print .inv-block { break-inside: avoid; } #invoice-print table { break-inside: auto; } }`}</style>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 14 }}>
        <span style={{ fontWeight: 800, fontSize: "0.95rem" }}>Mode:</span>
        <div role="group" aria-label="Invoice mode" style={{ display: "flex", border: "2px solid var(--text)", borderRadius: 10, overflow: "hidden" }}>
          <button
            type="button"
            aria-pressed={isSimple}
            onClick={() => switchMode("simple")}
            style={{ border: "none", borderRight: "1px solid var(--line)", padding: "8px 16px", fontWeight: 800, cursor: "pointer", background: isSimple ? accent : "var(--surface)", color: isSimple ? "#fff" : "var(--text)" }}
          >
            Simple
          </button>
          <button
            type="button"
            aria-pressed={!isSimple}
            onClick={() => switchMode("full")}
            style={{ border: "none", padding: "8px 16px", fontWeight: 800, cursor: "pointer", background: !isSimple ? accent : "var(--surface)", color: !isSimple ? "#fff" : "var(--text)" }}
          >
            Full
          </button>
        </div>
        <span style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.5 }}>
          {isSimple
            ? "Simple — just the basics, for a small shop. Switch to Full any time for branding, discounts and payment details."
            : "Full — everything: your logo and brand, discounts, deposits, payment details and more. Switch back to Simple any time."}
        </span>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        <button type="button" className="btn btn-sm" onClick={fillExample}>Fill with example</button>
        <button type="button" className="btn btn-sm" onClick={clearAll}>Clear all</button>
        {!isSimple && (
          <>
            <button type="button" className="btn btn-sm" onClick={exportDraft}>Save draft (.json)</button>
            <button type="button" className="btn btn-sm" onClick={() => draftInputRef.current?.click()}>Load draft</button>
          </>
        )}
        <input ref={draftInputRef} type="file" accept="application/json,.json" hidden onChange={(e) => { importDraft(e.target.files?.[0]); e.target.value = ""; }} />
        <button type="button" className="btn btn-sm" onClick={() => window.print()} title="Open the print dialog — choose 'Save as PDF'">
          Print / Save as PDF
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={downloadPdf} disabled={pdfBusy}>
          {pdfBusy ? "Making PDF…" : "Download PDF (1-click)"}
        </button>
      </div>
      <p style={{ fontSize: "0.82rem", color: "var(--muted)", margin: "-6px 0 16px", lineHeight: 1.6 }}>
        “Download PDF” saves a real PDF file straight away, named after your invoice number and
        client. “Print” still works the old way through your browser&apos;s print dialog.
        {isSimple
          ? " Everything stays on your device; nothing is uploaded."
          : " Drafts save as a .json file you can load back later to re-edit. Everything stays on your device; nothing is uploaded — your logo, stamp and details never leave this browser."}
      </p>
      {draftMsg && <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: "-4px 0 14px" }}>{draftMsg}</p>}
      {pdfError && <p role="alert" style={{ fontSize: "0.85rem", color: "#b3122b", margin: "-4px 0 14px" }}>{pdfError}</p>}
      {imgError && <p role="alert" style={{ fontSize: "0.85rem", color: "#b3122b", margin: "-4px 0 14px" }}>{imgError}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, alignItems: "start" }}>
        <div className="card" style={{ padding: "clamp(16px, 3vw, 24px)" }}>
          {!isSimple && (
            <>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: 14 }}>Document</h2>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
            {DOC_TYPES.map((t) => (
              <button key={t} type="button" className="btn btn-sm" style={docLabel === t ? { background: accent, color: "#fff", borderColor: accent } : undefined} onClick={() => setDocLabel(t)}>{t === "INVOICE" ? "Invoice" : t === "TAX INVOICE" ? "Tax invoice" : t.charAt(0) + t.slice(1).toLowerCase()}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {f("Document label (editable)", docLabel, setDocLabel, "INVOICE", "inv-doclabel")}
            <div>
              <label className="field-label" htmlFor="inv-template">Layout template</label>
              <select id="inv-template" className="input" value={template} onChange={(e) => setTemplate(e.target.value as TemplateId)}>
                <option value="modern">Modern Bold</option>
                <option value="minimal">Minimal</option>
                <option value="classic">Classic Receipt</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <span className="field-label">Brand accent colour</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {ACCENT_PRESETS.map((c) => (
                <button key={c} type="button" aria-label={`Accent ${c}`} onClick={() => setAccent(c)} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: accent === c ? "3px solid var(--ink)" : "2px solid var(--ink)", cursor: "pointer", padding: 0 }} />
              ))}
              <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} aria-label="Custom accent colour" style={{ width: 34, height: 30, border: "2px solid var(--ink)", borderRadius: 8, background: "#fff", cursor: "pointer", padding: 2 }} />
              <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{accent}</span>
            </div>
          </div>
            </>
          )}

          <h2 style={{ fontSize: "1.05rem", fontWeight: 800, margin: "22px 0 14px" }}>Invoice details</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <div>
              <label className="field-label" htmlFor="inv-cur">Currency</label>
              <select id="inv-cur" className="input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {f("Invoice #", invNo, setInvNo, "INV-001", "inv-no")}
              {f("Date", date, setDate, "", "inv-date", "date")}
              {f("Due date", dueDate, setDueDate, "", "inv-due", "date")}
            </div>
            {!isSimple && (<>
            {customFields.map((cf, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, alignItems: "end" }}>
                <input className="input" value={cf.label} placeholder="Field name — e.g. PO Number" aria-label="Custom field name" onChange={(e) => setCustomFields(customFields.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
                <input className="input" value={cf.value} placeholder="Value" aria-label="Custom field value" onChange={(e) => setCustomFields(customFields.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))} />
                <button type="button" className="btn btn-sm" onClick={() => setCustomFields(customFields.filter((_, j) => j !== i))} aria-label="Remove custom field">✕</button>
              </div>
            ))}
            <div>
              <button type="button" className="btn btn-sm" onClick={() => setCustomFields([...customFields, { label: "", value: "" }])}>+ Add custom field</button>
              <span style={{ fontSize: "0.8rem", color: "var(--muted)", marginLeft: 8 }}>PO Number, NTN / Tax ID, Project Name…</span>
            </div>
            </>)}

            <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "8px 0 0" }}>From (your business)</h3>
            {f("Business name", bizName, setBizName, "Your name or business", "inv-biz")}
            {f("Email", bizEmail, setBizEmail, "you@example.com", "inv-biz-email")}
            {!isSimple && (<>
            {f("Address", bizAddr, setBizAddr, "Street, City, Country", "inv-biz-addr")}
            <div>
              <span className="field-label">Logo (PNG/JPG — stays in your browser)</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <button type="button" className="btn btn-sm" onClick={() => pickFile("image/png,image/jpeg,image/webp", (fl) => handleImage(fl, setLogoDataUrl))}>{logoDataUrl ? "Change logo" : "Upload logo"}</button>
                {logoDataUrl && (
                  <>
                    <img src={logoDataUrl} alt="Logo preview" style={{ maxHeight: 40, maxWidth: 110, objectFit: "contain", border: "1px solid #d8cdb2", borderRadius: 6, background: "#fff" }} />
                    <button type="button" className="btn btn-sm" onClick={() => setLogoDataUrl("")}>Remove</button>
                  </>
                )}
              </div>
            </div>
            <label style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: "0.88rem", lineHeight: 1.5, cursor: "pointer" }}>
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ marginTop: 3 }} />
              <span>Remember my business details — saves your name, logo and payment details in this browser only, so next time you only fill in the client and the work.</span>
            </label>
            </>)}

            <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "8px 0 0" }}>Bill to (client)</h3>
            {f("Client name", clientName, setClientName, "Client or company", "inv-client")}
            {!isSimple && (<>
            {f("Client email", clientEmail, setClientEmail, "client@example.com", "inv-client-email")}
            {f("Client address", clientAddr, setClientAddr, "Street, City, Country", "inv-client-addr")}
            </>)}
          </div>

          <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "20px 0 10px" }}>Line items <span style={{ fontWeight: 400, fontSize: "0.8rem", color: "var(--muted)" }}>({items.length} — no limit{!isSimple && ", drag ⋮⋮ to reorder"})</span></h3>
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: isSimple ? "1fr 62px 92px" : "22px 1fr 62px 74px 92px", gap: 8, alignItems: "center", padding: "0 12px", marginBottom: 6 }}>
            {!isSimple && <span />}
            <span style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>Description</span>
            <span style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", textAlign: "right" }}>Qty</span>
            {!isSimple && <span style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", textAlign: "right" }}>Unit</span>}
            <span style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", textAlign: "right" }}>Rate</span>
          </div>
          {items.map((it, i) => (
            <div
              key={i}
              draggable={!isSimple}
              onDragStart={(e) => {
                if (!(e.target as HTMLElement).closest("[data-drag-handle]")) { e.preventDefault(); return; }
                dragIdx.current = i;
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); if (dragIdx.current !== null) { moveItem(dragIdx.current, i); dragIdx.current = null; } }}
              style={{ border: "1.5px solid var(--line)", borderRadius: 12, padding: 12, marginBottom: 10, background: "var(--surface)", boxShadow: "var(--shadow-sm)" }}
            >
              <div style={{ display: "grid", gridTemplateColumns: isSimple ? "1fr 62px 92px" : "22px 1fr 62px 74px 92px", gap: 8, alignItems: "center" }}>
                {!isSimple && (
                  <span data-drag-handle title="Drag to reorder" style={{ cursor: "grab", color: "var(--muted)", fontSize: "1rem", userSelect: "none", textAlign: "center" }}>⋮⋮</span>
                )}
                <input className="input" value={it.desc} placeholder="Description" onChange={(e) => updateItem(i, { desc: e.target.value })} aria-label="Description" />
                <input className="input" type="number" min={0} step="any" value={it.qty} placeholder="Qty" onChange={(e) => updateItem(i, { qty: e.target.value })} aria-label="Quantity" />
                {!isSimple && (
                  <select className="input" value={it.unit} aria-label="Unit" onChange={(e) => updateItem(i, { unit: e.target.value as Unit })}>
                    {UNITS.map((u) => (<option key={u.v} value={u.v}>{u.label}</option>))}
                  </select>
                )}
                <input className="input" type="number" min={0} step="any" value={it.rate} placeholder="Rate" onChange={(e) => updateItem(i, { rate: e.target.value })} aria-label="Rate" />
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
                {!isSimple && (
                  <>
                <label style={{ display: "flex", gap: 5, alignItems: "center", fontSize: "0.82rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={it.taxable} onChange={(e) => updateItem(i, { taxable: e.target.checked })} />
                  Taxable
                </label>
                </>
                )}
                <span style={{ fontSize: "0.9rem", fontWeight: 800, color: "var(--text)", marginLeft: "auto" }}>
                  Amount: {formatMoney((parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0), currency)}
                </span>
                {!isSimple && (
                  <>
                <button type="button" className="btn btn-sm" disabled={i === 0} onClick={() => moveItem(i, i - 1)} aria-label="Move item up">↑</button>
                <button type="button" className="btn btn-sm" disabled={i === items.length - 1} onClick={() => moveItem(i, i + 1)} aria-label="Move item down">↓</button>
                  </>
                )}
                {items.length > 1 && (
                  <button type="button" className="btn btn-sm" onClick={() => setItems(items.filter((_, j) => j !== i))}>Remove</button>
                )}
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-sm" onClick={() => setItems([...items, { ...EMPTY_ITEM }])}>+ Add item</button>

          <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
            {isSimple ? (
              f("Tax (%)", taxPct, setTaxPct, "0", "inv-tax", "number")
            ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <label className="field-label" htmlFor="inv-taxlabel">{taxLabel} label</label>
                <select id="inv-taxlabel" className="input" value={TAX_LABELS.includes(taxLabel as (typeof TAX_LABELS)[number]) ? taxLabel : "Tax"} onChange={(e) => setTaxLabel(e.target.value)}>
                  {TAX_LABELS.map((t) => (<option key={t} value={t}>{t}</option>))}
                </select>
              </div>
              {f(`${taxLabel} (%)`, taxPct, setTaxPct, "0", "inv-tax", "number")}
            </div>
            )}
            {!isSimple && (<>
            <div>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem", cursor: "pointer" }}>
                <input type="checkbox" checked={discOn} onChange={(e) => setDiscOn(e.target.checked)} /> Discount
              </label>
              {discOn && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
                  <select className="input" value={discType} aria-label="Discount type" onChange={(e) => setDiscType(e.target.value as "pct" | "flat")}>
                    <option value="pct">Percent (%)</option>
                    <option value="flat">Flat amount</option>
                  </select>
                  <input className="input" type="number" min={0} step="any" value={discVal} placeholder={discType === "pct" ? "e.g. 10" : "e.g. 500"} aria-label="Discount value" onChange={(e) => setDiscVal(e.target.value)} />
                </div>
              )}
            </div>
            <div>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem", cursor: "pointer" }}>
                <input type="checkbox" checked={shipOn} onChange={(e) => setShipOn(e.target.checked)} /> Shipping / Handling
              </label>
              {shipOn && (
                <div style={{ marginTop: 8 }}>
                  {f("Shipping amount", shipVal, setShipVal, "0", "inv-ship", "number")}
                </div>
              )}
            </div>
            {f("Amount paid / Deposit", amountPaid, setAmountPaid, "0", "inv-paid", "number")}
            </>)}
          </div>

          {!isSimple && (<>
          <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "20px 0 10px" }}>Payment details <span style={{ fontWeight: 400, fontSize: "0.8rem", color: "var(--muted)" }}>(optional — shows on the invoice)</span></h3>
          <div style={{ display: "grid", gap: 12 }}>
            {f("Bank name", payBank, setPayBank, "e.g. Meezan Bank", "inv-pay-bank")}
            {f("Account / IBAN", payAccount, setPayAccount, "e.g. PK00 MEZN 0001 2345 6789", "inv-pay-acct")}
            {f("Other method (Raast / UPI / PayPal)", payMethod, setPayMethod, "e.g. Raast ID: 0300-1234567", "inv-pay-method")}
            <div>
              <span className="field-label">Payment QR code (optional image)</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <button type="button" className="btn btn-sm" onClick={() => pickFile("image/png,image/jpeg,image/webp", (fl) => handleImage(fl, setPayQrDataUrl))}>{payQrDataUrl ? "Change QR image" : "Upload QR image"}</button>
                {payQrDataUrl && (
                  <>
                    <img src={payQrDataUrl} alt="Payment QR preview" style={{ width: 44, height: 44, objectFit: "contain", border: "1px solid #d8cdb2", borderRadius: 6, background: "#fff" }} />
                    <button type="button" className="btn btn-sm" onClick={() => setPayQrDataUrl("")}>Remove</button>
                  </>
                )}
              </div>
            </div>
          </div>

          <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "20px 0 10px" }}>Signature / stamp <span style={{ fontWeight: 400, fontSize: "0.8rem", color: "var(--muted)" }}>(optional)</span></h3>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <button type="button" className="btn btn-sm" onClick={() => pickFile("image/png,image/jpeg,image/webp", (fl) => handleImage(fl, setSigDataUrl))}>{sigDataUrl ? "Change signature / stamp" : "Upload signature / stamp"}</button>
            {sigDataUrl && (
              <>
                <img src={sigDataUrl} alt="Signature preview" style={{ maxHeight: 44, maxWidth: 130, objectFit: "contain", border: "1px solid #d8cdb2", borderRadius: 6, background: "#fff" }} />
                <button type="button" className="btn btn-sm" onClick={() => setSigDataUrl("")}>Remove</button>
              </>
            )}
          </div>
          </>)}

          <div style={{ marginTop: 16 }}>
            <label className="field-label" htmlFor="inv-notes">Notes (optional)</label>
            <textarea id="inv-notes" className="input" rows={2} value={notes} placeholder="e.g. Payment due within 14 days." onChange={(e) => setNotes(e.target.value)} />
          </div>
        </div>

        <div>
          <p className="field-label">Live preview — this is what prints</p>
          <div
            id="invoice-print"
            style={{ background: "#fff", color: "#141210", border: tmpl.border, borderRadius: tmpl.radius, padding: "28px 30px", boxShadow: tmpl.shadow, fontFamily: "var(--font-body, 'DM Sans', sans-serif)" }}
          >
            <div className="inv-block" style={{ display: "flex", justifyContent: "space-between", gap: 12, borderBottom: tmpl.headRule, paddingBottom: 12, marginBottom: 16, textAlign: tmpl.align }}>
              <div style={{ flex: 1 }}>
                {logoDataUrl && !isSimple && <img src={logoDataUrl} alt="Business logo" style={{ maxHeight: 56, maxWidth: 170, objectFit: "contain", marginBottom: 8, display: "block", marginLeft: tmpl.align === "center" ? "auto" : undefined, marginRight: tmpl.align === "center" ? "auto" : undefined }} />}
                <div style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1.1 }}>{docLabel || "INVOICE"}</div>
                <div style={{ fontSize: "0.85rem", color: "#4c4636", marginTop: 4 }}>{invNo || "INV-001"}</div>
              </div>
              <div style={{ textAlign: "right", fontSize: "0.85rem", color: "#4c4636", lineHeight: 1.6, flexShrink: 0 }}>
                {date && <div>Date: {date}</div>}
                {dueDate && <div>Due: {dueDate}</div>}
                {!isSimple && customFields.filter((cf) => cf.label || cf.value).map((cf, i) => (
                  <div key={i}>{cf.label ? `${cf.label}: ` : ""}{cf.value}</div>
                ))}
              </div>
            </div>
            <div className="inv-block" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18, fontSize: "0.9rem", lineHeight: 1.6 }}>
              <div>
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>From</div>
                <strong>{bizName || "Your business"}</strong>
                {bizEmail && <div>{bizEmail}</div>}
                {bizAddr && <div>{bizAddr}</div>}
              </div>
              <div>
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Bill to</div>
                <strong>{clientName || "Client"}</strong>
                {clientEmail && <div>{clientEmail}</div>}
                {clientAddr && <div>{clientAddr}</div>}
              </div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", marginBottom: 16 }}>
              <thead>
                <tr style={{ textAlign: "left", background: tmpl.headFill, color: tmpl.headText, borderBottom: template === "modern" ? "none" : "2px solid #141210" }}>
                  <th style={{ padding: "6px 4px" }}>Description</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Qty</th>
                  {!isSimple && <th style={{ padding: "6px 4px", textAlign: "right" }}>Unit</th>}
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Rate</th>
                  <th style={{ padding: "6px 4px", textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.filter((i) => i.desc || i.rate).map((it, i) => {
                  const amt = (parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0);
                  return (
                    <tr key={i} style={{ borderBottom: tmpl.rowBorder }}>
                      <td style={{ padding: "6px 4px" }}>
                        {it.desc}
                        {!isSimple && !it.taxable && <span style={{ color: "#8a8168", fontSize: "0.78rem" }}> (no {taxLabel})</span>}
                      </td>
                      <td style={{ padding: "6px 4px", textAlign: "right" }}>{it.qty}</td>
                      {!isSimple && <td style={{ padding: "6px 4px", textAlign: "right" }}>{it.unit}</td>}
                      <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatMoney(parseFloat(it.rate) || 0, currency)}</td>
                      <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatMoney(amt, currency)}</td>
                    </tr>
                  );
                })}
                {items.every((i) => !i.desc && !i.rate) && (
                  <tr><td colSpan={isSimple ? 4 : 5} style={{ padding: "10px 4px", color: "#8a8168" }}>Add a line item above — it shows here.</td></tr>
                )}
              </tbody>
            </table>
            <div className="inv-block" style={{ marginLeft: "auto", width: 240, fontSize: "0.92rem", lineHeight: 1.9 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Subtotal</span><strong>{formatMoney(eff.subtotal, currency)}</strong></div>
              {eff.discount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>Discount{discType === "pct" ? ` (${parseFloat(discVal) || 0}%)` : ""}</span><strong>−{formatMoney(eff.discount, currency)}</strong></div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>{taxLabel} ({parseFloat(taxPct) || 0}%)</span><strong>{formatMoney(eff.tax, currency)}</strong></div>
              {eff.shipping > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>Shipping / Handling</span><strong>{formatMoney(eff.shipping, currency)}</strong></div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #141210", paddingTop: 6, marginTop: 4, fontSize: "1.05rem" }}><span>Total due</span><strong style={{ color: accent }}>{formatMoney(eff.total, currency)}</strong></div>
              {eff.paid > 0 && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Amount paid</span><strong>−{formatMoney(eff.paid, currency)}</strong></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.05rem" }}><span>Balance due</span><strong style={{ color: accent }}>{formatMoney(eff.balance, currency)}</strong></div>
                  {eff.balance === 0 && <div style={{ textAlign: "right", fontSize: "0.8rem", color: "#1f8a4c", fontWeight: 700 }}>Paid in full ✓</div>}
                </>
              )}
            </div>
            {!isSimple && (payBank || payAccount || payMethod || payQrDataUrl) && (
              <div className="inv-block" style={{ border: "1.5px solid #141210", borderRadius: 8, padding: "10px 14px", marginTop: 18, fontSize: "0.88rem", lineHeight: 1.7, display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>Payment details</div>
                  {payBank && <div>Bank: {payBank}</div>}
                  {payAccount && <div>Account / IBAN: {payAccount}</div>}
                  {payMethod && <div>{payMethod}</div>}
                </div>
                {payQrDataUrl && <img src={payQrDataUrl} alt="Payment QR code" style={{ width: 76, height: 76, objectFit: "contain", flexShrink: 0 }} />}
              </div>
            )}
            {notes && <p style={{ fontSize: "0.85rem", color: "#4c4636", marginTop: 18, lineHeight: 1.6 }}>{notes}</p>}
            {!isSimple && sigDataUrl && (
              <div className="inv-block" style={{ marginTop: 22, textAlign: "right" }}>
                <img src={sigDataUrl} alt="Signature or stamp" style={{ maxHeight: 64, maxWidth: 190, objectFit: "contain", marginLeft: "auto", display: "block" }} />
                <div style={{ borderTop: "1px solid #141210", width: 190, marginLeft: "auto", marginTop: 4, paddingTop: 4, fontSize: "0.78rem", color: "#4c4636" }}>Authorized signature</div>
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={downloadPdf} disabled={pdfBusy}>
              {pdfBusy ? "Making PDF…" : "Download PDF (1-click)"}
            </button>
            <button type="button" className="btn" onClick={() => window.print()} title="Open the print dialog — choose 'Save as PDF'">
              Print / Save as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
