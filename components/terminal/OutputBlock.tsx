"use client";

import type { CommandOutput, LineColor, Theme } from "@/types/terminal";
import { FS } from "@/data/filesystem";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE } from "@/data/experience";
import { SKILLS } from "@/data/skills";
import { AWARDS } from "@/data/awards";
import { EDUCATION } from "@/data/education";
import { COMMUNITIES } from "@/data/communities";
import { SOCIALS } from "@/data/socials";
import { ALIASES } from "@/data/aliases";
import { FAKE_HISTORY } from "@/data/history";
import { CONTACT_EMAIL } from "@/lib/constants";

import { Banner } from "./Banner";
import { HelpBlock } from "./HelpBlock";
import { SkillBar } from "./SkillBar";

interface OutputBlockProps {
  out: CommandOutput;
  T: Theme;
  onPick: (cmd: string) => void;
}

// Renders the full output of a single executed command.
// One discriminated switch keeps the renderer fully type-safe.
export function OutputBlock({ out, T, onPick }: OutputBlockProps) {
  // Color tokens accepted by `lines`-style outputs.
  const C: Record<LineColor, string> = {
    accent: T.accent,
    text: T.text,
    dim: T.dim,
    green: T.green,
    amber: T.amber,
    pink: T.pink,
  };

  if (out.type === "help") return <HelpBlock T={T} onPick={onPick} />;

  if (out.type === "lines") {
    return (
      <div>
        {out.lines.map((l, i) => {
          const col = l.c ? C[l.c] : T.text;
          return (
            <div key={i} style={{ color: col, fontWeight: l.bold ? 700 : 400 }}>
              {l.link ? (
                <a href={l.link} target="_blank" rel="noreferrer" style={{ color: col }}>
                  {l.t || "\u00a0"}
                </a>
              ) : (
                l.t || "\u00a0"
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (out.type === "muted") return <div style={{ color: T.dim }}>{out.text}</div>;
  if (out.type === "joke") return <div style={{ color: T.amber }}>{out.text}</div>;
  if (out.type === "theme") {
    return (
      <div style={{ color: T.green }}>✓ theme switched — run `theme` again to toggle back.</div>
    );
  }

  if (out.type === "ls") {
    const dirs = Object.keys(FS).filter((k) => FS[k].kind === "dir");
    const files = Object.keys(FS).filter((k) => FS[k].kind === "file");
    return (
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 22px" }}>
          {dirs.map((d) => (
            <span
              key={d}
              onClick={() => onPick(`cd ${d.replace("/", "")}`)}
              style={{ color: T.accent, cursor: "pointer", fontWeight: 600 }}
            >
              {d}
            </span>
          ))}
          {files.map((f) => (
            <span
              key={f}
              onClick={() => onPick(`cat ${f}`)}
              style={{ color: T.text, cursor: "pointer" }}
            >
              {f}
            </span>
          ))}
        </div>
        <div style={{ color: T.dim, fontSize: 12, marginTop: 6 }}>
          {"// click a name, or run `cd <dir>` / `cat <file>`"}
        </div>
      </div>
    );
  }

  if (out.type === "filelist") {
    return (
      <div>
        <div style={{ display: "grid", gap: 2 }}>
          {out.files.map((f) => (
            <div
              key={f}
              onClick={() => onPick(`cat ${f}`)}
              style={{ color: T.text, cursor: "pointer" }}
            >
              <span style={{ color: T.dim }}>-rw-r--r-- </span>
              {f}
            </div>
          ))}
        </div>
        {out.hint && (
          <div style={{ color: T.dim, fontSize: 12, marginTop: 6 }}>{`// ${out.hint}`}</div>
        )}
      </div>
    );
  }

  if (out.type === "top") {
    return (
      <div
        className="terminal-top-container"
        style={{
          fontSize: 13,
          overflowX: "auto",
          width: "100%",
          paddingBottom: 6,
          scrollbarWidth: "thin",
        }}
      >
        <style>{`
          .terminal-top-container::-webkit-scrollbar {
            height: 4px;
          }
          .terminal-top-container::-webkit-scrollbar-track {
            background: transparent;
          }
          .terminal-top-container::-webkit-scrollbar-thumb {
            background: ${T.border};
            border-radius: 2px;
          }
        `}</style>
        <div style={{ minWidth: 460 }}>
          <div style={{ color: T.dim, marginBottom: 4 }}>
            tasks: {PROJECTS.length} · load avg: caffeinated ☕ · uptime: 13 years
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              color: T.dim,
              borderBottom: `1px solid ${T.border}`,
              paddingBottom: 3,
            }}
          >
            <span style={{ minWidth: 32 }}>PID</span>
            <span style={{ minWidth: 125 }}>COMMAND</span>
            <span style={{ minWidth: 36 }}>%CPU</span>
            <span style={{ minWidth: 32 }}>MEM</span>
            <span>STATE</span>
          </div>
          {PROJECTS.map((p) => (
            <div key={p.pid} style={{ display: "flex", gap: 10, marginTop: 3 }}>
              <span style={{ minWidth: 32, color: T.dim }}>{p.pid}</span>
              <span style={{ minWidth: 125, color: T.bright }}>{p.name}</span>
              <span style={{ minWidth: 36, color: p.cpu > 30 ? T.green : T.dim }}>
                {p.cpu.toFixed(1)}
              </span>
              <span style={{ minWidth: 32, color: T.dim }}>{p.mem}</span>
              <span
                style={{
                  color:
                    p.state === "RUNNING" ? T.green : p.state === "SLEEPING" ? T.accent : T.amber,
                  whiteSpace: "nowrap",
                }}
              >
                {p.state}
                <span style={{ color: T.dim }}> ({p.note})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (out.type === "uname") {
    if (!out.full) return <div style={{ color: T.bright }}>KhriztianOS</div>;
    return (
      <div>
        <div style={{ color: T.bright }}>
          KhriztianOS 2026.05 x86_64 TechLead-NodeJS-React — Medellín, Colombia 🇨🇴
        </div>
        <div style={{ color: T.dim, fontSize: 12, marginTop: 2 }}>
          kernel: Curiosity 13.0 · shell: /bin/teach · pkg-mgr: community
        </div>
      </div>
    );
  }

  if (out.type === "alias") {
    return (
      <div style={{ display: "grid", gap: 2 }}>
        {ALIASES.map((a) => (
          <div key={a.from}>
            <span style={{ color: T.dim }}>alias </span>
            <span style={{ color: T.green }}>{a.from}</span>
            <span style={{ color: T.dim }}>=</span>
            <span style={{ color: T.accent }}>{`'${a.to}'`}</span>
          </div>
        ))}
        <div style={{ color: T.dim, fontSize: 12, marginTop: 4 }}>
          // the suggested-command chips below are aliases too.
        </div>
      </div>
    );
  }

  if (out.type === "history") {
    return (
      <div style={{ display: "grid", gap: 1 }}>
        {FAKE_HISTORY.map((h, i) => (
          <div key={i}>
            <span style={{ color: T.dim, marginRight: 12 }}>{String(i + 1).padStart(3, " ")}</span>
            <span style={{ color: T.text }}>{h}</span>
          </div>
        ))}
        {out.session.length > 0 && (
          <>
            <div style={{ color: T.dim, fontSize: 12, margin: "6px 0 1px" }}>
              ── this session ──
            </div>
            {out.session.map((h, i) => (
              <div key={`s${i}`}>
                <span style={{ color: T.dim, marginRight: 12 }}>
                  {String(FAKE_HISTORY.length + i + 1).padStart(3, " ")}
                </span>
                <span style={{ color: T.green }}>{h}</span>
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  if (out.type === "curl") {
    let host = out.url;
    try {
      host = new URL(out.url.startsWith("http") ? out.url : `https://${out.url}`).hostname;
    } catch {
      // Falls back to the raw url if parsing fails.
    }
    return (
      <div style={{ fontSize: 13 }}>
        <div style={{ color: T.dim }}>* Trying {host}…</div>
        <div style={{ color: T.dim }}>* Connected — TLS handshake OK</div>
        <div style={{ color: T.green, marginTop: 4 }}>{"{"}</div>
        <div style={{ color: T.text, paddingLeft: 16 }}>
          {'"status": '}
          <span style={{ color: T.amber }}>200</span>
          {","}
        </div>
        <div style={{ color: T.text, paddingLeft: 16 }}>
          {'"community": '}
          <span style={{ color: T.accent }}>{'"Medellin.js"'}</span>
          {","}
        </div>
        <div style={{ color: T.text, paddingLeft: 16 }}>
          {'"developers": '}
          <span style={{ color: T.amber }}>8000</span>
          {","}
        </div>
        <div style={{ color: T.text, paddingLeft: 16 }}>
          {'"message": '}
          <span style={{ color: T.accent }}>{'"Connected to 8,000+ developers. Success!"'}</span>
        </div>
        <div style={{ color: T.green }}>{"}"}</div>
      </div>
    );
  }

  if (out.type === "stack") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {out.items.map((it) => (
          <span
            key={it}
            style={{
              border: `1px solid ${T.accent}44`,
              color: T.accent,
              padding: "4px 10px",
              borderRadius: 6,
              fontSize: 13,
              background: `${T.accent}11`,
            }}
          >
            {it}
          </span>
        ))}
      </div>
    );
  }

  if (out.type === "experience") {
    return (
      <div style={{ display: "grid", gap: 2 }}>
        <div style={{ color: T.dim, fontSize: 12, marginBottom: 6 }}>
          $ git log --author=&quot;khriztianmoreno&quot; --oneline
        </div>
        {EXPERIENCE.map((e, i) => (
          <div key={e.co} style={{ display: "flex", gap: 12 }}>
            <span style={{ color: T.amber }}>
              {(9 - i).toString(16).padStart(2, "0")}c{i}f
            </span>
            <div>
              <span style={{ color: T.bright, fontWeight: 600 }}>{e.role}</span>
              <span style={{ color: T.accent }}> @ {e.co}</span>
              <span style={{ color: T.dim }}> ({e.when})</span>
              <div style={{ color: T.dim, fontSize: 12.5, marginBottom: 6 }}>{e.note}</div>
            </div>
          </div>
        ))}
        <div style={{ color: T.dim, fontSize: 12, marginTop: 2 }}>
          {`// ${EXPERIENCE.length} roles · 2011 → present — run \`resume\` for the full PDF`}
        </div>
      </div>
    );
  }

  if (out.type === "skills") {
    return (
      <div style={{ display: "grid", gap: 4 }}>
        {SKILLS.map((s) => (
          <SkillBar key={s.name} T={T} name={s.name} pct={s.pct} />
        ))}
      </div>
    );
  }

  if (out.type === "awards") {
    return (
      <div style={{ display: "grid", gap: 8 }}>
        {AWARDS.map((a) => (
          <div
            key={a.tag}
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
              borderLeft: `2px solid ${T.amber}`,
              paddingLeft: 12,
            }}
          >
            <span>
              <span style={{ color: T.amber, fontWeight: 700 }}>{a.tag}</span>
              <span style={{ color: T.text }}> — {a.org}</span>
            </span>
            <span style={{ color: T.dim }}>{a.since}</span>
          </div>
        ))}
        <div style={{ color: T.dim, fontSize: 12, marginTop: 2 }}>
          // recognized year after year as a top community builder worldwide.
        </div>
      </div>
    );
  }

  if (out.type === "education") {
    return (
      <div style={{ display: "grid", gap: 8 }}>
        {EDUCATION.map((e) => (
          <div key={e.school} style={{ borderLeft: `2px solid ${T.accent}`, paddingLeft: 12 }}>
            <div style={{ color: T.bright, fontWeight: 600 }}>{e.deg}</div>
            <div style={{ color: T.text, fontSize: 13 }}>{e.school}</div>
            <div style={{ color: T.dim, fontSize: 12 }}>{e.when}</div>
          </div>
        ))}
      </div>
    );
  }

  if (out.type === "communities") {
    return (
      <div style={{ display: "grid", gap: 3 }}>
        {COMMUNITIES.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            style={{ display: "flex", gap: 12, color: T.accent }}
          >
            <span style={{ color: T.green, minWidth: 168 }}>{c.name}</span>
            <span style={{ color: T.dim }}>{c.note}</span>
          </a>
        ))}
      </div>
    );
  }

  if (out.type === "socials") {
    return (
      <div style={{ display: "grid", gap: 3 }}>
        {SOCIALS.map((s) => (
          <a
            key={s.key}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            style={{ color: T.accent, display: "flex", gap: 12 }}
          >
            <span style={{ color: T.pink, minWidth: 92 }}>{s.key}</span>
            <span style={{ color: T.dim }}>{s.url.replace("https://", "")}</span>
          </a>
        ))}
      </div>
    );
  }

  if (out.type === "hire") {
    return (
      <div style={{ display: "grid", gap: 5 }}>
        <div style={{ color: T.green }}>$ cat ./hire.txt</div>
        <div>
          <span style={{ color: T.dim }}>status </span>
          <span style={{ color: T.amber }}>open to freelance & advisory</span>
        </div>
        <div>
          <span style={{ color: T.dim }}>email </span>
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: T.accent }}>
            {CONTACT_EMAIL}
          </a>
        </div>
        <div>
          <span style={{ color: T.dim }}>also </span>
          <a
            href="https://www.linkedin.com/in/khriztianmoreno/"
            target="_blank"
            rel="noreferrer"
            style={{ color: T.accent }}
          >
            linkedin.com/in/khriztianmoreno
          </a>
        </div>
        <div style={{ color: T.dim, fontSize: 12, marginTop: 4 }}>
          // based in Medellín 🇨🇴 — remote-friendly across timezones
        </div>
      </div>
    );
  }

  if (out.type === "banner") return <Banner T={T} />;

  if (out.type === "error") {
    return (
      <div style={{ color: T.red }}>
        {out.msg || "command not found"}: {out.cmd}
        {out.suggest && (
          <span style={{ color: T.dim }}>
            {"  "}— did you mean <span style={{ color: T.green }}>{out.suggest}</span>?
          </span>
        )}
      </div>
    );
  }

  // `clear` is handled by the parent terminal — no output to render here.
  return null;
}
