import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "khriztianmoreno · AI Fullstack Engineer",
    short_name: "khriztianmoreno",
    description:
      "Interactive terminal-style portfolio of Cristian Moreno — Google Developer Expert, AWS Community Builder and Medellin.js co-organizer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0f16",
    theme_color: "#0c0f16",
    lang: "en",
    dir: "ltr",
    categories: ["developer", "portfolio", "technology"],
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
