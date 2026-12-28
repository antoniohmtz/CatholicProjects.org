import { SOCIAL, type Lang } from "./seo";

/* Verified live reach, checked Dec 27, 2026.
   Do not invent or inflate these figures.
   Followers: 16,834 Facebook + 16,530 Instagram + 5.75K YouTube + 1,605 TikTok = 40,719
   YouTube Shorts views: 1,866,594
   YouTube videos published: 174 */

export const REACH_STATS = [
  { value: "40K+", key: "followers" },
  { value: "1.8M+", key: "views" },
  { value: "170+", key: "videos" },
  { value: "EN · ES", key: "bilingual" },
] as const;

export const REACH_PLATFORMS = [
  { name: "Facebook", count: "16.8K", href: SOCIAL.facebook },
  { name: "Instagram", count: "16.5K", href: SOCIAL.instagram },
  { name: "YouTube", count: "5.7K", href: SOCIAL.youtube },
  { name: "TikTok", count: "1.6K", href: SOCIAL.tiktok },
] as const;

export const REACH_COPY = {
  en: {
    followers: "Followers across 4 platforms",
    views: "Views on YouTube Shorts",
    videos: "Short saint videos in English and Spanish",
    bilingual: "Reaching English & Spanish audiences since July 2026",
  },
  es: {
    followers: "Seguidores en 4 plataformas",
    views: "Vistas en YouTube Shorts",
    videos: "Videos cortos de santos en español e inglés",
    bilingual: "Llegando a audiencias en inglés y español desde julio de 2026",
  },
} as const;

export function videoLangLabel(videoLang: Lang) {
  return videoLang === "en" ? "English" : "Español";
}
