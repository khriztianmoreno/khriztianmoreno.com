"use client";

import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Theme } from "@/types/terminal";
import { CMD_NAMES, COMMANDS } from "@/data/commands";

interface CommandPaletteProps {
  T: Theme;
  onClose: () => void;
  onRun: (cmd: string) => void;
}

// Spotlight-like overlay (⌘K) that fuzzy-filters the command catalog.
export function CommandPalette({ T, onClose, onRun }: CommandPaletteProps) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const query = q.toLowerCase();
  const results = CMD_NAMES.filter(
    (c) => c.includes(query) || COMMANDS[c].desc.toLowerCase().includes(query),
  );

  useEffect(() => {
    setSel(0);
  }, [q]);

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === "Enter") {
      if (results[sel]) onRun(results[sel]);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        background: "rgba(3,5,9,.55)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: "12vh",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(560px, 92vw)",
          background: T.panel,
          border: `1px solid ${T.border}`,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(0,0,0,.5)",
          animation: "pop .14s ease both",
          fontFamily: "inherit",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 14px",
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          <span style={{ color: T.dim }}>⌕</span>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Run a command…"
            spellCheck={false}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: T.bright,
              fontSize: 14,
              fontFamily: "inherit",
            }}
          />
          <span
            style={{
              color: T.dim,
              fontSize: 11,
              border: `1px solid ${T.chipBorder}`,
              borderRadius: 4,
              padding: "1px 6px",
            }}
          >
            esc
          </span>
        </div>
        <div style={{ maxHeight: 320, overflowY: "auto", padding: 6 }}>
          {results.length === 0 && (
            <div style={{ color: T.red, padding: "12px 10px", fontSize: 13 }}>
              no command matches &quot;{q}&quot;
            </div>
          )}
          {results.map((c, i) => (
            <div
              key={c}
              onMouseEnter={() => setSel(i)}
              onClick={() => onRun(c)}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "baseline",
                padding: "8px 10px",
                borderRadius: 7,
                cursor: "pointer",
                background: i === sel ? T.hover : "transparent",
              }}
            >
              <span style={{ color: T.green, minWidth: 104, fontSize: 13 }}>{c}</span>
              <span style={{ color: T.dim, fontSize: 12.5 }}>{COMMANDS[c].desc}</span>
              {i === sel && (
                <span style={{ marginLeft: "auto", color: T.dim, fontSize: 11 }}>↵</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
