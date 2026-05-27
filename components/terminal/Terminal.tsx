"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { KeyboardEvent } from "react";

import faceImage from "@/public/face.png";

import type {
  CommandOutput,
  HistoryItem,
  ThemeName,
} from "@/types/terminal";
import { THEMES } from "@/lib/themes";
import { CMD_NAMES, COMMANDS } from "@/data/commands";
import { ALIASES } from "@/data/aliases";
import { BLOG_POSTS } from "@/data/blog-posts";
import { FS } from "@/data/filesystem";
import { SUGGESTED } from "@/data/suggested";

import { Avatar } from "./Avatar";
import { Banner } from "./Banner";
import { Chip } from "./Chip";
import { CommandPalette } from "./CommandPalette";
import { IconBtn } from "./IconBtn";
import { OutputBlock } from "./OutputBlock";
import { Prompt } from "./Prompt";

// Auto-complete domain — registered commands + filesystem verbs.
const COMPLETION_POOL = [...CMD_NAMES, "ls", "cd", "cat"];

// ═══════════════════════════════════════════════════════════════
// khriztianmoreno.dev — Warp-style interactive terminal portfolio
// Fuses .dev (awards/community) + .com (CV).
// Unix-like: ls / cd / cat / top / history / uname / alias / curl
// ═══════════════════════════════════════════════════════════════
export function Terminal() {
  const [themeName, setThemeName] = useState<ThemeName>("dark");
  const T = THEMES[themeName];
  const toggleTheme = () =>
    setThemeName((t) => (t === "dark" ? "light" : "dark"));

  const [history, setHistory] = useState<HistoryItem[]>([
    { id: 0, kind: "banner" },
  ]);
  const [input, setInput] = useState("");
  const [cmdLog, setCmdLog] = useState<string[]>([]);
  const [logIdx, setLogIdx] = useState(-1);
  // "" = root, or "blog"/etc inside the virtual filesystem.
  const [cwd, setCwd] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);

  const idRef = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // First matching completion candidate for the current input.
  const ghost =
    input &&
    COMPLETION_POOL.find(
      (c) => c.startsWith(input.toLowerCase()) && c !== input.toLowerCase(),
    );

  // Auto-scroll to the bottom whenever the session grows.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Global ⌘K / Ctrl+K to open the command palette, Esc to close.
  useEffect(() => {
    const onGlobalKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  // Runs the command pointed to by a virtual file (e.g. README.md -> whoami).
  const runVirtual = (
    key: string,
    push: (out: CommandOutput) => void,
  ) => {
    if (key === "__blog") {
      push({ type: "filelist", files: BLOG_POSTS, hint: "cat <file> to read" });
      return;
    }
    const found = COMMANDS[key];
    if (found) {
      const out = found.run();
      if (out.type !== "clear" && out.type !== "theme") push(out);
    }
  };

  // The brain: parse + execute a line of input.
  const exec = useCallback(
    (raw: string) => {
      const line = raw.trim();
      if (!line) return;
      setCmdLog((l) => [...l, line]);
      setLogIdx(-1);

      const [cmd, ...args] = line.split(/\s+/);
      const arg = args.join(" ");
      const lc = cmd.toLowerCase();
      const push = (out: CommandOutput) =>
        setHistory((h) => [
          ...h,
          { id: idRef.current++, kind: "cmd", cmd: line, out },
        ]);

      // Resolve user-defined aliases (bio -> whoami, etc.).
      const aliasHit = ALIASES.find((a) => a.from === lc);
      const real = aliasHit ? aliasHit.to : lc;

      // ── filesystem: ls ──
      if (real === "ls") {
        if (cwd === "blog" || arg.replace(/\/$/, "") === "blog") {
          push({
            type: "filelist",
            files: BLOG_POSTS,
            hint: "cat <file> to read · cd .. to go back",
          });
          return;
        }
        push({ type: "ls" });
        return;
      }

      // ── filesystem: cd ──
      if (real === "cd") {
        const dest = arg.replace(/\/$/, "");
        if (!dest || dest === "~" || dest === "/") {
          setCwd("");
          push({ type: "muted", text: "→ ~/portfolio" });
          return;
        }
        if (dest === "..") {
          setCwd("");
          push({ type: "muted", text: "→ ~/portfolio" });
          return;
        }
        if (FS[`${dest}/`] && FS[`${dest}/`].kind === "dir") {
          setCwd(dest);
          push({ type: "muted", text: `→ ~/portfolio/${dest}` });
          return;
        }
        push({
          type: "error",
          cmd: `cd: ${dest}`,
          suggest: null,
          msg: "no such directory",
        });
        return;
      }

      // ── filesystem: cat ──
      if (real === "cat") {
        const f = arg.replace(/^\.\//, "");
        if (FS[f] && FS[f].kind === "file") {
          runVirtual(FS[f].run, push);
          return;
        }
        if (cwd === "blog" && BLOG_POSTS.includes(f)) {
          push({
            type: "muted",
            text: `// ${f} — full article lives on blog.khriztianmoreno.dev (run \`blog\`)`,
          });
          return;
        }
        push({
          type: "error",
          cmd: `cat: ${f || "?"}`,
          suggest: null,
          msg: "no such file",
        });
        return;
      }

      // ── unix info commands ──
      if (real === "uname") {
        push({ type: "uname", full: arg.includes("-a") });
        return;
      }
      if (real === "history") {
        push({ type: "history", session: cmdLog });
        return;
      }
      if (real === "pwd") {
        push({
          type: "muted",
          text: `/home/khriztianmoreno/portfolio${cwd ? `/${cwd}` : ""}`,
        });
        return;
      }
      if (real === "echo") {
        push({ type: "muted", text: arg || "" });
        return;
      }
      if (real === "curl") {
        push({ type: "curl", url: arg || "https://medellinjs.org" });
        return;
      }
      if (real === "date") {
        push({ type: "muted", text: new Date().toString() });
        return;
      }

      // ── easter eggs ──
      if (real === "sudo") {
        push({
          type: "joke",
          text: "Permission denied. Nice try — but you don't have root access to my life. 🔒",
        });
        return;
      }
      if ((real === "rm" && arg.includes("-rf")) || line.toLowerCase().includes("rm -rf /")) {
        push({
          type: "joke",
          text: "Error: core memory protected. Medellin.js and the Ducati files cannot be deleted. 🛡️",
        });
        return;
      }
      if (real === "rm") {
        push({ type: "joke", text: "rm: I don't delete things here. I only ship them. 🚀" });
        return;
      }
      if (real === "mkdir") {
        push({
          type: "joke",
          text: "mkdir: directory 'side_project' created… and immediately abandoned. We've all been there. 😅",
        });
        return;
      }
      if (real === "exit" || real === "logout") {
        push({ type: "joke", text: "There is no exit. Only `git push`. Stay a while. 👋" });
        return;
      }
      if (real === "vim" || real === "nvim" || real === "emacs") {
        push({
          type: "joke",
          text: `${real}: opened. Now good luck closing it. (try \`:q\`… kidding) ⌨️`,
        });
        return;
      }
      if (real === "whoareyou") {
        push(COMMANDS.whoami.run());
        return;
      }
      if (real === "ping") {
        push({ type: "muted", text: "PONG — 8ms from Medellín 🇨🇴. Always online." });
        return;
      }
      if (real === "man") {
        push({
          type: "muted",
          text: `No manual entry for "${arg}". Run \`help\` — it's friendlier anyway.`,
        });
        return;
      }

      // ── registered commands ──
      const found = COMMANDS[real];
      if (found) {
        const out = found.run();
        if (out.type === "clear") {
          setHistory([]);
          return;
        }
        if (out.type === "theme") toggleTheme();
        push(out);
        return;
      }

      // ── fallback ──
      const suggest = CMD_NAMES.find((c) => c.startsWith(lc[0])) ?? null;
      push({ type: "error", cmd: line, suggest, msg: "command not found" });
    },
    [cwd, cmdLog],
  );

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      exec(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (ghost) setInput(ghost);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdLog.length) return;
      const ni = logIdx < 0 ? cmdLog.length - 1 : Math.max(0, logIdx - 1);
      setLogIdx(ni);
      setInput(cmdLog[ni]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (logIdx < 0) return;
      const ni = logIdx + 1;
      if (ni >= cmdLog.length) {
        setLogIdx(-1);
        setInput("");
      } else {
        setLogIdx(ni);
        setInput(cmdLog[ni]);
      }
    }
  };

  const pathLabel = cwd ? `~/portfolio/${cwd}` : "~/portfolio";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        fontFamily:
          "var(--font-jetbrains-mono), ui-monospace, 'SF Mono', Menlo, monospace",
        color: T.text,
        transition: "background .3s, color .3s",
      }}
    >
      {/* Selection color is theme-dependent so it lives here, scoped via a style tag. */}
      <style>{`::selection { background: ${T.accent}44; }`}</style>

      {/* ── TOP BAR ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "9px 14px",
          background: T.chrome,
          borderBottom: `1px solid ${T.border}`,
          position: "sticky",
          top: 0,
          zIndex: 30,
          backdropFilter: "blur(8px)",
        }}
      >
        {/* macOS-style traffic lights — hidden on mobile via globals.css (.terminal-traffic-lights). */}
        <div className="terminal-traffic-lights" style={{ display: "flex", gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <IconBtn T={T} title="Toggle theme" onClick={toggleTheme}>
          {themeName === "dark" ? "☾" : "☀"}
        </IconBtn>
        <IconBtn T={T} title="Home" onClick={() => exec("whoami")}>
          ⌂
        </IconBtn>
        <button
          onClick={() => setPaletteOpen(true)}
          style={{
            flex: 1,
            maxWidth: 460,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            color: T.dim,
            fontSize: 13,
            fontFamily: "inherit",
          }}
        >
          <span>⌕</span>
          <span>Search commands, sections…</span>
          <span
            style={{
              marginLeft: "auto",
              border: `1px solid ${T.chipBorder}`,
              borderRadius: 4,
              padding: "1px 6px",
              fontSize: 11,
            }}
          >
            ⌘K
          </span>
        </button>
        <Avatar T={T} src={faceImage} alt="khriztianmoreno avatar" size={40} />
      </div>

      {/* ── BODY ── */}
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "24px 16px 64px" }}>
        <div
          style={{
            background: T.panel,
            border: `1px solid ${T.border}`,
            borderRadius: 10,
            padding: "20px 18px 24px",
            fontSize: 14,
            lineHeight: 1.6,
            minHeight: "62vh",
            transition: "background .3s, border-color .3s",
          }}
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((h) => (
            <div key={h.id} style={{ marginBottom: 16, animation: "fadeUp .25s ease both" }}>
              {h.kind === "banner" ? (
                <Banner T={T} />
              ) : (
                <>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Prompt T={T} path={pathLabel} />
                    <span style={{ color: T.bright }}>{h.cmd}</span>
                  </div>
                  <div style={{ marginTop: 6, paddingLeft: 2 }}>
                    <OutputBlock out={h.out} T={T} onPick={(c) => exec(c)} />
                  </div>
                </>
              )}
            </div>
          ))}

          {/* two-line prompt */}
          <div style={{ marginTop: 4 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
              <Chip T={T} icon="⬢" text="node v22.22.3" color={T.green} />
              <Chip T={T} icon="▸" text={pathLabel} color={T.accent} />
              <Chip T={T} icon="⎇" text="main" color={T.green} />
              <Chip T={T} icon="±" text={`${cmdLog.length}`} color={T.dim} />
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
              <span style={{ color: T.accent, fontSize: 16 }}>❯</span>
              <div style={{ position: "relative", flex: 1 }}>
                <span style={{ color: T.bright, whiteSpace: "pre" }}>{input}</span>
                {ghost && <span style={{ color: T.dim }}>{ghost.slice(input.length)}</span>}
                <span
                  style={{
                    display: "inline-block",
                    width: 8,
                    height: 16,
                    background: T.accent,
                    marginLeft: 1,
                    verticalAlign: "text-bottom",
                    animation: "blink 1s steps(1) infinite",
                    boxShadow: `0 0 8px ${T.accent}`,
                  }}
                />
                <input
                  ref={inputRef}
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey}
                  spellCheck={false}
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: 0,
                    width: "100%",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                  }}
                />
              </div>
            </div>
          </div>

          {ghost && (
            <div style={{ color: T.dim, fontSize: 11, marginTop: 6, paddingLeft: 2 }}>
              press <span style={{ color: T.green }}>Tab</span> to complete →{" "}
              <span style={{ color: T.accent }}>{ghost}</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* suggested chips */}
        <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span style={{ color: T.dim, fontSize: 12, alignSelf: "center" }}>suggested:</span>
          {SUGGESTED.map((c) => (
            <button
              key={c}
              onClick={() => exec(c)}
              style={{
                background: T.chip,
                border: `1px solid ${T.chipBorder}`,
                color: T.accent,
                padding: "5px 12px",
                borderRadius: 7,
                fontSize: 12.5,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all .15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = T.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = T.chipBorder;
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div style={{ height: 56 }} />
      </div>

      {/* ── STATUS BAR ── */}
      <div
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          background: T.chrome,
          borderTop: `1px solid ${T.border}`,
          padding: "7px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
          fontSize: 11.5,
          backdropFilter: "blur(8px)",
          zIndex: 20,
        }}
      >
        <Chip T={T} icon="⬢" text="v22.22.3" color={T.green} />
        <Chip T={T} icon="▸" text={pathLabel} color={T.accent} />
        <Chip T={T} icon="⎇" text="main" color={T.green} />
        <span style={{ flex: 1 }} />
        <span style={{ color: T.dim }}>15y exp</span>
        <span style={{ color: T.track }}>·</span>
        <span style={{ color: T.amber }}>4 awards</span>
        <span style={{ color: T.track }}>·</span>
        <span style={{ color: T.dim }}>
          {cmdLog.length} cmd{cmdLog.length === 1 ? "" : "s"} run
        </span>
      </div>

      {paletteOpen && (
        <CommandPalette
          T={T}
          onClose={() => setPaletteOpen(false)}
          onRun={(c) => {
            setPaletteOpen(false);
            exec(c);
          }}
        />
      )}
    </div>
  );
}
