import type { Metadata } from "next";
import Image from "next/image";
import { SoundPreview } from "./SoundPreview";
import styles from "./tools.module.css";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Jazzarus loot filter sounds for Path of Exile 2 with a quick FilterBlade setup guide, plus the class picker wheel.",
};

const sounds = [
  { label: "Divine", src: "/sounds/jazzarus_divine.mp3" },
  { label: "Currency", src: "/sounds/jazzarus_currency.mp3" },
  { label: "Unique", src: "/sounds/jazzarus_unique.mp3" },
  { label: "Waystones", src: "/sounds/jazzarus_waystones.mp3" },
];

const soundPlacements = [
  { file: "jazzarus_currency.mp3", where: "Currency: A Tier and B Tier" },
  { file: "jazzarus_unique.mp3", where: "Uniques: S Tier and A Tier" },
  {
    file: "jazzarus_waystones.mp3",
    where:
      "Waystones, Tablets & Content Keys, then Waystones, then Normal: the tiers you run, like Tier 15 and 16",
  },
];

const FILTERBLADE_URL = "https://www.filterblade.xyz/?game=Poe2";
const WHEEL_URL = "https://jazzarus.github.io/game-wheel/";

/** A screenshot that opens the enlarged viewer (app/ImageZoom.tsx) when clicked. */
function Screenshot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <figure className={`treeImage ${styles.screenshot}`}>
      <button type="button" className="treeImageButton" aria-label={`Enlarge: ${alt}`}>
        <Image src={src} alt={alt} width={width} height={height} />
      </button>
    </figure>
  );
}

export default function ToolsPage() {
  return (
    <main>
      <h1>Tools</h1>
      <p className={styles.intro}>Extras for your Path of Exile 2 setup.</p>

      <section className={styles.section} aria-labelledby="loot-filter-sounds">
        <h2 id="loot-filter-sounds">Loot Filter Sounds</h2>
        <p>
          Hear my voice when the good stuff drops. These are four short sound
          bites for your loot filter: one for divines, one for currency, one
          for uniques and one for waystones. Custom sounds only work on PC.
        </p>

        <div className={styles.downloadPanel}>
          <div className={styles.downloadRow}>
            <a
              className={styles.downloadButton}
              href="/downloads/Jazzarus_Loot_Filter_Sounds.zip"
              download
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
              </svg>
              Download sounds
            </a>
            <p className={styles.downloadMeta}>ZIP · 4 MP3 files · 82 KB</p>
          </div>
          <SoundPreview sounds={sounds} />
        </div>

        <h3>Setup in five steps</h3>
        <ol className={styles.steps}>
          <li>
            <h4>Put the sounds in your filter folder</h4>
            <p>
              Unzip the download and copy the 4 MP3 files into this folder:
              <code className={styles.path}>Documents\My Games\Path of Exile 2</code>
              That is the folder where the game keeps your loot filters. The quick way to
              open it: in game, press <kbd>O</kbd>, go to the{" "}
              <strong>Game</strong> tab and click the folder button next to{" "}
              <strong>Item Filter</strong>.
            </p>
          </li>

          <li>
            <h4>Find Divine Orb in FilterBlade</h4>
            <p>
              Open{" "}
              <a href={FILTERBLADE_URL} target="_blank" rel="noopener noreferrer">
                FilterBlade
              </a>{" "}
              and check that the top left says <strong>PoE 2</strong>. Click{" "}
              <strong>Customize</strong> (1), type <strong>Divine Orb</strong>{" "}
              in the search bar and press Enter (2). Click the{" "}
              <strong>S Tier</strong> row to open it (3), then click{" "}
              <strong>Edit visuals and sounds</strong>.
            </p>
            <Screenshot
              src="/images/tools/filterblade-find-divine.webp"
              alt="FilterBlade with Customize, the search bar and the currency S Tier row marked"
              width={820}
              height={300}
            />
          </li>

          <li>
            <h4>Pick the sound</h4>
            <p>
              Click the speaker button (1). Change <strong>Normal</strong> to{" "}
              <strong>Custom</strong> (2). In the box next to it, type{" "}
              <code>jazzarus_divine.mp3</code> (3). Type it exactly like
              that, with <code>.mp3</code> at the end.
            </p>
            <Screenshot
              src="/images/tools/filterblade-custom-sound.webp"
              alt="FilterBlade sound settings with the speaker button, the Custom option and the file name box marked"
              width={620}
              height={229}
            />
          </li>

          <li>
            <h4>Do the same for the other three</h4>
            <p>
              Use the same speaker button, <strong>Custom</strong> and file
              name on these sections. You can use the search bar or open them
              from <strong>Customize</strong>.
            </p>
            <dl className={styles.placements}>
              {soundPlacements.map((placement) => (
                <div key={placement.file}>
                  <dt>
                    <code>{placement.file}</code>
                  </dt>
                  <dd>{placement.where}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.note}>
              These are only suggestions. Any sound works on any tier.
            </p>
          </li>

          <li>
            <h4>Save the filter and turn it on</h4>
            <p>
              Click <strong>Export</strong>, then <strong>Continue without saving</strong>,
              then <strong>Download</strong>. Put the <code>.filter</code> file in
              the same <code className={styles.nowrap}>Path of Exile 2</code> folder as the sounds. In
              game, press <kbd>O</kbd>, go to <strong>Game</strong> and pick
              your filter under <strong>Item Filter</strong>. If you log in to
              FilterBlade with your PoE account, <strong>Upload once</strong>{" "}
              works too, but the sounds still have to be in that folder.
            </p>
            <Screenshot
              src="/images/tools/filterblade-download.webp"
              alt="FilterBlade export screen with the Download option marked"
              width={640}
              height={556}
            />
          </li>
        </ol>

        <div className={styles.troubleshoot}>
          <h4>No sound in game?</h4>
          <p>
            Check that the file name in FilterBlade matches exactly, with{" "}
            <code>.mp3</code>, and that the MP3s sit in the same folder as the
            filter, not in a subfolder. If your Documents folder is on
            OneDrive, the folder is:
            <code className={styles.path}>OneDrive\Documents\My Games\Path of Exile 2</code>
            If the game was open while you changed things, click the reload button
            next to <strong>Item Filter</strong>.
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="class-picker">
        <h2 id="class-picker">Class Picker Wheel</h2>
        <a
          className={styles.wheelCard}
          href={WHEEL_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.wheelImage}>
            <Image
              src="/images/tools/class-picker-wheel.webp"
              alt=""
              width={718}
              height={495}
            />
          </span>
          <span className={styles.wheelText}>
            <span className={styles.wheelTitle}>Can’t decide what to play?</span>
            <span className={styles.wheelBody}>
              Spin the wheel and let it pick your ascendancy. It is how I
              choose my league starters. Untick anything you don’t want to
              play, then spin. It also has Path of Exile 1 and World of
              Warcraft.
            </span>
            <span className={styles.wheelButton}>
              Spin the wheel
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
              <span className={styles.visuallyHidden}> (opens in a new tab)</span>
            </span>
          </span>
        </a>
      </section>
    </main>
  );
}
