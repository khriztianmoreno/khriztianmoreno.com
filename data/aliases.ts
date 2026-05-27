import type { Alias } from "@/types/terminal";

export const ALIASES: Alias[] = [
  { from: "bio",    to: "whoami" },
  { from: "resume", to: "cv" },
  { from: "stack",  to: "skills" },
  { from: "ll",     to: "ls" },
];
