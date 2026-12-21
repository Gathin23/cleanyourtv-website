import JsonLd from "@/components/JsonLd";
import CopyButton from "@/components/CopyButton";
import { GH } from "@/lib/parse";
import { SITE, breadcrumbs, pageMeta } from "@/lib/seo";
import "./holidays.css";

// The Christmas and New Year themes with launcher 3.8's winter skins, on until 7 Jan 2027. Facts come from
// themes/{christmas,new-year}/{config.json,CREDITS.md,wallpapers/captions.txt} in the main repo, themes/README.md and
// the launcher's winter skin (Festival.java, FairyLightsDrawable.java, WinterIconDrawable.java, SnowfallView.java).

const title = "Christmas and New Year themes for your TV";
const description =
  "A holiday look for CleanYourTV Home: fairy lights for Wi-Fi that light with the signal, a Christmas tree or a New Year star for Settings, a bell for Inputs, snow or confetti on the first Home of the day, and Christmas or fireworks photos. One command on, one command off.";

export const metadata = pageMeta("/holidays", `${title} · CleanYourTV`, description, {
  image: {
    url: `${SITE}/hd/og-holidays.jpg`,
    width: 1200,
    height: 630,
    alt: "The CleanYourTV Christmas theme: Home over fir trees in lights by a snowy house at dusk, with Merry Christmas above the clock and fairy lights, a bell and a tree for the buttons.",
  },
});

// What the skin does, one line each (from the launcher's winter skin and the two themes' config.json).
const FEATURES: [string, string, string][] = [
  ["💡", "Fairy lights for Wi-Fi", "Five bulbs that light from the left with the signal and go dark offline. Steady on Ethernet."],
  ["🎄", "A tree for Settings", "It sways when focused. For New Year, a gold star that turns and sparkles."],
  ["🔔", "A bell for Inputs", "It swings when focused."],
  ["❄️", "Snow, or confetti", "Over the first Home of the day: snow for Christmas, confetti for New Year."],
  ["✨", "The greeting", "Merry Christmas or Happy New Year above the clock, in all 36 languages."],
  ["📅", "Off by itself", "Christmas switches off after 7 January, so Orthodox Christmas is covered. New Year after 3 January."],
];

// [n, caption, author and licence, Commons file or null] from the themes' wallpapers/captions.txt and CREDITS.md
const XMAS: [number, string, string, string | null][] = [
  [1, "Lit trees at dusk, Quebec City", "Wilfredo Rodríguez (Wilfredor), CC BY-SA 4.0", "Maison_Maizerets_with_lit_Christmas_trees_at_dusk,_Quebec_City.jpg"],
  [2, "Under the tree", "Alhill42, CC BY-SA 4.0", "Christmas_Tree_and_Presents.jpg"],
  [3, "Two gold baubles", "Dietmar Rabich, CC BY-SA 4.0", "Weihnachtsbaumkugeln_--_2021_--_9190.jpg"],
  [4, "Christmas market in the snow, Tallinn", "jonathan exon, CC BY-SA 3.0", "Tallinn_Christmas_Market_at_night_in_snow_-_panoramio.jpg"],
  [5, "Schwäbisch Hall in winter", "Petar Milošević, CC BY-SA 4.0", "Schw%C3%A4bisch_Hall_in_winter.jpg"],
  [6, "A red ribbon on the fir, Dülmen", "Dietmar Rabich, CC BY-SA 4.0", "D%C3%BClmen,_K%C3%B6nigsplatz,_Weihnachtsschmuck_--_2022_--_9531.jpg"],
  [7, "The Striezelmarkt tree, Dresden", "Dietmar Rabich, CC BY-SA 4.0", "Dresden,_Striezelmarkt_--_2023_--_9306.jpg"],
  [8, "A house in lights, Buffalo", "Andre Carrotflower, CC BY-SA 4.0", "Christmas_decorations_on_Burke_Drive,_Buffalo,_New_York_-_20221220.jpg"],
];
const NEWYEAR: [number, string, string, string | null][] = [
  [1, "New Year fireworks, Melbourne", "Chris Phutully, CC BY 2.0", "Melbourne_New_Year_2014_(11726618003).jpg"],
  [2, "Fireworks over Marina Bay, Singapore", "CEphoto, Uwe Aranas, CC BY-SA 3.0", "Marina-Bay_Singapore_Firework-launching-CNY-2015-03.jpg"],
  [3, "New Year fireworks, Dubai", "Bengin Ahmad, CC BY 2.0", "Burj_Al_Arab_Fireworks_2021_New_Year.jpg"],
  [4, "New Year over Como", "Achille Ballerini, CC BY-SA 4.0", "Capodanno_2020.jpg"],
];

const install = (theme: string) => `git clone https://github.com/Gathin23/cleanyourtv.git
cd cleanyourtv
TV_HOST=192.168.1.50 tools/theme.sh themes/${theme}`;
const windows = (theme: string) => `powershell -ExecutionPolicy Bypass -File tools\\theme.ps1 -TvHost 192.168.1.50 themes\\${theme}`;
const UPDATE = `git pull
TV_HOST=192.168.1.50 launcher/build-and-install.sh`;
const RESET = "TV_HOST=192.168.1.50 tools/theme.sh --reset";

function Walls({ list, prefix }: { list: typeof XMAS; prefix: string }) {
  return (
    <ul className="hd-credits plain">
      {list.map(([n, cap, by, file]) => (
        <li key={n}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/hd/wall-${prefix}${n}.webp`} width={640} height={360} alt={cap} loading="lazy" decoding="async" />
          <p>
            {file ? <a href={`https://commons.wikimedia.org/wiki/File:${file}`}>{cap}</a> : cap}
            <span>{by}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Holidays() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${SITE}/holidays`, url: `${SITE}/holidays`, name: title, description, isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#app` } },
      breadcrumbs(["Holiday themes", "/holidays"]),
    ],
  };
  return (
    <main className="hd">
      <JsonLd data={jsonLd} />

      <section aria-labelledby="page-h" className="wrap hd-head">
        <div className="hd-head-text">
          <p className="kicker c-mint">Holiday special · launcher 3.8</p>
          <h1 id="page-h" className="hd-h1">
            <span>Christmas</span> and <em>New Year</em>
            <br />
            on your TV.
          </h1>
          <p className="lede hd-lede">Fairy lights that follow your Wi-Fi, a tree for Settings and snow on Home. Free, one command on, one command off.</p>
        </div>
        {/* The page's largest picture, so it loads first: no lazy loading, explicit size, three widths. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hd-shot"
          src="/hd/home-christmas-1280.webp"
          srcSet="/hd/home-christmas-640.webp 640w, /hd/home-christmas-1280.webp 1280w, /hd/home-christmas-1920.webp 1920w"
          sizes="(min-width: 1040px) 572px, calc(100vw - 48px)"
          width={1280}
          height={720}
          fetchPriority="high"
          alt="Home with the Christmas theme: fir trees in string lights beside a snow-covered house at dusk in Quebec City, Merry Christmas above the clock, the bell, fairy lights and tree buttons in the top right and the dock of apps at the bottom"
        />
      </section>

      <section aria-labelledby="skin-h" className="wrap hd-sec">
        <h2 id="skin-h" className="hd-h2">Two themes, one skin</h2>
        <ul className="hd-themes plain">
          <li className="hd-theme">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hd/skin-christmas.webp" width={960} height={540} alt="The Christmas skin's buttons: a gold bell for Inputs, a string of red, gold, green and blue fairy lights for Wi-Fi and a Christmas tree for Settings, under Merry Christmas, over lit trees at dusk" loading="lazy" decoding="async" />
            <h3>Christmas</h3>
            <p>Coloured fairy lights, a Christmas tree, snowfall and eight photos, from Quebec City in snow to Dresden&rsquo;s Striezelmarkt. On until 7 January.</p>
            <div className="hd-code-box">
              <div className="hd-code-bar">
                <span>macOS / Linux</span>
                <CopyButton from="hd-xmas" label="Copy" className="hd-copy" />
              </div>
              <pre className="hd-code" id="hd-xmas"><code>{install("christmas")}</code></pre>
            </div>
          </li>
          <li className="hd-theme">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hd/skin-new-year.webp" width={960} height={540} alt="The New Year skin's buttons: a gold bell for Inputs, a string of gold and silver fairy lights for Wi-Fi and a gold star for Settings, under Happy New Year, over fireworks in Dubai" loading="lazy" decoding="async" />
            <h3>New Year</h3>
            <p>Gold and silver lights, a turning star, confetti and four fireworks photos, from Melbourne to Como. On until 3 January.</p>
            <div className="hd-code-box">
              <div className="hd-code-bar">
                <span>macOS / Linux</span>
                <CopyButton from="hd-ny" label="Copy" className="hd-copy" />
              </div>
              <pre className="hd-code" id="hd-ny"><code>{install("new-year")}</code></pre>
            </div>
          </li>
        </ul>
        <ul className="hd-feats plain">
          {FEATURES.map(([icon, name, text]) => (
            <li key={name}>
              <span className="hd-feat-i" aria-hidden="true">{icon}</span>
              <span>
                <strong>{name}</strong>
                {text}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="install-h" className="wrap hd-sec">
        <h2 id="install-h" className="hd-h2">Put it on your TV</h2>
        <ol className="hd-steps plain">
          <li>
            <span className="hd-step-n" aria-hidden="true">1</span>
            <span><strong>Launcher 3.8</strong>The skin needs the 3.8 launcher. Older launchers show the pictures only.</span>
          </li>
          <li>
            <span className="hd-step-n" aria-hidden="true">2</span>
            <span><strong>Same Wi-Fi</strong>Your TV and computer on one network. Find your TV&rsquo;s IP address.</span>
          </li>
          <li>
            <span className="hd-step-n" aria-hidden="true">3</span>
            <span><strong>Run one command</strong>It pushes the theme and restarts Home.</span>
          </li>
        </ol>
        <div className="hd-code-box">
          <div className="hd-code-bar">
            <span>Already on CleanYourTV? Update to 3.8</span>
            <CopyButton from="hd-update" label="Copy" className="hd-copy" />
          </div>
          <pre className="hd-code" id="hd-update"><code>{UPDATE}</code></pre>
        </div>
        <div className="hd-code-box">
          <div className="hd-code-bar">
            <span>Windows</span>
            <CopyButton from="hd-win" label="Copy" className="hd-copy" />
          </div>
          <pre className="hd-code" id="hd-win"><code>{windows("christmas")}</code></pre>
        </div>
        <p className="hd-tiny">
          Replace <code>192.168.1.50</code> with your TV&rsquo;s address, and <code>christmas</code> with <code>new-year</code> for the New Year theme. New to CleanYourTV?{" "}
          <a href={GH}>Start with the README</a>.
        </p>
        <div className="hd-code-box hd-code-small">
          <div className="hd-code-bar">
            <span>Back to normal</span>
            <CopyButton from="hd-reset" label="Copy" className="hd-copy" />
          </div>
          <pre className="hd-code" id="hd-reset"><code>{RESET}</code></pre>
        </div>
      </section>

      <section aria-labelledby="walls-h" className="wrap hd-sec">
        <h2 id="walls-h" className="hd-h2">The pictures</h2>
        <h3 className="hd-h3">Christmas</h3>
        <Walls list={XMAS} prefix="c" />
        <h3 className="hd-h3">New Year</h3>
        <Walls list={NEWYEAR} prefix="n" />
        <p className="hd-p">
          The photos are from Wikimedia Commons, each under its own licence (not the
          repository&rsquo;s MIT), cropped to 16:9 and darkened behind the clock and the dock. Thank you to @giorgiabosello, whose Christmas skin first put a
          tree and snow on this Home screen. Merry Christmas and Happy New Year!
        </p>
      </section>
    </main>
  );
}
