import type { MetadataRoute } from "next";
import { loadFacts } from "@/lib/data";
import { COVERAGE } from "@/lib/press";
import { DIWALI } from "@/lib/diwali";
import { HOLIDAY } from "@/lib/holiday";
import { HALLOWEEN } from "@/lib/halloween";
import { SITE, isoDay } from "@/lib/seo";
import { VIDEOS_AS_OF } from "@/lib/videos";

// The home page, /tvs, /addons, /faq and /bot change whenever the repo does, so their date is the repo's last commit; /press is as new as its newest article;
// /not-android by the day its menu paths were last checked; the Android app's pages by its privacy policy's effective date.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { updated } = await loadFacts();
  const press = COVERAGE.flatMap((g) => g.items.map((it) => isoDay(it[2]))).filter(Boolean).sort().pop() || updated;
  return [
    { url: `${SITE}/`, lastModified: updated, changeFrequency: "daily", priority: 1 },
    { url: `${SITE}/addons`, lastModified: updated, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE}/tvs`, lastModified: updated, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/faq`, lastModified: updated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/bot`, lastModified: updated, changeFrequency: "daily", priority: 0.6 },
    { url: `${SITE}/not-android`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.7 },
    ...(HALLOWEEN ? [{ url: `${SITE}/halloween`, lastModified: "2026-10-29", changeFrequency: "weekly" as const, priority: 0.5 }] : []),
    ...(HOLIDAY ? [{ url: `${SITE}/holidays`, lastModified: "2026-12-20", changeFrequency: "weekly" as const, priority: 0.5 }] : []),
    ...(DIWALI ? [{ url: `${SITE}/diwali`, lastModified: "2026-11-07", changeFrequency: "weekly" as const, priority: 0.5 }] : []),
    { url: `${SITE}/press`, lastModified: press, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/tutorials`, lastModified: VIDEOS_AS_OF, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/blog/reintroducing-cleanyourtv`, lastModified: "2026-10-20", changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE}/app`, lastModified: "2026-11-01", changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/app/android`, lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE}/app/android/privacy`, lastModified: "2026-10-23", changeFrequency: "monthly", priority: 0.5 },
  ];
}
