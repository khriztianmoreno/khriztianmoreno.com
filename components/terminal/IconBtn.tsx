"use client";

import type { ReactNode } from "react";
import type { Theme } from "@/types/terminal";

interface IconBtnProps {
  T: Theme;
  children: ReactNode;
  onClick?: () => void;
  title?: string;
}

// Small square icon button used in the top bar.
export function IconBtn({ T, children, onClick, title }: IconBtnProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 28,
        height: 28,
        borderRadius: 7,
        background: T.panel,
        border: `1px solid ${T.border}`,
        color: T.text,
        cursor: "pointer",
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "inherit",
        transition: "all .15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = T.accent;
        e.currentTarget.style.color = T.accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.color = T.text;
      }}
    >
      {children}
    </button>
  );
}
