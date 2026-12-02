import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ArrowLeft, Circle, Download } from "lucide-react";

import tbSend from "./assets/shots/tb-send.webp";
import tbReview from "./assets/shots/tb-review.webp";
import tbSettings from "./assets/shots/tb-settings.webp";
import tbMSend from "./assets/shots/tb-m-send.webp";
import tbMReview from "./assets/shots/tb-m-review.webp";
import tbMSettings from "./assets/shots/tb-m-settings.webp";
import mbSending from "./assets/shots/mb-sending.webp";
import mbPreview from "./assets/shots/mb-preview.webp";
import mbHistory from "./assets/shots/mb-history.webp";
import mbSettings from "./assets/shots/mb-settings.webp";

const shots = { tbSend, tbReview, tbSettings, tbMSend, tbMReview, tbMSettings, mbSending, mbPreview, mbHistory, mbSettings };

/* ---------- Palette ---------- */
/* Product-page pictures (screenshots + app mockups). Off until better captures are ready:
   set to true to bring them all back — nothing else needs to change. */
const SHOW_IMAGES = false;

/* Design tokens — site chrome only (the app mockups keep each app's own palette) */
const ink = "#14171A";
const bg = "#F8FAF9";
const border = "#E1E6E4";
const body = "#333937";
const muted = "#56605E";     // 6.2:1 on bg
const faint = "#66706E";     // 4.9:1 on bg, 4.6:1 on hover  (was 2.4:1)
const hover = "#EFF4F2";
const disabled = "#C9D0CE";
const onInk = "#FAFAF7";
const focus = "#17B8C4";

/* ---------- Real brand colors, one per tool (from actual app icons) ---------- */
const brand = {
  dsautomate: "#33C17A",
  microtask: "#E15A8A",
  textblast: "#8F82E8",
  mailblast: "#E08D4F",
  blast: "#4FC7DB",
  hub: "#4F8FFF",
};

/* ---------- Icon system: dark rounded tile, real accent glyph per app,
   matching the actual icon set you designed. ---------- */
function IconTile({ id, size = 44 }) {
  const c = brand[id];
  const glyphs = {
    dsautomate: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 12.5L13 6.5h5v5l-6 6-5-5z" fill={c} />
        <circle cx="9.2" cy="9.2" r="1.4" fill="#0B0C0D" />
        <circle cx="17" cy="7" r="3" fill="#0B0C0D" />
        <path d="M15.9 7.1l.7.8 1.4-1.5" stroke={c} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    microtask: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 12.5l2.6 2.6L17 7.7" stroke={c} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 5.2l.4 1.1 1.1.4-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4z" fill="#F7F8F8" />
      </svg>
    ),
    textblast: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="7" y="13" width="6" height="5" rx="1.6" fill={c} opacity="0.3" />
        <rect x="8.5" y="10" width="7" height="6" rx="2" fill={c} opacity="0.6" />
        <path d="M10.5 6h6a3.5 3.5 0 0 1 3.5 3.5v2a3.5 3.5 0 0 1-3.5 3.5h-3l-1.6 2v-2h-1.4A3.5 3.5 0 0 1 7 9.5v-.5A3.5 3.5 0 0 1 10.5 6z" fill={c} />
      </svg>
    ),
    mailblast: (
      <svg viewBox="0 0 24 24" fill="none">
        <g transform="translate(12,11) rotate(-18)">
          <path d="M8.5,0 -6,-3.2 0.5,0 -6,3.2 Z" fill={c} />
        </g>
        <g stroke={c} strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
          <line x1="6.6" y1="16.8" x2="4.4" y2="18" />
          <line x1="5.2" y1="15.3" x2="3.4" y2="16.3" />
        </g>
      </svg>
    ),
    blast: (
      <svg viewBox="0 0 24 24" fill="none">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="12" y1="12"
            x2={12 + 7 * Math.cos((deg * Math.PI) / 180)}
            y2={12 + 7 * Math.sin((deg * Math.PI) / 180)}
            stroke={c} strokeWidth="1.9" strokeLinecap="round"
          />
        ))}
        <circle cx="12" cy="12" r="2.3" fill={c} />
      </svg>
    ),
    hub: (
      <svg viewBox="0 0 24 24" fill="none">
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const x = 12 + 6.2 * Math.cos((deg * Math.PI) / 180);
          const y = 12 + 6.2 * Math.sin((deg * Math.PI) / 180);
          return (
            <g key={deg}>
              <line x1="12" y1="12" x2={x} y2={y} stroke={c} strokeWidth="1.1" opacity="0.55" />
              <circle cx={x} cy={y} r="1.7" fill={c} />
            </g>
          );
        })}
        <circle cx="12" cy="12" r="2.6" fill={c} />
      </svg>
    ),
  };
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.22,
      background: "linear-gradient(#0F1011, #050506)",
      border: "0.5px solid #1C1D1F",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>
      <div style={{ width: size * 0.58, height: size * 0.58 }}>{glyphs[id]}</div>
    </div>
  );
}

/* ---------- Faithful UI recreations, grounded in the real mockups ---------- */
function StatusPill({ label, tone }) {
  const tones = {
    live: { bg: "#45C4A0", color: "#0F2E1F" },
    listing: { bg: "#0F2E24", color: "#45C4A0" },
    error: { bg: "#2E2410", color: "#D9A441" },
    draft: { bg: "#131415", color: "#5E6167" },
  };
  const t = tones[tone];
  return <span style={{ fontSize: 9, borderRadius: 4, padding: "2px 7px", background: t.bg, color: t.color, fontWeight: 500 }}>{label}</span>;
}

function DSAutomateMockup() {
  const [screen, setScreen] = useState("hub");
  const [analyzed, setAnalyzed] = useState(false);
  const navItems = ["Analyze", "Hub", "Settings"];
  const navKey = { Analyze: "analyze", Hub: "hub", Settings: "settings" };
  return (
    <div style={{ height: "100%", background: "#08090A", color: "#F7F8F8", fontSize: 10.5, display: "flex" }}>
      <div style={{ width: 78, borderRight: "0.5px solid #1C1D1F", padding: "12px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16, paddingLeft: 2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 4, background: brand.dsautomate }} />
          <span style={{ fontWeight: 600, fontSize: 9.5 }}>DSAutomate</span>
        </div>
        {navItems.map((n) => (
          <button
            key={n}
            onClick={() => setScreen(navKey[n])}
            style={{
              display: "block", width: "100%", textAlign: "left", padding: "5px 7px", borderRadius: 5, border: "none",
              background: screen === navKey[n] ? "#0F1011" : "transparent",
              color: screen === navKey[n] ? brand.dsautomate : "#8A8F98",
              fontSize: 9.5, marginBottom: 3, cursor: "pointer", fontFamily: "inherit",
            }}
          >{n}</button>
        ))}
      </div>
      <div style={{ flex: 1, padding: 14, overflow: "hidden" }}>
        {screen === "hub" && (
          <>
            <div style={{ fontSize: 8.5, color: "#5E6167", textTransform: "uppercase" }}>Hub</div>
            <div style={{ fontWeight: 600, fontSize: 12.5, marginBottom: 10 }}>Seller Command Center</div>
            {[
              { t: "Moissanite tennis bracelet, 6mm", sku: "DSA-1042", price: "$89.99", status: "live", label: "Live", profit: "$31.20" },
              { t: "Wireless earbuds case, USB-C", sku: "DSA-1051", price: "$18.50", status: "listing", label: "Publishing", profit: "—" },
              { t: "Ceramic plant pot, 8in", sku: "DSA-1063", price: "$28.00", status: "error", label: "Error", profit: "—" },
            ].map((r) => (
              <div key={r.sku} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderTop: "0.5px solid #1C1D1F" }}>
                <div style={{ width: 20, height: 20, borderRadius: 4, background: "#131415", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.t}</div>
                  <div style={{ fontSize: 8.5, color: "#5E6167" }}>SKU {r.sku}</div>
                </div>
                <div style={{ fontSize: 9.5 }}>{r.price}</div>
                <StatusPill label={r.label} tone={r.status} />
                <div style={{ fontSize: 9.5, color: r.profit === "—" ? "#5E6167" : "#4FB871", width: 34, textAlign: "right" }}>{r.profit}</div>
              </div>
            ))}
          </>
        )}
        {screen === "analyze" && (
          <>
            <div style={{ fontSize: 8.5, color: "#5E6167", textTransform: "uppercase" }}>Analyze</div>
            <div style={{ fontWeight: 600, fontSize: 12.5, marginBottom: 10 }}>New Listing</div>
            <div style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: 10, marginBottom: 10 }}>
              <div style={{ fontSize: 9, color: "#5E6167", fontFamily: "ui-monospace,monospace" }}>https://silverpalaceinc.com/…</div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button onClick={() => setAnalyzed(true)} style={{ background: brand.dsautomate, color: "#0F2E1F", border: "none", borderRadius: 5, padding: "5px 12px", fontSize: 9.5, fontWeight: 600, cursor: "pointer" }}>Analyze</button>
              </div>
            </div>
            {analyzed && (
              <div style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: 10 }}>
                <div style={{ fontSize: 10 }}>Moissanite solitaire pendant, 1ct</div>
                <div style={{ fontSize: 8.5, color: "#5E6167", marginTop: 4 }}>cost $56.00 · suggested price $142.00 · demand 8.4</div>
              </div>
            )}
          </>
        )}
        {screen === "settings" && (
          <>
            <div style={{ fontSize: 8.5, color: "#5E6167", textTransform: "uppercase" }}>Settings</div>
            <div style={{ fontWeight: 600, fontSize: 12.5, marginBottom: 10 }}>Configuration & diagnostics</div>
            {[["Margin under $200", "0.35"], ["Margin over $200", "0.22"], ["eBay fee %", "0.13"]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderTop: "0.5px solid #1C1D1F", fontSize: 9.5 }}>
                <span style={{ color: "#8A8F98" }}>{l}</span><span>{v}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

/* Microtask Copilot is a narrow extension popup, not a browser window —
   shown as three vertical panels (different screens) instead of one landscape frame. */
function MicrotaskPanel({ which }) {
  return (
    <div style={{ height: "100%", background: "#08090A", color: "#F7F8F8", fontSize: 9.5, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "10px 12px", borderBottom: "0.5px solid #1C1D1F", display: "flex", alignItems: "center", gap: 7 }}>
        <IconTile id="microtask" size={18} />
        <span style={{ fontWeight: 600, fontSize: 10.5 }}>Microtask Copilot</span>
      </div>
      <div style={{ padding: 12, flex: 1, overflow: "hidden" }}>
        {which === "links" && (
          <>
            <div style={{ fontSize: 8, color: "#5E6167", textTransform: "uppercase", marginBottom: 7 }}>Quick links</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {["MTurk", "Clickworker", "Microworkers", "TestingTime", "Toloka", "Neevo", "UserTesting"].map((n) => (
                <span key={n} style={{ fontSize: 8, border: "0.5px solid #1C1D1F", borderRadius: 5, padding: "4px 7px" }}>{n}</span>
              ))}
            </div>
          </>
        )}
        {which === "scanner" && (
          <>
            <div style={{ fontSize: 8, color: "#5E6167", textTransform: "uppercase", marginBottom: 7 }}>Task scanner</div>
            <div style={{ background: brand.microtask, color: "#2E1420", borderRadius: 5, padding: "5px 9px", fontSize: 8.5, fontWeight: 600, display: "inline-block", marginBottom: 9 }}>
              Scan tasks on this page
            </div>
            {[
              { plat: "UserInterviews", title: "30-min UX study, remote", pay: "$45" },
              { plat: "Prolific", title: "Survey on shopping habits", pay: "$12" },
            ].map((t) => (
              <div key={t.plat} style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: "7px 9px", marginBottom: 5 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 7.5, background: "#3A1526", color: "#F0C4D6", borderRadius: 4, padding: "1px 5px" }}>{t.plat}</span>
                  <span style={{ fontSize: 9, fontWeight: 600 }}>{t.pay}</span>
                </div>
                <div style={{ fontSize: 8.5, marginTop: 4 }}>{t.title}</div>
              </div>
            ))}
          </>
        )}
        {which === "timer" && (
          <>
            <div style={{ fontSize: 8, color: "#5E6167", textTransform: "uppercase", marginBottom: 7 }}>Timer</div>
            <div style={{ fontFamily: "ui-monospace,monospace", fontSize: 20, textAlign: "center", marginBottom: 8 }}>00:04:12</div>
            <div style={{ display: "flex", gap: 5, justifyContent: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 8, background: brand.microtask, color: "#2E1420", borderRadius: 5, padding: "4px 9px" }}>Stop</span>
              <span style={{ fontSize: 8, border: "0.5px solid #1C1D1F", borderRadius: 5, padding: "4px 9px" }}>Reset</span>
            </div>
            <div style={{ fontSize: 8, color: "#5E6167", textTransform: "uppercase", marginBottom: 6 }}>AI task helper</div>
            <div style={{ fontSize: 8.5, background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: 8, lineHeight: 1.5 }}>
              Reward-to-time ratio is strong ($77/hr) — worth prioritizing.
            </div>
          </>
        )}
      </div>
    </div>
  );
}



function BlastMockup() {
  const [screen, setScreen] = useState("contacts");
  const [channel, setChannel] = useState("both");
  return (
    <div style={{ height: "100%", background: "#08090A", color: "#F7F8F8", fontSize: 10.5, display: "flex" }}>
      <div style={{ width: 82, borderRight: "0.5px solid #1C1D1F", padding: "12px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14, paddingLeft: 2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 4, background: brand.blast }} />
          <span style={{ fontWeight: 600, fontSize: 9.5 }}>Blast</span>
        </div>
        {["Contacts", "Compose", "Templates"].map((n) => (
          <button
            key={n}
            onClick={() => setScreen(n.toLowerCase())}
            style={{
              display: "block", width: "100%", textAlign: "left", padding: "5px 7px", borderRadius: 5, border: "none",
              background: screen === n.toLowerCase() ? "#0F1011" : "transparent",
              color: screen === n.toLowerCase() ? brand.blast : "#8A8F98",
              fontSize: 9, marginBottom: 3, cursor: "pointer", fontFamily: "inherit",
            }}
          >{n}</button>
        ))}
      </div>
      <div style={{ flex: 1, padding: 14, overflow: "hidden" }}>
        {screen === "contacts" && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8.5, color: "#5E6167", marginBottom: 8 }}>
              <span>Name</span><span>Status</span>
            </div>
            {[
              { n: "M. Alvarez", ch: "(208) 555-0142", s: "Sent", c: "#4FB871" },
              { n: "D. Kowalski", ch: "d.kowalski@mail.com", s: "Sending", c: brand.blast },
              { n: "R. Chen", ch: "(415) 555-0119", s: "Failed", c: "#D9A441" },
              { n: "J. Whitfield", ch: "j.whitfield@mail.com", s: "Queued", c: "#5E6167" },
            ].map((r) => (
              <div key={r.n} style={{ display: "flex", alignItems: "center", padding: "6px 0", borderTop: "0.5px solid #1C1D1F" }}>
                <span style={{ flex: 1 }}>{r.n}</span>
                <span style={{ fontSize: 9, color: "#8A8F98", width: 90 }}>{r.ch}</span>
                <span style={{ fontSize: 9, color: r.c }}>{r.s}</span>
              </div>
            ))}
          </>
        )}
        {screen === "compose" && (
          <>
            <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
              {[["both", "Both"], ["sms", "SMS only"], ["email", "Email only"]].map(([k, l]) => (
                <button key={k} onClick={() => setChannel(k)} style={{
                  fontSize: 8.5, padding: "4px 9px", borderRadius: 5, cursor: "pointer", fontFamily: "inherit",
                  border: channel === k ? "none" : "0.5px solid #1C1D1F",
                  background: channel === k ? "#0C2E33" : "transparent",
                  color: channel === k ? brand.blast : "#8A8F98",
                }}>{l}</button>
              ))}
            </div>
            <div style={{ fontSize: 8.5, color: "#5E6167", marginBottom: 6 }}>Message</div>
            <div style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: 10, fontSize: 9.5, minHeight: 50 }}>
              Hey {"{name}"}, still good to go this week?
            </div>
            <div style={{ display: "flex", gap: 4, marginTop: 8, marginBottom: 12 }}>
              {["{name}", "{address}", "{city}"].map((c) => (
                <span key={c} style={{ fontSize: 8, color: brand.blast, background: "#0C2E33", borderRadius: 4, padding: "2px 6px" }}>{c}</span>
              ))}
            </div>
            <div style={{ background: brand.blast, color: "#04252B", borderRadius: 5, padding: "6px 0", textAlign: "center", fontSize: 9.5, fontWeight: 600 }}>Send to 214 contacts</div>
          </>
        )}
        {screen === "templates" && (
          [
            { n: "Install follow-up", meta: "Both · used 38 times" },
            { n: "Missed appointment", meta: "SMS only · used 12 times" },
            { n: "Referral ask", meta: "Email only · used 6 times" },
          ].map((t) => (
            <div key={t.n} style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: "8px 11px", marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 9.5 }}>{t.n}</div>
                <div style={{ fontSize: 8, color: "#5E6167", marginTop: 2 }}>{t.meta}</div>
              </div>
              <span style={{ fontSize: 9, color: brand.blast }}>Use</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function HubMockup() {
  return (
    <div style={{ height: "100%", background: "#08090A", color: "#F7F8F8", fontSize: 10.5, padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <IconTile id="hub" size={22} />
        <span style={{ fontWeight: 600, fontSize: 12 }}>BVA Hub</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
        {[
          { l: "Income", v: "$41,280", c: "#4FB871" },
          { l: "Expense", v: "$12,940", c: "#D9A441" },
          { l: "Contacts", v: "71", c: "#F7F8F8" },
          { l: "Ventures", v: "6", c: "#F7F8F8" },
        ].map((s) => (
          <div key={s.l} style={{ background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: "8px 10px" }}>
            <div style={{ fontSize: 8, color: "#5E6167", textTransform: "uppercase" }}>{s.l}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: s.c, marginTop: 3 }}>{s.v}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 9, color: "#5E6167", marginBottom: 6 }}>Ventures</div>
      {[
        { n: "BeyondPro", model: "D2D fiber internet sales", income: "$22,400" },
        { n: "CellularElite LLC", model: "E-commerce / arbitrage", income: "$9,340" },
        { n: "DSAutomate", model: "eBay listing automation", income: "$2,940" },
      ].map((v) => (
        <div key={v.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0F1011", border: "0.5px solid #1C1D1F", borderRadius: 6, padding: "8px 12px", marginBottom: 5 }}>
          <div>
            <div style={{ fontSize: 10 }}>{v.n}</div>
            <div style={{ fontSize: 8, color: "#5E6167" }}>{v.model}</div>
          </div>
          <div style={{ fontSize: 9.5, color: "#4FB871" }}>{v.income}</div>
        </div>
      ))}
    </div>
  );
}

const Mockups = {
  dsautomate: DSAutomateMockup,
  blast: BlastMockup,
  hub: HubMockup,
};

/* ---------- Data ---------- */
const TOOLS = [
  {
    id: "dsautomate",
    name: "DSAutomate",
    tagline: "eBay listing automation, end to end",
    problem: "Running a real eBay store means constant manual work — sourcing, pricing, listing, tracking stock — that doesn't scale past a handful of SKUs.",
    desc: "Pulls in supplier URLs, calculates margin and demand automatically, and publishes straight to eBay. The Seller Command Center tracks every listing's status — live, publishing, or errored — with profit shown per item.",
    features: [
      "Paste supplier URLs, get list price, cost, profit margin, and demand score automatically",
      "Per-listing status tracking — live, publishing, or errored — with retry built in",
      "Configurable margin tiers and eBay fee handling in settings",
      "ScraperAPI and Remove.bg integrations for sourcing and photo cleanup",
    ],
    status: "In progress", stack: "Python · Node.js · React/Vite",
    links: { web: null, download: null },
  },
  {
    id: "microtask",
    name: "Microtask Copilot",
    tagline: "A Chrome extension for getting through small work, fast",
    problem: "Repetitive digital busywork — the kind that's too small to schedule but too annoying to ignore — tends to just pile up and never get done.",
    desc: "Scans task platforms, scores what it finds against a dollar target, and keeps a running timer so a work session actually gets finished.",
    features: [
      "Scans the current page and pulls in tasks with pay and estimated time",
      "\"Optimize\" sorts and re-ranks the queue against a configurable dollar goal",
      "Built-in session timer, per-task notes, and an AI helper that can analyze the current task",
      "Quick links to MTurk, Clickworker, Microworkers, TestingTime, Toloka, and more",
    ],
    status: "Near launch", stack: "Chrome Extension (Manifest V3)",
    links: { web: null, download: null },
  },
  {
    id: "textblast",
    name: "Text Blast",
    tagline: "Personalized texts to a lead list, sent from your own number",
    problem: "Following up with a lead list by text means copy-pasting names, guessing which numbers are real mobiles, and keeping track of who already opted out — by hand, for hundreds of rows.",
    desc: "Upload a CSV, write one message with merge fields, and Text Blast cleans the list, skips numbers it shouldn't text, and sends one paced text at a time from your own iPhone or Android line.",
    features: [
      "Cleans every list on import — normalizes numbers and skips landlines, VoIP, duplicates, and do-not-contact entries",
      "Preview every message and send yourself a test before anything goes out",
      "Automatic opt-out line, a shared do-not-text list, and a configurable daily send window",
      "Multi-user workspaces — each person connects their own phone line and shares history and templates",
      "Works with iPhone through BlueBubbles or Android through SMSGate; light and dark themes, responsive on phones",
    ],
    status: "Live", stack: "Python · FastAPI · SQLite · Web app",
    links: { web: null, download: null },
    cta: { label: "Open Text Blast", href: "https://text-blast.up.railway.app/" },
    screenshots: {
      ratio: "1280 / 1040",
      screens: [
        { label: "Send", src: shots.tbSend, alt: "Text Blast send screen: 4 texts to 3 people, message editor with merge fields, and activity log",
          caption: "Upload a list, write once with merge fields, preview, and send. It tells you who it will skip, and why." },
        { label: "Review", src: shots.tbReview, alt: "Text Blast review list showing the contacts that will be texted",
          caption: "Every contact on its own card, split into who will be texted and who was skipped." },
        { label: "Settings", src: shots.tbSettings, alt: "Text Blast phone line settings for iPhone and Android",
          caption: "Connect your own iPhone or Android line, then tune pacing, audience rules, and team access." },
      ],
      phones: [
        { src: shots.tbMSend, alt: "Text Blast send screen on a phone" },
        { src: shots.tbMReview, alt: "Text Blast review list on a phone" },
        { src: shots.tbMSettings, alt: "Text Blast settings on a phone" },
      ],
      phoneCaption: "The same app on a phone — fully responsive, light and dark.",
    },
  },
  {
    id: "mailblast",
    name: "Mail Blast",
    tagline: "Personalized email campaigns, sent from your own Gmail",
    problem: "Mail merge through Sheets and Gmail drafts is slow, fragile, and easy to get wrong at volume — one bad row or a half-finished send and you're not sure who got what.",
    desc: "Import a lead list, write one email with merge tags, and send a paced campaign straight from your own Gmail account — no bulk-mail service and no new sending reputation to build.",
    features: [
      "Sign in with Google and connect one or more Gmail accounts, each with its own sender name, pacing, and daily cap",
      "Paced sends with built-in jitter and a rolling 24-hour cap to stay inside Gmail's limits",
      "Live progress, per-recipient activity log, and a crash-safe resume if a send is interrupted",
      "Preview real merged messages, save templates, and reload failed leads for a retry",
      "Unsubscribe line and mailing address added automatically, with a configurable footer",
    ],
    status: "Live", stack: "Python · FastAPI · Postgres · Web app",
    links: { web: null, download: null },
    cta: { label: "Open Mail Blast", href: "https://mail-blast.up.railway.app/" },
    note: "Evolved from the original Email Offer Generator.",
    screenshots: {
      ratio: "1600 / 1025",
      screens: [
        { label: "Sending", src: shots.mbSending, alt: "Mail Blast mid-send: progress bar at 104 of 214 and a live activity log",
          caption: "A paced send in progress, with live progress and a per-recipient log." },
        { label: "Preview", src: shots.mbPreview, alt: "Mail Blast message preview with merged recipient details",
          caption: "Preview real merged messages before anything is sent." },
        { label: "History", src: shots.mbHistory, alt: "Mail Blast sent history",
          caption: "A record of every recipient, subject, status, and time." },
        { label: "Settings", src: shots.mbSettings, alt: "Mail Blast sending settings: pacing, daily cap, and footer",
          caption: "Pacing, daily cap, and the unsubscribe footer for each connected Gmail account." },
      ],
    },
  },
  {
    id: "blast",
    name: "Blast",
    tagline: "One outreach tool, both channels — SMS and email together",
    problem: "Running Text Blast and Mail Blast as separate tools meant two contact lists, two send histories, and no way to see the whole conversation with a lead in one place.",
    desc: "Merges Text Blast and Mail Blast into a single app: one contact list, a channel picker per message (SMS, email, or both), shared templates, and one combined history.",
    features: [
      "Single contacts view with live per-contact channel and send status",
      "Compose screen with a Both / SMS-only / Email-only picker and live character/segment counting",
      "Reusable templates with usage counts",
      "Combined send history across both channels",
    ],
    status: "Coming soon", stack: "Python · FastAPI",
    links: { web: null, download: null },
  },
  {
    id: "hub",
    name: "BVA Hub",
    tagline: "One dashboard for every business, one login",
    problem: "Running multiple businesses at once means the same information — contacts, income, expenses, tasks — living in a different spreadsheet or tool for each one.",
    desc: "A single hub with one venture per business — BeyondPro, CellularElite, DSAutomate, and more — each with its own contacts, transactions, and tasks, rolled up into one income/expense view.",
    features: [
      "Per-venture contacts, transactions, and task tracking with a shared income/expense rollup",
      "Venture-specific modules — listings for DSAutomate, deals for wholesaling, reps for D2D sales",
      "One login across every business instead of separate tools per venture",
    ],
    status: "In progress", stack: "Python · Node.js · React/Vite",
    links: { web: null, download: null },
  },
];


/* Only products marked "Live" are shown. Change a product's status to "Live" and it appears automatically. */
const LIVE = TOOLS; // all products; statuses shown via badge

const STATUS = {
  "Live":        { dot: "#2FA36B", text: "#1B7A4C" },
  "Near launch": { dot: focus, text: "#0B7480" },
  "In progress": { dot: "#B08A2E", text: "#86660F" },
  "Coming soon": { dot: "#9CA5A3", text: muted },
};
const STATUS_ORDER = ["Live", "Near launch", "In progress", "Coming soon"];

function StatusBadge({ status, size = 13 }) {
  const c = STATUS[status] || STATUS["Coming soon"];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Circle size={7} fill={c.dot} color={c.dot} aria-hidden="true" />
      <span style={{ fontSize: size, color: c.text }}>{status}</span>
    </span>
  );
}

function SectionLabel({ children, size = "sm" }) {
  return (
    <div style={{ fontSize: size === "lg" ? 15 : 13, color: size === "lg" ? "#4A524F" : faint, fontWeight: size === "lg" ? 600 : 400, marginBottom: size === "lg" ? 32 : 24 }}>
      {children}
    </div>
  );
}

function Masthead({ onHome }) {
  return (
    <div onClick={onHome} style={{ display: "flex", alignItems: "baseline", gap: 12, cursor: "pointer", width: "fit-content" }}>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em" }}>BVA</span>
      <span style={{ fontSize: 13, color: faint, letterSpacing: "0.01em" }}>Business Vault Axis</span>
    </div>
  );
}

function ToolRow({ tool, first, onOpenTool }) {
  return (
    <button
      onClick={() => onOpenTool(tool.id)}
              className="tool-row"
              style={{
                padding: "26px 10px", margin: "0 -10px", width: "calc(100% + 20px)",
                borderTop: first ? `1px solid ${border}` : "none", borderBottom: `1px solid ${border}`,
                borderLeft: "none", borderRight: "none", background: "none",
                display: "grid", gridTemplateColumns: "48px 180px 1fr auto", gap: 24, alignItems: "center",
                cursor: "pointer", borderRadius: 8, transition: "background 0.15s ease",
                fontFamily: "inherit", textAlign: "left", color: "inherit",
              }}
            >
              <IconTile id={tool.id} size={48} />
              <div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 18, letterSpacing: "-0.01em" }}>{tool.name}</div>
                <div style={{ marginTop: 4 }}><StatusBadge status={tool.status} /></div>
              </div>
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: body, margin: "0 0 5px" }}>{tool.tagline}</p>
                <span style={{ fontSize: 13, color: faint }}>{tool.stack}</span>
              </div>
              <ArrowUpRight size={18} color={faint} aria-hidden="true" />
            </button>
  );
}


/* ---------- Home ---------- */
function Home({ onOpenTool }) {
  return (
    <>
      <header style={{ marginBottom: 64 }}>
        <div style={{ marginBottom: 48 }}><Masthead onHome={() => {}} /></div>
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
          fontSize: "clamp(34px, 5.5vw, 52px)", lineHeight: 1.1, letterSpacing: "-0.03em",
          margin: "0 0 22px", maxWidth: 680,
        }}>
          Software built to run a business.
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: muted, maxWidth: 480, margin: 0, fontWeight: 400 }}>
          Business Vault Axis builds software for the work of running a business —
          each product proven in our own ventures first, then released to everyone.
        </p>
      </header>

      <section style={{ marginBottom: 96, marginTop: 96 }}>
        <SectionLabel size="lg">Products</SectionLabel>
        <div>
          {[...LIVE]
            .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status))
            .map((tool, i) => (
              <ToolRow key={tool.id} tool={tool} first={i === 0} onOpenTool={onOpenTool} />
            ))}
        </div>
      </section>

    </>
  );
}

function Gallery({ shots: g, accent: tint }) {
  const hasPhones = g.phones && g.phones.length > 0;
  const tabs = [...g.screens.map((x) => x.label), ...(hasPhones ? ["Phone"] : [])];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(null);
  const closeRef = useRef(null);
  const returnFocus = useRef(null);
  const openZoom = (x) => { returnFocus.current = document.activeElement; setZoom(x); };
  const closeZoom = () => { setZoom(null); if (returnFocus.current) returnFocus.current.focus(); };
  useEffect(() => {
    if (!zoom) return;
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeZoom();
      if (e.key === "Tab") e.preventDefault(); // only one focusable control in the overlay
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    const el = e.currentTarget.querySelectorAll("[role=tab]")[next];
    if (el) el.focus();
  };

  const isPhone = hasPhones && active === tabs.length - 1;
  const caption = isPhone ? g.phoneCaption : g.screens[active].caption;

  return (
    <div style={{ marginBottom: 64 }}>
      <div role="tablist" aria-label="Product screens" onKeyDown={onKeyDown} style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {tabs.map((t, i) => (
          <button
            key={t} role="tab" id={`tab-${i}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)} className={"gal-tab" + (active === i ? " is-active" : "")}
          >{t}</button>
        ))}
      </div>

      <div style={{ position: "relative", aspectRatio: g.ratio, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden", background: "#EEF2F0" }}>
        {g.screens.map((x, i) => (
          <button
            key={x.src} className="gal-img-btn" onClick={() => openZoom(x)} aria-label={`Enlarge: ${x.alt}`} tabIndex={active === i ? 0 : -1}
            style={{ position: "absolute", inset: 0, padding: 0, border: "none", background: "none", cursor: "zoom-in",
                     opacity: active === i ? 1 : 0, pointerEvents: active === i ? "auto" : "none", transition: "opacity 0.22s ease" }}
          >
            <img src={x.src} alt={x.alt} loading={i === 0 ? undefined : "lazy"} style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: "top" }} />
          </button>
        ))}
        {hasPhones && (
          <div aria-hidden={!isPhone} style={{
            position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: "4%", padding: 0,
            opacity: isPhone ? 1 : 0, pointerEvents: isPhone ? "auto" : "none", transition: "opacity 0.22s ease",
          }}>
            {g.phones.map((p) => (
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy"
                style={{ height: "74%", width: "auto", aspectRatio: "390 / 844", flexShrink: 0, display: "block", objectFit: "cover", borderRadius: 16, border: `1px solid ${border}`, boxShadow: "0 1px 2px rgba(20,23,26,0.06), 0 8px 24px rgba(20,23,26,0.08)" }} />
            ))}
          </div>
        )}
      </div>

      <p style={{ margin: "14px 2px 0", fontSize: 14, lineHeight: 1.55, color: muted, minHeight: 44 }}>
        <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3, background: tint, marginRight: 9, verticalAlign: "middle", position: "relative", top: -1 }} />
        {caption}
      </p>

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={closeZoom}
          style={{ position: "fixed", inset: 0, background: "rgba(10,12,12,0.82)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, cursor: "zoom-out" }}>
          <button ref={closeRef} onClick={closeZoom} aria-label="Close" className="lb-close">✕</button>
          <img src={zoom.src} alt={zoom.alt} style={{ maxWidth: "min(1280px, 100%)", maxHeight: "100%", borderRadius: 12, display: "block" }} />
        </div>
      )}
    </div>
  );
}

/* ---------- Tool detail ---------- */
function ToolDetail({ tool, onBack }) {
  const Mockup = Mockups[tool.id];
  return (
    <>
      <div style={{ marginBottom: 48 }}><Masthead onHome={onBack} /></div>
      <button onClick={onBack} className="back-btn" style={{
        display: "flex", alignItems: "center", gap: 8, background: "none", border: "none",
        color: muted, fontSize: 14, cursor: "pointer", padding: "4px 0", marginBottom: 48,
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}>
        <ArrowLeft size={15} /> All products
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <IconTile id={tool.id} size={56} />
        <div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 32, letterSpacing: "-0.02em", margin: 0 }}>{tool.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <StatusBadge status={tool.status} />
            <span style={{ fontSize: 13, color: disabled }}>·</span>
            <span style={{ fontSize: 13, color: faint }}>{tool.stack}</span>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 18, lineHeight: 1.6, color: body, maxWidth: 580, margin: "0 0 8px" }}>{tool.tagline}</p>
      {tool.note && (
        <p style={{ fontSize: 13, color: faint, maxWidth: 580, margin: "0 0 52px", fontStyle: "italic" }}>{tool.note}</p>
      )}
      {!tool.note && <div style={{ marginBottom: 64 }} />}

      {!SHOW_IMAGES ? null : tool.screenshots ? (
        <Gallery shots={tool.screenshots} accent={brand[tool.id]} />
      ) : tool.id === "microtask" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, height: 320, marginBottom: 64 }}>
          {["links", "scanner", "timer"].map((w) => (
            <div key={w} style={{ border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
              <MicrotaskPanel which={w} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ border: `1px solid ${border}`, borderRadius: 12, height: 320, overflow: "hidden", marginBottom: 64 }}>
          <Mockup />
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 64 }} className="detail-grid">
        <div>
          <SectionLabel>The problem</SectionLabel>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: body, margin: 0 }}>{tool.problem}</p>
        </div>
        <div>
          <SectionLabel>What it does</SectionLabel>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: body, margin: "0 0 16px" }}>{tool.desc}</p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {tool.features.map((f) => (
              <li key={f} style={{ fontSize: 14, lineHeight: 1.6, color: muted, paddingLeft: 14, position: "relative", marginBottom: 8 }}>
                <span style={{ position: "absolute", left: 0, color: brand[tool.id] }}>—</span>{f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, borderTop: `1px solid ${border}`, paddingTop: 32, alignItems: "center" }}>
        {tool.cta ? (
          <a className="cta-btn cta-active" href={tool.cta.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            {tool.cta.label} <ArrowUpRight size={15} />
          </a>
        ) : (
          <>
            <button className={"cta-btn" + (tool.links.web ? " cta-active" : " cta-disabled")} disabled={!tool.links.web}>
              Open web app <ArrowUpRight size={15} />
            </button>
            <button className={"cta-btn-outline" + (tool.links.download ? " cta-active-outline" : " cta-disabled-outline")} disabled={!tool.links.download}>
              Download <Download size={15} />
            </button>
            {!tool.links.web && !tool.links.download && <span style={{ fontSize: 13, color: faint }}>{tool.status === "Near launch" ? "Launching soon" : "Not shipped yet"}</span>}
          </>
        )}
      </div>
    </>
  );
}

/* ---------- Root ---------- */
export default function Portfolio() {
  const [view, setView] = useState({ page: "home" });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);
  const tool = view.page === "tool" ? TOOLS.find((t) => t.id === view.id) : null;

  return (
    <div style={{ background: bg, color: ink, minHeight: "100vh", fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <div style={{
        maxWidth: 900, margin: "0 auto", padding: "76px 24px 130px",
        opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(6px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}>
        {view.page === "home" && <Home onOpenTool={(id) => setView({ page: "tool", id })} />}
        {view.page === "tool" && tool && <ToolDetail tool={tool} onBack={() => setView({ page: "home" })} />}

        <footer style={{ marginTop: 128, paddingTop: 24, borderTop: `1px solid ${border}`, fontSize: 13, color: faint }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
            <span>© {new Date().getFullYear()} Business Vault Axis</span>
            <a href="mailto:businessvaultaxis@gmail.com" className="footer-link" style={{ color: muted, textDecoration: "none" }}>
              businessvaultaxis@gmail.com
            </a>
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 12 }}>
            <a href="https://text-blast.up.railway.app/privacy" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ color: faint, textDecoration: "none" }}>Text Blast privacy</a>
            <a href="https://mail-blast.up.railway.app/privacy" target="_blank" rel="noopener noreferrer" className="footer-link" style={{ color: faint, textDecoration: "none" }}>Mail Blast privacy</a>
          </div>
        </footer>
      </div>

      <style>{`
        .tool-row:hover { background: ${hover}; }
        .gal-tab {
          font-family: 'IBM Plex Sans', sans-serif; font-size: 14px; color: ${muted}; background: transparent;
          border: 1px solid ${border}; border-radius: 8px; padding: 7px 14px; cursor: pointer;
          transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
        }
        .gal-tab:hover { color: ${ink}; border-color: ${disabled}; }
        .gal-tab.is-active { color: ${onInk}; background: ${ink}; border-color: ${ink}; }
        .gal-tab:focus-visible, .gal-img-btn:focus-visible { outline: 2px solid ${focus}; outline-offset: 2px; }
        .tool-row:focus-visible { outline: 2px solid ${focus}; outline-offset: 2px; background: ${hover}; }
        .back-btn:hover { color: ${ink}; }
        .back-btn:focus-visible { outline: 2px solid ${focus}; outline-offset: 2px; }
        .footer-link:hover { color: ${ink}; text-decoration: underline; }
        .footer-link:focus-visible { outline: 2px solid ${focus}; outline-offset: 3px; border-radius: 4px; }
        .cta-btn {
          display: flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 8px; font-size: 14px;
          font-family: 'IBM Plex Sans', sans-serif; border: 1px solid transparent;
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .cta-active { background: ${ink}; color: ${onInk}; border-color: ${ink}; cursor: pointer; }
        .cta-active:hover { background: #2A2D31; }
        .cta-active:active { transform: scale(0.98); }
        .cta-active:focus-visible { outline: 2px solid ${focus}; outline-offset: 2px; }
        .cta-disabled { background: transparent; color: ${disabled}; border-color: ${border}; cursor: not-allowed; }
        .cta-btn-outline {
          display: flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 8px; font-size: 14px;
          font-family: 'IBM Plex Sans', sans-serif; background: transparent; border: 1px solid ${border};
          transition: border-color 0.15s ease, transform 0.1s ease;
        }
        .cta-active-outline { color: ${ink}; cursor: pointer; }
        .cta-active-outline:hover { border-color: ${ink}; }
        .cta-active-outline:active { transform: scale(0.98); }
        .cta-disabled-outline { color: ${disabled}; cursor: not-allowed; }
        .lb-close {
          position: absolute; top: 16px; right: 16px; width: 44px; height: 44px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.25);
          background: rgba(20,23,26,0.6); color: #fff; font-size: 18px; cursor: pointer;
        }
        .lb-close:hover { background: rgba(20,23,26,0.85); }
        .lb-close:focus-visible { outline: 2px solid ${focus}; outline-offset: 2px; }
        @media (max-width: 720px) {
          .tool-row { grid-template-columns: 48px 1fr 18px !important; gap: 4px 16px !important; align-items: start !important; padding-top: 20px !important; padding-bottom: 20px !important; }
          .tool-row > :nth-child(1) { grid-row: 1 / span 2; }
          .tool-row > :nth-child(2) { grid-column: 2; grid-row: 1; }
          .tool-row > :nth-child(3) { grid-column: 2 / 4; grid-row: 2; }
          .tool-row > :nth-child(4) { grid-column: 3; grid-row: 1; align-self: center; }
          .detail-grid { grid-template-columns: 1fr !important; }
          .gal-tab { padding: 0 14px; min-height: 40px; font-size: 13px; }
          .back-btn { min-height: 40px; }
        }
      `}</style>
    </div>
  );
}
