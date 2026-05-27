import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://khriztianmoreno.dev/sitemap.xml",
    host: "https://khriztianmoreno.dev",
  };
}
