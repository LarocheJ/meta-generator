"use client";

import { useState, KeyboardEvent } from "react";

type Props = {
  onGenerate: (url: string, keywords: string[]) => void;
  loading: boolean;
};

export default function UrlForm({ onGenerate, loading }: Props) {
  const [url, setUrl] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [kwInput, setKwInput] = useState("");

  const addKeyword = () => {
    const kw = kwInput.trim().toLowerCase();
    if (kw && !keywords.includes(kw)) setKeywords((prev) => [...prev, kw]);
    setKwInput("");
  };

  const removeKeyword = (kw: string) =>
    setKeywords((prev) => prev.filter((k) => k !== kw));

  const handleKwKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addKeyword(); }
    if (e.key === "Backspace" && kwInput === "" && keywords.length > 0)
      setKeywords((prev) => prev.slice(0, -1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || loading) return;
    onGenerate(url, keywords);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* URL row */}
      <div
        style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "6px 6px 6px 16px", display: "flex", alignItems: "center", gap: "10px", transition: "border-color 0.2s" }}
        className="focus-within:!border-[var(--accent)]"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <input
          type="url" value={url} onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com" required
          style={{ background: "transparent", border: "none", outline: "none", color: "var(--text)", fontFamily: "'DM Mono', monospace", fontSize: "13px", flex: 1, width: "100%" }}
        />
        <button
          type="submit" disabled={loading || !url.trim()}
          style={{ background: loading ? "transparent" : "var(--accent)", color: loading ? "var(--muted)" : "#0a0a0a", border: loading ? "1px solid var(--border)" : "none", borderRadius: "8px", padding: "10px 20px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, cursor: loading || !url.trim() ? "not-allowed" : "pointer", flexShrink: 0, transition: "all 0.2s", letterSpacing: "0.01em", display: "flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}
        >
          {loading ? (
            <><span style={{ width: 12, height: 12, border: "1.5px solid var(--muted)", borderTopColor: "var(--text)", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />Scanning</>
          ) : "Generate →"}
        </button>
      </div>

      {/* Keywords row */}
      <div
        style={{ marginTop: 10, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "10px", padding: "8px 12px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px", minHeight: "42px", cursor: "text", transition: "border-color 0.2s" }}
        className="focus-within:!border-[var(--accent)]"
        onClick={() => document.getElementById("kw-input")?.focus()}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
        {keywords.map((kw) => (
          <span key={kw} style={{ background: "var(--chip-bg)", border: "1px solid var(--chip-border)", borderRadius: "6px", padding: "2px 8px 2px 10px", fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "var(--chip-text)", display: "flex", alignItems: "center", gap: 5 }}>
            {kw}
            <button type="button" onClick={(e) => { e.stopPropagation(); removeKeyword(kw); }} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", padding: 0, lineHeight: 1, fontSize: 13 }}>×</button>
          </span>
        ))}
        <input
          id="kw-input" type="text" value={kwInput}
          onChange={(e) => setKwInput(e.target.value)}
          onKeyDown={handleKwKeyDown} onBlur={addKeyword}
          placeholder={keywords.length === 0 ? "Add keywords (optional) — press Enter or comma" : ""}
          style={{ background: "transparent", border: "none", outline: "none", color: "var(--text)", fontFamily: "'DM Mono', monospace", fontSize: "11px", flex: 1, minWidth: "140px" }}
        />
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: var(--muted); }
      `}</style>
    </form>
  );
}
