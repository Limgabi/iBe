import { THEME_SERVICES } from "@/src/app/constant";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ibe-lucky.vercel.app";
  const lastModified = new Date();

  // 메인페이지에 노출되는 테마 페이지 (테마를 추가하면 자동으로 포함)
  const themePages: MetadataRoute.Sitemap = THEME_SERVICES.flatMap(
    ({ link }) =>
      link
        ? [
            {
              url: `${baseUrl}${link}`,
              lastModified,
              changeFrequency: "monthly",
              priority: 0.8,
            },
          ]
        : [],
  );

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...themePages,
  ];
}
