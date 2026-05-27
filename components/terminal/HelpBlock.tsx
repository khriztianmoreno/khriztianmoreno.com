"use client";

import type { Theme } from "@/types/terminal";
import { CMD_NAMES, COMMANDS } from "@/data/commands";

interface HelpBlockProps {
  T: Theme;
  onPick: (cmd: string) => void;
}

// Renders the full command catalog produced by the `help` command.
export function HelpBlock({ T, onPick }: HelpBlockProps) {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      {CMD_NAMES.map((name) => (
        <div
          key={name}
          onClick={() => onPick(name)}
          style={{
            display: "flex",
            gap: 14,
            cursor: "pointer",
            padding: "3px 6px",
            borderRadius: 5,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = T.hover)}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <span style={{ color: T.green, minWidth: 104 }}>{name}</span>
          <span style={{ color: T.dim }}>{COMMANDS[name].desc}</span>
        </div>
      ))}
      <div style={{ color: T.dim, fontSize: 12, marginTop: 4 }}>
        // also try unix commands: ls · cd · cat · pwd · uname -a · history · top · curl · sudo
      </div>
    </div>
  );
}
