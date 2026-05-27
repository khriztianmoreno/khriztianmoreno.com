import type { Theme } from "@/types/terminal";

interface ChipProps {
  T: Theme;
  icon: string;
  text: string;
  color: string;
}

// Pill-shaped status indicator used in the top/status bars.
export function Chip({ T, icon, text, color }: ChipProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: T.chip,
        border: `1px solid ${T.chipBorder}`,
        borderRadius: 6,
        padding: "2px 8px",
        fontSize: 11.5,
        color,
      }}
    >
      <span style={{ opacity: 0.85 }}>{icon}</span>
      {text}
    </span>
  );
}
