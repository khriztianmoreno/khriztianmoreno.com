import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { Theme } from "@/types/terminal";

interface AvatarProps {
  T: Theme;
  /** Image to render — pass a static import or a public-folder path. */
  src: string | StaticImageData;
  /** Accessible alt text. */
  alt: string;
  /** Final rendered size (in pixels). */
  size?: number;
  /** Where the avatar should link to when clicked. */
  href?: string;
}

// Circular profile avatar used in the terminal's top bar.
export function Avatar({
  T,
  src,
  alt,
  size = 40,
  href = "https://khriztianmoreno.dev/",
}: AvatarProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={alt}
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#2e1065",
        overflow: "hidden",
        flexShrink: 0,
        boxShadow: `0 0 0 1px ${T.border}, 0 0 12px ${T.green}55`,
        display: "block",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes={`${size}px`}
        style={{
          objectFit: "contain",
          objectPosition: "center",
        }}
      />
    </a>
  );
}
