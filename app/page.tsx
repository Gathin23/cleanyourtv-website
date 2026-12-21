import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import CopyButton from "@/components/CopyButton";
import HomeCheck from "@/components/HomeCheck";
import JsonLd from "@/components/JsonLd";
import OnAirWall from "@/components/OnAirWall";
import { Countdown, Lights, Terminal } from "@/components/HwClient";
import { Fog, Garland } from "@/components/HwDecor";
import { loadFacts, loadSiteData } from "@/lib/data";
import { DIWALI } from "@/lib/diwali";
import { HOLIDAY } from "@/lib/holiday";
import { HALLOWEEN } from "@/lib/halloween";
import { GH } from "@/lib/parse";
import { COVERAGE_COUNTRIES, COVERAGE_TOTAL } from "@/lib/press";
import { SITE, homeGraph, pageMeta } from "@/lib/seo";
import { HOME_PICKS, LANGS, TUTORIAL_VIDEOS } from "@/lib/tutorials";
import { ON_AIR_SINCE, PRESS, PRESS_LOGO_W, PRIVACY_LIVE, PRIVACY_PATH, PRIVACY_SOON, TRENDSHIFT, cdn, roundedCount } from "@/lib/site";
import "./home.css";
import "./halloween-home.css";

// Three community walk-throughs under the set-up steps, each a link to /tutorials (no YouTube on the home page).
const VIDEO_PICKS = HOME_PICKS.map((id) => TUTORIAL_VIDEOS.find((v) => v.id === id)).filter((v) => v !== undefined);

// Content comes from the cleanyourtv repo and GitHub at build time; the deploy workflow rebuilds the site every hour.

const description =
  "Your TV, minus the ads. Debloat any Android TV or Google TV over Wi-Fi and swap the ad-filled home screen for a clean Apple TV-style launcher. No root, fully reversible.";

// Halloween: the share image is the Halloween banner (public/hw/og-home.jpg, 1200x630); flag off, the site's usual /docs/og.png.
const HW_OG = {
  url: `${SITE}/hw/og-home.jpg`,
  width: 1200,
  height: 630,
  alt: "CleanYourTV, Halloween edition. Your TV, minus the ads. The spooky logo with a pumpkin for the o, the headline, drips and bats, and a TV showing a haunted-house wallpaper with bats flying across Home.",
};

// Holidays: the share image is the Christmas theme (public/hd/og-holidays.jpg, 1200x630) while lib/holiday.ts is on.
const HD_OG = {
  url: `${SITE}/hd/og-holidays.jpg`,
  width: 1200,
  height: 630,
  alt: "Christmas on your TV. CleanYourTV's free Christmas theme: Home over fir trees in lights by a snowy house at dusk, with Merry Christmas above the clock.",
};

// Diwali: the share image is the Diwali card (public/dw/og-home.jpg, 1200x630) while lib/diwali.ts is on.
const DW_OG = {
  url: `${SITE}/dw/og-home.jpg`,
  width: 1200,
  height: 630,
  alt: "Diwali on your TV. CleanYourTV's free Diwali theme: a TV showing Home over Diwali fireworks above a city, with Happy Diwali above the clock.",
};

export const metadata = pageMeta("/", "CleanYourTV: remove ads and bloat from Android TV and Google TV", description, HALLOWEEN ? { image: HW_OG } : DIWALI ? { image: DW_OG } : HOLIDAY ? { image: HD_OG } : {});

const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** "One week", "Two weeks"… since the repo went public, as of this build. */
function onAir(): string {
  const days = Math.max(1, Math.floor((Date.now() - Date.parse(ON_AIR_SINCE + "T00:00:00Z")) / 86400000));
  if (days < 7) return `${WORDS[days] || days} ${days === 1 ? "day" : "days"}`;
  const weeks = Math.floor(days / 7);
  return `${WORDS[weeks] || weeks} ${weeks === 1 ? "week" : "weeks"}`;
}

const TILES: [string, string, string][] = [
  ["t-green", "Set up my Android TV", "#setup"],
  ["t-amber", "My TV isn't Android", PRIVACY_PATH],
  ["t-blue", "I want to build on it", "/addons"],
  ["t-red", "I'm writing about it", "/press"],
];

const STEPS: [string, string][] = [
  ["On the TV", "Switch on Wi-Fi debugging in Developer options."],
  ["On your computer", "Paste the prompt into your coding assistant. It finds the TV on your Wi-Fi."],
  ["Follow along", "Approve on the TV, pick a theme. One command undoes it all."],
];

// Picked by Gathin for the home page's On air strip (26 Oct).
const FEATURED_AIR = [
  "https://x.com/MarcoPorro/status/2113250090915627161",
  "https://x.com/findsakshat/status/2112851995501691091",
  "https://x.com/sudeepsd_/status/2112618722913604029",
  "https://x.com/gcockfoster/status/2112241649791439338",
];

export default async function Page() {
  const [data, facts] = await Promise.all([loadSiteData(), loadFacts()]);
  const counts = Object.fromEntries(facts.brands.map(([b, n]) => [b.toLowerCase(), n]));
  const stats: { label: string; value: string; sub?: string; bar: string; phone?: boolean }[] = [
    { label: "GitHub stars", value: roundedCount(data.stars), bar: "#E9E9E9" },
    { label: "Forks", value: roundedCount(data.forks), bar: "#8EE08F" },
    { label: "Contributors", value: roundedCount(data.contributors), bar: "#FFDC96", phone: false },
    { label: "TV models tested", value: String(facts.tvs), sub: `from ${facts.brandCount} brands`, bar: "#6FA8FF" },
    { label: "Press articles", value: String(COVERAGE_TOTAL), sub: `in ${COVERAGE_COUNTRIES} countries`, bar: "#FF8A8A" },
  ];
  // The four the home page leads with; anything missing falls back to the wall's own order.
  const featured = FEATURED_AIR.map((link) => data.results.find((r) => r.link === link)).filter((r): r is (typeof data.results)[number] => !!r);
  const photos = [...featured, ...data.results.filter((r) => !featured.includes(r))].slice(0, 4);
  return (
    <main className={HALLOWEEN ? "home hw-on" : "home"}>
      <JsonLd data={homeGraph(facts, description)} />

      {HALLOWEEN ? (
        <Link href="/halloween" className="hbar" aria-label="See the Halloween pack">
          <span className="wrap hbar-in">
            <span className="hbar-new ch">New</span>
            <span className="hbar-text">
              <span className="hide-phone">Planning to make your TV spooooky this Halloweeeeen?</span>
              <span className="hbar-short">Make your TV spooooky this Halloweeeeen</span>
            </span>
            <span className="hbar-go">
              <span className="hw-pill">
                <span className="hide-phone">Do not click here… mwahaha</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="hw-pk-in" src="/hw/pumpkin-1x.webp" srcSet="/hw/pumpkin-1x.webp 1x, /hw/pumpkin-2x.webp 2x" width={34} height={32} alt="" />
                <span className="hw-pill-arrow" aria-hidden="true">→</span>
              </span>
            </span>
          </span>
        </Link>
      ) : DIWALI ? (
        <Link href="/diwali" className="hbar" aria-label="See the Diwali theme">
          <span className="wrap hbar-in">
            <span className="hbar-new ch">New</span>
            <span className="hbar-text">
              <span className="hide-phone">Diwali on your TV: diyas, rangoli and fireworks for Home, free.</span>
              <span className="hbar-short">Diwali on your TV 🪔</span>
            </span>
            <span className="hbar-go">
              <span className="hide-phone">Get the theme</span> →
            </span>
          </span>
        </Link>
      ) : HOLIDAY ? (
        <Link href="/holidays" className="hbar" aria-label="See the Christmas and New Year themes">
          <span className="wrap hbar-in">
            <span className="hbar-new ch">New</span>
            <span className="hbar-text">
              <span className="hide-phone">Christmas on your TV: fairy lights that follow your Wi-Fi, a tree for Settings and snow on Home.</span>
              <span className="hbar-short">Christmas on your TV 🎄</span>
            </span>
            <span className="hbar-go">
              <span className="hide-phone">Get the theme</span> →
            </span>
          </span>
        </Link>
      ) : (
        // The write-up of the first eight weeks, on Gathin's blog. /story is a 301 in public/_redirects, so a plain <a> (a full page load), not <Link>.
        <a href="/story" className="hbar" aria-label="Read the story behind CleanYourTV">
          <span className="wrap hbar-in">
            <span className="hbar-new ch">New</span>
            <span className="hbar-text">
              <span className="hide-phone">The story behind CleanYourTV: from my parents&apos; TV to 64,500 stars in eight weeks.</span>
              <span className="hbar-short">The story behind CleanYourTV 📖</span>
            </span>
            <span className="hbar-go">
              <span className="hide-phone">Read it</span> →
            </span>
          </span>
        </a>
      )}

      {HALLOWEEN && <Garland />}

      <section aria-labelledby="hero-h" className={HALLOWEEN ? "wrap hero hw-hero" : "wrap hero"}>
        {HALLOWEEN && <Fog />}
        <div className="stack hero-top">
          {HALLOWEEN ? (
            <Countdown />
          ) : (
            <p className="kicker c-mint">CH 00 · For Android TV and Google TV</p>
          )}
          <h1 id="hero-h" className="h1 hero-h">
            {HALLOWEEN ? (
              <>
                Your TV, minus<br /> <span className="hw-glitch">the ads.</span>
              </>
            ) : (
              <>
                Your TV, minus<br /> the ads.
              </>
            )}
          </h1>
        </div>
        <div className="hero-grid">
          <div className="hero-left">
            <p className="lede hero-lede">
              <span className="hide-phone">Switches off ads and bloatware and puts a small, clean launcher on your TV. </span>No root. Nothing uninstalled. One command
              undoes it.
            </p>
            <HomeCheck counts={counts} total={facts.tvs} />
          </div>
          <BeforeAfter />
        </div>
      </section>

      <section aria-labelledby="paths-h" className="wrap paths">
        <h2 id="paths-h" className="kicker c-mute">{HALLOWEEN ? "Trick or treat? Pick your button" : "Pick your button"}</h2>
        <div className="tiles">
          {TILES.map(([tone, label, href], i) =>
            href === PRIVACY_PATH && !PRIVACY_LIVE ? (
              // The privacy guide isn't out yet: the tile stays, as a plain panel that says when.
              <div key={label} className={`tile tile-soon ${tone}`}>
                <span className="tile-n">
                  {i + 1}
                  <span className="soon">Coming tonight</span>
                </span>
                <span className="stack tile-soon-text">
                  <span className="tile-t">{label}</span>
                </span>
              </div>
            ) : (
              <Link key={label} href={href} className={`tile ${tone}`}>
                <span className="tile-n">{i + 1}</span>
                <span className="tile-t">{label}</span>
              </Link>
            ),
          )}
        </div>
      </section>

      <section aria-labelledby="stats-h" className="band">
        <div className="stripe stripe-thin" aria-hidden="true" />
        <div className="wrap numbers">
          <div className="spread">
            <div className="stack">
              <p className="kicker live">Live from GitHub</p>
              <h2 id="stats-h" className="h2 h2-sm">{onAir()} on air, by the numbers.</h2>
            </div>
            <a href={TRENDSHIFT.url} className="trend">
              <span className="trend-n">#{TRENDSHIFT.rank}</span>
              <span className="trend-t">
                <span>Trending repo of the week</span>
                <span className="ch">Trendshift · {TRENDSHIFT.week}</span>
              </span>
            </a>
          </div>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label} className={s.phone === false ? "stat hide-phone" : "stat"} style={{ "--bar": s.bar } as React.CSSProperties}>
                <dt>
                  {s.label}
                  {s.sub && <span className="stat-sub">{s.sub}</span>}
                </dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        <ul className="plain logos" aria-label="Featured in">
          {PRESS.slice(0, 6).map(([slug, name, url]) => (
            <li key={slug}>
              <a href={url} target="_blank" rel="noopener">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cdn(`/press/${slug}.png`)} alt={name} width={Math.round(((PRESS_LOGO_W[slug] ?? 88) * 28) / 88)} height={28} loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
          <div className="spread numbers-foot">
            <span className="ch">Refreshed every hour from the repo</span>
            <Link href="/press">See all press coverage</Link>
          </div>
        </div>
      </section>

      <section id="setup" aria-labelledby="setup-h" className="wrap sec setup">
        <div className="setup-text">
          <p className="kicker c-green">CH 01 · Set up</p>
          <h2 id="setup-h" className="h2">Three steps. Your coding assistant does the typing.</h2>
          <ol className="plain steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="steps-n">0{i + 1}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="btns">
            <Link href="/tvs" className="btn btn-mint">Set up your TV</Link>
            <CopyButton from="prompt-text" label="Copy the prompt" className="btn btn-ghost" />
          </div>
          <p className="setup-note">
            The prompt is <a href={`${GH}/blob/main/PROMPT.md`}>PROMPT.md</a> in the repo. Put your TV model on the line that asks for it.
          </p>
          <div className="hsv">
            <Link href="/tutorials" className="hsv-link">
              Prefer a video? Watch community tutorials on YouTube <span aria-hidden="true">→</span>
            </Link>
            <ul className="plain hsv-list">
              {VIDEO_PICKS.map((v) => (
                <li key={v.id}>
                  <Link href="/tutorials" className="hsv-item" aria-label={`${v.title}, ${LANGS[v.lang] || v.lang}, on the tutorials page`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cdn(`/press/videos/${v.id}.jpg`)} alt="" width={480} height={360} loading="lazy" decoding="async" />
                    <span className="hsv-lang ch">{LANGS[v.lang] || v.lang}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <pre id="prompt-text" hidden>{data.prompt}</pre>
        </div>
        {HALLOWEEN ? (
          <Terminal />
        ) : (
        <div className="term" aria-label="What your coding assistant does, as an example" role="figure">
          <div className="term-bar" aria-hidden="true"><span>Your assistant, live</span><span>REC</span></div>
          <pre>
            <span className="t-dim">$</span> adb connect 192.168.1.42{"\n"}
            <span className="t-mint">›</span> Found a Google TV on your network{"\n"}
            <span className="t-mint">›</span> Switching off ad and bloat packages{"\n"}
            <span className="t-mint">›</span> Setting the clean launcher as home{"\n"}
            <span className="t-ok">✓</span> Done. Nothing was uninstalled.{"\n"}
            <span className="t-dim">  To undo, ask it to restore your TV.</span>
          </pre>
        </div>
        )}
      </section>

      <section aria-labelledby="hna-h" className="hna">
        <div className="wrap hna-in">
          <div className="hna-text">
            <p className="kicker">CH 02 · Not Android?</p>
            <h2 id="hna-h" className="hna-h">Samsung, LG or Roku?</h2>
            <p>
              CleanYourTV can&apos;t run on these.{" "}
              {PRIVACY_LIVE ? "Our Non-Android TV guide still turns off most of the tracking, step by step, no root needed." : PRIVACY_SOON}
            </p>
          </div>
          {PRIVACY_LIVE ? (
            <Link href={PRIVACY_PATH} className="btn hna-btn">Fix my TV&apos;s privacy</Link>
          ) : (
            <p className="soon-cta hna-soon">Privacy guide coming tonight</p>
          )}
        </div>
      </section>

      <section aria-labelledby="air-h" className="wrap sec air">
        <OnAirWall
          total={data.results.length}
          head={
            <div className="stack">
              <p className="kicker c-pink">CH 03 · On air</p>
              <h2 id="air-h" className="h2">Cleaned TVs, sent in by you.</h2>
              {/* GitHub traffic: 151,672 unique cloners in the 14 days to 31 Oct. */}
              <p className="lede">150,000+ people downloaded CleanYourTV in its first two weeks. These are a few who posted their TV.</p>
            </div>
          }
        >
          <ul className="plain photos">
            {photos.map((x) => (
              <li key={x.link + x.image}>
                <a href={x.link} target="_blank" rel="noopener">
                  {/* From the site itself, not jsDelivr (cdn()): its copies of these took up to 34 s at P99 in Cloudflare's field
                      data, mostly cold fetches through to GitHub, while Cloudflare already holds public/results at the edge. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.image} alt={`${x.tv}, posted by ${x.handle}`} loading="lazy" decoding="async" />
                  <span>{x.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </OnAirWall>
      </section>

      <section aria-labelledby="safe-h" className="rule-top">
        <div className="wrap sec safe">
          <div className="stack">
            <p className="kicker c-blue">CH 04 · Is it safe?</p>
            <h2 id="safe-h" className="h2">Yes, and you can undo it.</h2>
          </div>
          <div className="grid-cards">
            <div className="card">
              <h3 className="h3">Nothing uninstalled</h3>
              <p>Apps are switched off, not deleted.</p>
            </div>
            <div className="card">
              <h3 className="h3">One command undoes it</h3>
              <p>Your TV goes back exactly as it was.</p>
            </div>
            <div className="card">
              <h3 className="h3">Open source</h3>
              <p>
                <a href={GH}>Read every line.</a> {roundedCount(data.contributors)} people already have.
              </p>
            </div>
          </div>
          <p className="safe-more">
            More in <Link href="/faq">the questions people ask</Link>, or read <Link href="/blog/reintroducing-cleanyourtv">how it started</Link>.
          </p>
        </div>
      </section>
      {HALLOWEEN && <Lights />}
    </main>
  );
}
