import { MetadataRoute } from "next";

import { mainUrl } from "@/app/_config_/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: `${mainUrl}/sitemap.xml`,
  };
}
