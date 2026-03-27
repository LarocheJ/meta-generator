"use client";

import { useState, useRef } from "react";
import UrlForm from "@/components/UrlForm";
import ResultsPanel from "@/components/ResultsPanel";
import ThemeToggle from "@/components/ThemeToggle";
import { MetaResult } from "@/lib/claude";

export default function Home() {
  const [result, setResult] = useState<MetaResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastRequestRef = useRef<{ url: string; keywords: string[] } | null>(null);

  const generate = async (url: string, keywords: string[]) => {
    lastRequestRef.current = { url, keywords };
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, keywords }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          typeof data?.error === "string" ? data.error : "Generation failed"
        );
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      setResult(null);
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (lastRequestRef.current) {
      const { url, keywords } = lastRequestRef.current;
      generate(url, keywords);
    }
  };

  const hasOutput = result !== null || loading;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: hasOutput ? "flex-start" : "center",
        padding: hasOutput ? "72px 24px 80px" : "24px",
        position: "relative",
      }}
    >
      {/* Radial glow */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Theme toggle — top right */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 10 }}>
        <ThemeToggle />
      </div>

      <div style={{ width: "100%", maxWidth: 580, position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: hasOutput ? 28 : 48, textAlign: "center" }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.18em",
              color: "var(--accent)",
              textTransform: "uppercase",
              marginBottom: hasOutput ? 8 : 16,
              opacity: 0.9,
            }}
          >
            AI-Powered
          </p>
          <h1
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: hasOutput ? "clamp(22px, 3.5vw, 28px)" : "clamp(36px, 6vw, 52px)",
              fontWeight: 600,
              color: "var(--text)",
              margin: 0,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Meta Tag Generator
          </h1>
          {!hasOutput && (
            <p
              style={{
                marginTop: 14,
                color: "var(--muted)",
                fontSize: 15,
                lineHeight: 1.6,
                fontWeight: 300,
              }}
            >
              Paste any URL and get SEO-optimized meta titles
              <br />
              and descriptions in seconds.
            </p>
          )}
        </div>

        {/* Form */}
        <UrlForm
          loading={loading}
          onGenerate={generate}
        />

        {error && (
          <p
            style={{
              marginTop: 14,
              color: "#d96c6c",
              fontSize: 13,
              lineHeight: 1.6,
              textAlign: "center",
            }}
          >
            {error}
          </p>
        )}

        {!hasOutput && (
          <p
            style={{
              textAlign: "center",
              marginTop: 16,
              fontSize: 12,
              color: "var(--muted)",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            Works with any publicly accessible URL
          </p>
        )}

        {/* Results panel */}
        {hasOutput && (
          <ResultsPanel
            title={result?.title ?? ""}
            description={result?.description ?? ""}
            loading={loading}
            onRegenerate={handleRegenerate}
          />
        )}
      </div>

      <p
        style={{
          position: "fixed",
          bottom: 20,
          fontFamily: "'DM Mono', monospace",
          fontSize: 10,
          color: "var(--footer)",
          letterSpacing: "0.05em",
          zIndex: 0,
        }}
      >
        MetaGen © {new Date().getFullYear()}
      </p>
    </main>
  );
}
