import type { Theme } from "@/types/terminal";

interface SkillBarProps {
  T: Theme;
  name: string;
  pct: number;
}

// Single skill row rendered as a 10-cell progress bar.
export function SkillBar({ T, name, pct }: SkillBarProps) {
  const filled = Math.round(pct / 10);
  const color = pct >= 90 ? T.green : pct >= 75 ? T.accent : T.amber;

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 13 }}>
      <span style={{ color: T.text, minWidth: 116 }}>{name}</span>
      <span style={{ color, letterSpacing: 1 }}>
        {"█".repeat(filled)}
        <span style={{ color: T.track }}>{"░".repeat(10 - filled)}</span>
      </span>
      <span style={{ color: T.dim }}>{pct}%</span>
    </div>
  );
}
