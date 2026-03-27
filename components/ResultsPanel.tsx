"use client";

import { useState, useEffect } from "react";

const TITLE_MAX = 60;
const DESC_MAX = 160;

type Props = {
  title: string;
  description: string;
  onRegenerate: () => void;
  loading: boolean;
};

function CharCount({ value, max }: { value: string; max: number }) {
  const len = value.length;
  const over = len > max;
  const close = !over && len >= max - 10;

  const color = over ? "#ff6b6b" : close ? "#f5a623" : "#666";
  const pct = Math.min(len / max, 1);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {/* Mini progress bar */}
      <div
        style={{
          width: 48,
          height: 3,
          background: "var(--border)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct * 100}%`,
            height: "100%",
            background: color,
            borderRadius: 2,
            transition: "width 0.15s, background 0.2s",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          color,
          transition: "color 0.2s",
          minWidth: 48,
        }}
      >
        {len} / {max}
      </span>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        background: "transparent",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        padding: "4px 10px",
        fontFamily: "'DM Mono', monospace",
        fontSize: 11,
        color: copied ? "var(--accent)" : "var(--muted)",
        cursor: "pointer",
        transition: "all 0.2s",
        display: "flex",
        alignItems: "center",
        gap: 5,
      }}
    >
      {copied ? (
        <>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

function SkeletonField({ height }: { height: number }) {
  return (
    <div
      style={{
        height,
        background: "linear-gradient(90deg, var(--skeleton-a) 25%, var(--skeleton-b) 50%, var(--skeleton-a) 75%)",
        backgroundSize: "200% 100%",
        borderRadius: 8,
        animation: "shimmer 1.4s infinite",
      }}
    />
  );
}

export default function ResultsPanel({ title, description, onRegenerate, loading }: Props) {
  const [editTitle, setEditTitle] = useState(title);
  const [editDesc, setEditDesc] = useState(description);

  // Sync when new results come in
  useEffect(() => {
    setEditTitle(title);
    setEditDesc(description);
  }, [title, description]);

  const fieldStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "12px 14px",
    color: "var(--text)",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    lineHeight: 1.6,
    width: "100%",
    outline: "none",
    resize: "none" as const,
    transition: "border-color 0.2s",
  };

  return (
    <div
      style={{
        marginTop: 32,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "24px",
        animation: "fadeSlideUp 0.35s ease forwards",
      }}
    >
      {/* Panel header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent)",
            }}
          />
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "var(--muted)",
              textTransform: "uppercase",
            }}
          >
            Generated Output
          </span>
        </div>

        <button
          onClick={onRegenerate}
          disabled={loading}
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "6px 14px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 500,
            color: loading ? "var(--muted)" : "var(--text)",
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "border-color 0.2s, color 0.2s",
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              animation: loading ? "spin 0.7s linear infinite" : "none",
            }}
          >
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          Regenerate
        </button>
      </div>

      {/* Meta Title field */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <label
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Meta Title
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {!loading && <CharCount value={editTitle} max={TITLE_MAX} />}
            {!loading && <CopyButton text={editTitle} />}
          </div>
        </div>

        {loading ? (
          <SkeletonField height={44} />
        ) : (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={{
              ...fieldStyle,
              borderColor: editTitle.length > TITLE_MAX ? "#ff6b6b33" : "var(--border)",
            }}
            className="meta-input"
          />
        )}
      </div>

      {/* Meta Description field */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <label
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Meta Description
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {!loading && <CharCount value={editDesc} max={DESC_MAX} />}
            {!loading && <CopyButton text={editDesc} />}
          </div>
        </div>

        {loading ? (
          <SkeletonField height={88} />
        ) : (
          <textarea
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            rows={3}
            style={{
              ...fieldStyle,
              borderColor: editDesc.length > DESC_MAX ? "#ff6b6b33" : "var(--border)",
            }}
            className="meta-input"
          />
        )}
      </div>

      {/* HTML snippet copy */}
      {!loading && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "var(--muted)",
            }}
          >
            Copy as HTML
          </span>
          <CopyButton
            text={`<title>${editTitle}</title>\n<meta name="description" content="${editDesc}" />`}
          />
        </div>
      )}

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .meta-input:focus {
          border-color: var(--accent) !important;
        }
        .meta-input::placeholder {
          color: var(--muted);
        }
      `}</style>
    </div>
  );
}
