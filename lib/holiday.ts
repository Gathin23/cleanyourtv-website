/**
 * The holiday banner and page (20 Dec 2026 to 7 Jan 2027, launcher 3.8's Christmas and New Year skins). One switch: false
 * gives today's site back exactly. After 7 Jan set it to false, or revert the commit that added it. Everything hangs off
 * this constant: lib/holiday.ts, app/holidays/ and a small `HOLIDAY &&` in app/page.tsx (the bar and the share image),
 * app/sitemap.ts and components/Footer.tsx.
 */
export const HOLIDAY = true;
