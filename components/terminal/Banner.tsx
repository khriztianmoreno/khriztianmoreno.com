import type { Theme } from "@/types/terminal";

interface BannerProps {
  T: Theme;
}

// ASCII welcome banner rendered when the terminal first boots and on `banner`.
export function Banner({ T }: BannerProps) {
  return (
    <div style={{ marginBottom: 18 }}>
      <pre
        className="terminal-banner-ascii"
        style={{
          color: T.accent,
          // Scales between 4px (~mobile) and 12.5px (desktop). 1.4vw keeps the
          // 80-char ASCII art inside the panel even on 320px viewports.
          fontSize: "clamp(4px, 1.4vw, 12.5px)",
          lineHeight: 1.15,
          margin: 0,
          fontWeight: 700,
          textShadow: `0 0 18px ${T.accent}55`,
          whiteSpace: "pre",
          overflowX: "auto",
          maxWidth: "100%",
        }}
      >
        {` _    _          _     _   _
| | _| |__  _ __(_)___| |_(_) __ _ _ __  _ __ ___   ___  _ __ ___ _ __  ___
| |/ / '_ \\| '__| |_  / __| |/ _\` | '_ \\| '_ \` _ \\ / _ \\| '__/ _ \\ '_ \\/ _ \\
|   <| | | | |  | |/ /| |_| | (_| | | | | | | | | | (_) | | |  __/ | | (_) |
|_|\\_\\_| |_|_|  |_/___|\\__|_|\\__,_|_| |_|_| |_| |_|\\___/|_|  \\___|_| |_\\___/`}
      </pre>
      <div style={{ marginTop: 12, color: T.text, fontSize: 13 }}>
        AI Fullstack Engineer — booted as a Warp session.
      </div>
      <div style={{ marginTop: 4, color: T.dim, fontSize: 12 }}>
        Type <span style={{ color: T.green }}>ls</span> to look around,{" "}
        <span style={{ color: T.green }}>help</span> for all commands, or hit{" "}
        <span style={{ color: T.accent }}>⌘K</span> ↓
      </div>
    </div>
  );
}
