import type { Theme } from "@/types/terminal";

interface PromptProps {
  T: Theme;
  path: string;
}

// Colored "user:path ❯" prompt prefix shown before each command in history.
export function Prompt({ T, path }: PromptProps) {
  return (
    <span style={{ whiteSpace: "nowrap" }}>
      <span style={{ color: T.green }}>khriztianmoreno</span>
      <span style={{ color: T.dim }}>:</span>
      <span style={{ color: T.pink }}>{path || "~/portfolio"}</span>
      <span style={{ color: T.accent }}> ❯</span>
    </span>
  );
}
