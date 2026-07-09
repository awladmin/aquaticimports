import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/stocklists", "/login", "/api/"],
      },
    ],
    sitemap: "https://www.aquaticimports.com/sitemap.xml",
    host: "https://www.aquaticimports.com",
  };
}
