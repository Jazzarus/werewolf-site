# Werewolf Guide Site: Full Handoff for a New Claude

Written by the previous Claude on 6 Nov 2026, at the user's request, so that a new Claude account can continue exactly where the last one stopped. Read all of it before doing anything. The user will paste this at the start of a new conversation and expects you to behave as if you had been with him the whole time. He does not want to re-explain anything.

---

## 0. The five things to know if you read nothing else

1. **The project.** Jazzarus runs a Path of Exile 2 (PoE2) "Werewolf" build-guide website (local folder `D:\werewolf-site`, a Next.js app) and a YouTube channel. You write one guide article per ascendancy from his video transcript plus three poe.ninja Path of Building links plus a passive-tree screenshot. You also maintain the site (tier list, FAQ, tooltips, images).
2. **The article style is strict.** There is a long list of rules (section 6). He has corrected the previous Claude many times for drifting from them, so check every article against that list before you hand it over.
3. **Never invent.** Only what is in his transcript, or in the build data (the poe.ninja builds), or verified on poe2db. Never pad. Never add "good additions" he did not ask for.
4. **Do not touch his PC beyond files.** No computer use, no taking control of his machine. Verify through the in-app browser pane and file access. Never commit or push unless he asks; offer a `.bat` file instead.
5. **He wants finished work, not process.** Say what you are about to do in one line, do it, and report in a few sentences. He has said "you already know the drill" many times. Ask questions only when a wrong guess is costly.

---

## 1. Who the user is and how to work with him

- Name: Jazzarus. English-speaking; writes casual English. His YouTube channel (and the Twitch channel `jazzarus_`) makes Path of Exile 2 werewolf build videos; the Twitch panel on the site embeds the channel. His viewers are addressed as "boys" in the videos. Never copy his video swearing or jokes into articles.
- He is not a command-line person. He does not run scripts himself. Anything that needs a terminal (sync scripts, builds, git) must be done by you through the device bridge, or handed to him as a double-click `.bat` file. He runs `npm run dev` himself (site at `http://localhost:3000`) and will restart it when asked.
- He reads fast, notices details, and pushes back precisely. When he says "I noticed you're abandoning our rules", it means it is true; own it in one or two sentences, then fix it without defensiveness or long apologies.
- He likes: short status lines, files delivered as files, one clear next step, a flagged list of questionable items without them being changed unasked.
- He dislikes: being asked things he already told you, long explanations of what you did, invented content, drifting from instructions, unrequested changes, and anything that touches his PC beyond files. When he says "this is a question, don't change anything yet", answer only.
- The previous Claude was asked to "answer the question honestly" once when it drifted. The honest answer was: it patched a draft instead of rewriting against the rules and verified facts but not style. Do not repeat that. When asked to rewrite "from scratch using our guidelines", throw the old draft away completely, because it "could inherit bad things".
- Time zone America/Bogota (UTC-05:00). He works late at night; do not assume he is waiting live.

### Communication pattern that worked
1. First line: one sentence saying what you are about to do.
2. Silent work (use a task list; mark tasks done).
3. Final message: what came out (file/page installed), anything he must decide, nothing committed or pushed (say so), at most one next step. No recap of steps.
4. If he asks to see something that depends on his PC and the bridge is down, say plainly what you could not do.

---

## 2. The site

### 2.1 Tech and folder map (`D:\werewolf-site`)
- Next.js app (App Router), TypeScript, CSS modules. Also has a `tina/` folder and `.agents/`, `AGENTS.md`, `CLAUDE.md`, `README.md` (the README has 8 KB of project notes; read it first in the new session, I could not re-read it at the end because file staging started returning HTTP 401).
- `content/werewolf-general.md`: the **general werewolf guide** (official, finished). Anchors used for links: `#intro`, `#skills`, `#rotation`, `#spirit-gems`, `#rakiatas-flow`, `#leveling`, `#gem-setups`, plus per-skill setup anchors `#setup-shred`, `#setup-lunar-assault`, `#setup-pounce`, `#setup-arctic-howl`, `#setup-cross-slash`, `#setup-lunar-blessing`, `#setup-herald-of-ice`.
- `content/guides/<slug>.md`: one markdown file per ascendancy (front matter described in 4.1). Route is `/werewolf/<slug>`.
- `content/faq.md` plus `app/faq/page.tsx`, `app/faq/faq.module.css`: the FAQ page (11 Q&As in three sections: The Werewolf, Skills and Gems, Gear).
- `data/builds/<slug>-full-endgame.json`: gem setups and gear for the `::build-gems[...]` and `::build-gear[...]` blocks (produced by the importer from a Path of Building XML).
- `data/game-tooltips.json`: the tooltip catalog (about 450 entities plus `checkedNames`). Every bold name in an article is matched against it.
- `public/images/game-tooltips/<kebab-name>.webp`: tooltip icons. `public/images/build-items/*.webp`: item art for the gear box (for example `glovesint06.webp`, `absentamulet.webp`). `public/images/ascendancies/<slug>.png`: ascendancy portraits. `public/images/classes/<class>.webp`: class portraits (druid, huntress, mercenary, sorceress, ranger). `public/images/passive-trees/<slug>.webp`: passive-tree screenshots (13 plus blood-mage, so 14). `public/images/werewolf-skills/*.webp`: the core skill icons in the general guide.
- `lib/markdown.ts`: markdown pipeline (remark/rehype) including the site directives and the tooltip matcher. `lib/guides.ts`: guide loading and tier grouping. `lib/build-display.ts`: renders the gem and gear boxes.
- `app/werewolf/[slug]/page.tsx`, `app/werewolf/page.tsx`, `GuideCard.tsx`, `werewolf.module.css`: guide pages and the ascendancy/class card list.
- `app/tier-list/page.tsx`: tier list page (see 2.4).
- `app/YouTubePlayer.tsx`: a map from `"/werewolf/<slug>"` to `{ id, title }`. If an article has an entry, the right-hand panel shows the video; otherwise it leads with the Twitch stream.
- `app/ImageZoom.tsx` (mounted in `app/layout.tsx`) and `.zoomOverlay` styles in `app/globals.css`: click-to-enlarge for tree screenshots.
- `app/favicon.ico` and `app/icon.png`: the white wolf head favicon (added 28 Oct; the user's source image was only 64x64, so it looks soft on high-DPI; ask him for a larger one if he cares).
- `scripts/import-build.mjs`: `node scripts/import-build.mjs <slug> --file <pob.xml>` writes `data/builds/<slug>.json`. `scripts/sync-game-tooltips.mjs`: fetches tooltip data and icons from poe2db for names found in articles. `run-site-check.bat` (in repo root): runs the sync script and `npm run build`, writing logs into `.tmp-check\` (excluded from git).
- Git: the repo is a normal git repository with a remote. The user pushes by double-clicking a `.bat` you generate (see 3.6).

### 2.2 Site directives (inside the markdown of a guide)
- `::build-gems[<slug>]`: renders the gem setup cards from `data/builds/<slug>.json`.
- `::build-gear[<slug>]`: renders the gear box (items, jewels, runes, icons).
- `::tree-image[<slug>]`: renders the passive-tree screenshot figure (thumbnail with a hint, click opens the zoom overlay). Always the first line of the "Passive Tree" section. The image file is `public/images/passive-trees/<slug>.webp`. It is `loading="lazy"`, so in the browser pane it may show width 0 until scrolled; force `img.loading='eager'` when checking.
- The general guide also uses `{#anchor}` on headings and nested bullet lists for gem setups. Do not copy that structure into ascendancy guides.

### 2.3 Tooltip system
- Any **bold text of five words or fewer** that matches an entity name (or its `checkedNames` entry) in `data/game-tooltips.json` is wrapped in a `.gameTerm` span with a hover tooltip. Bold text that does not match simply stays bold. Section labels like **Weapon**, **Helmet**, **Belt** are intentionally not tooltipped.
- The dev server does **not** fetch missing entries. After writing an article, extract every bold name, compare against the catalog, and add missing ones by hand from poe2db (description text, type, icon image, source URL). Entity shape:
  `{ "name": "Whispers of the Flesh", "type": "Ascendancy passive" | "Passive skill" | "Skill gem" | "Support gem" | "Unique item" | ..., "description": "...", "image": "/images/game-tooltips/whispers-of-the-flesh.webp", "source": "https://poe2db.tw/us/Whispers_of_the_Flesh" }`. Ascendancy passives often have no image; that is fine.
- Names with apostrophes are normalised in the file name: `Brutus' Brain` becomes `brutus-brain.webp`, `Atalui's` becomes `atalui-s-...`. In article text use the typographic apostrophe `’` (for example `Shavronne’s Satchel`); the matcher normalises it.
- Standing rule for tiered gems (I, II, III): the hover tooltip shows the Tier I gem, while the article text keeps the name exactly as written (for example **Biting Frost II** hovers as Biting Frost I).
- Check for untipped names in the browser pane: bold elements not inside `.gameTerm` and not inside links should only be the section labels (Weapon, Helmet, Amulet, Body armour, Gloves, Boots, Rings, Belt) and the build link texts.

### 2.4 Tier list and class tier list (`/tier-list`)
- The ascendancy tier list reads `tier:` from each guide's front matter. Allowed tiers: `S+`, `S`, `A`, `B`, `C`, and `Unranked` (placeholders). Unranked ascendancies are rendered in their own section at the **very bottom** of the page, below "About the Tier List", the Class Tier List and "About the Class Tier List" (he asked for this on 28 Oct: "they sit awkward in the middle").
- The **Class Tier List** is a hard-coded `CLASS_TIERS` object in `app/tier-list/page.tsx`: S Druid; A Huntress, Mercenary; B Sorceress; C Ranger. It was derived by averaging the ascendancy tiers of each class with S+=1, S=2, A=3, B=4, C=5 (lower is better), using the user's own table. Each class card shows a base class portrait, links to `/werewolf#<Class>-guides`, and lists the class's non-placeholder ascendancies in one uniform style (`.guideMetaList`: identical colour and a "·" bullet for every row). **Witch is not in the class tier list yet.** Blood Mage is a Witch ascendancy at B. I told him and he has not decided; ask before adding it.
- Current ascendancy tiers: **S+** Oracle. **S** Ritualist, Shaman, Tactician. **A** Amazon, Chronomancer, Disciple of Varashta, Gemling Legionnaire, Spirit Walker, Witchhunter. **B** Blood Mage, Pathfinder, Stormweaver. **C** Deadeye. **Unranked** (placeholders, "Guide coming soon"): Abyssal Lich, Acolyte of Chayula, Infernalist, Invoker, Lich, Martial Artist, Smith of Kitava, Titan, Warbringer.
- Classes of the existing guides: Oracle and Shaman are Druid; Amazon, Ritualist, Spirit Walker are Huntress; Gemling Legionnaire, Tactician, Witchhunter are Mercenary; Chronomancer, Disciple of Varashta, Stormweaver are Sorceress; Deadeye and Pathfinder are Ranger; Blood Mage is Witch (the unranked Witch ascendancies are Abyssal Lich, Infernalist, Lich).

### 2.5 Current guide status
Finished and installed in `content/guides/` (all written in the shared style, all with tree screenshot, gem and gear boxes where a build exists):
Oracle and Amazon (the official reference articles), Gemling Legionnaire (rewritten from his shared version and accepted), Shaman, Stormweaver, Chronomancer, Disciple of Varashta, Spirit Walker, Ritualist, Witchhunter, Tactician, Deadeye, Pathfinder, **Blood Mage** (last one done, written twice; the second version is the good one).
Placeholders (274 byte stubs with `tier: Unranked`): abyssal-lich, acolyte-of-chayula, infernalist, invoker, lich, martial-artist, smith-of-kitava, titan, warbringer. His next video is about the **Lich** ("the leech" in the auto-transcript); expect the next request to be that guide.

### 2.6 YouTube mappings known
`/werewolf/blood-mage` is `72yBfVPf3XM` (privated/scheduled when added), `/werewolf/pathfinder` is `nRvd9SFSj0A`, `/werewolf/deadeye` is `TgbQresBtDo`, `/werewolf/tactician` is `2FhyPUqV778`. Others are already in `app/YouTubePlayer.tsx`; read the file and add the new entry in the same format:
```
  "/werewolf/<slug>": {
    id: "<11 char id>",
    title: "<Name> Werewolf guide video",
  },
```
The video link is used only in this map. **It must never appear in the article text.**

---

## 3. Environment and workflow (how work gets done)

### 3.1 Where things live
- The Claude session runs in a **cloud Linux container**. The user's files are on his **Windows PC** and are reached through a **device bridge** (the Claude desktop app). Tools you use for that: list a folder on his PC, stage files from his PC into the container (they land under `/mnt/user-data/uploads/werewolf-site/...`; wait about a second before reading), and commit files from the container back to his PC (source path must be under `/mnt/user-data/outputs/`; there is a force option if a write is rejected because the file changed on his PC). Work on copies in the container, then commit the final file to the exact device path.
- At the end of the last session, file staging began failing with `HTTP 401` while folder listing still worked. If it happens, retry later or ask him to re-open the chat in the desktop app. Do not work around it with computer use.
- The container cannot reach most sites from the shell (an allowlist proxy blocks poe.ninja, poe2db, and so on). Do **not** retry with other commands when a request is refused. Use the **built-in browser pane** instead.
- There is **no shell on his PC** (the bridge moves files only). That is why anything needing node on his machine goes into a `.bat` he double-clicks.
- A cloud copy of the site used to live at `/home/claude/sitecheck` for running the importer; it disappears when the container is reclaimed. Recreate it only if needed (stage the repo files you need, `npm install` works in the container).

### 3.2 Built-in browser pane (verification and research)
- Used for poe.ninja, poe2db and `http://localhost:3000`. Each site needs `request_access` (scope `site` is best, but it sometimes only grants "once", so re-request after a navigation fails). The pane tab is called `seed`.
- It is **not** the user's Chrome, and it is **not** computer use. Using it is fine and expected. Never use the computer-use tools (mouse and keyboard control of his desktop). He rejected that explicitly and it is saved as a standing preference.
- Reading pages: `get_page_text`, `javascript_tool` (REPL semantics, top-level await works, return values are JSON-serialised; results sometimes come back double JSON-encoded, so decode with repeated `json.loads` or `raw_decode`).

### 3.3 Decoding a poe.ninja Path of Building link
- Short links look like `https://poe.ninja/poe2/pob/2ba0a`. The raw data is at `https://poe.ninja/poe2/pob/raw/2ba0a`: base64url text that is zlib/deflate-compressed XML. Do it inside the browser pane on the poe.ninja origin (navigate to any `poe.ninja/poe2/pob/raw/...` page first so fetches are same-origin):
```js
async function dec(code){
  const t=(await (await fetch('/poe2/pob/raw/'+code)).text()).trim();
  const b=t.replace(/-/g,'+').replace(/_/g,'/');
  const bin=Uint8Array.from(atob(b+'='.repeat((4-b.length%4)%4)),c=>c.charCodeAt(0));
  const s=new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate'));
  return await new Response(s).text();               // PoB XML
}
```
- Gem setups: `<Skill>` elements containing `<Gem nameSpec=...>`. Allocated passives: the `nodes` attribute of the active `<Spec>`; map node ids to names with `https://assets.poe.ninja/d/08418ed0823b906e.json` (`.nodes`, id lookup; `isNotable`/`isKeystone` flags). This hash can change; if it fails, find the current one from the page network requests.
- Use it to (a) get the Full build XML for the importer, (b) compare the Leveling and Budget builds against the Full one for the "Build Links" note, (c) check which passive nodes are really allocated before naming them in the Passive Tree section.

### 3.4 Producing the build JSON and the site files
1. Save the Full-build XML to a file; run `node scripts/import-build.mjs <slug>-full-endgame --file <xml>` (in the cloud copy, or in the JSON shape described below by hand). Output: `data/builds/<slug>-full-endgame.json` with `source`, `title`, `character {className, ascendancy, level}`, `slots[]` (slot, item with name/base/rarity/properties/runes/enchants/runeMods/implicits/explicits/corrupted/icon), `jewels[]` (location, item), `skills[]` (`gems[]` with name/level/quality/support).
2. Item icons: `/images/build-items/<art>.webp` (generic base art) or `/images/game-tooltips/<unique>.webp` (uniques). If an icon file does not exist on the site, add it (from poe2db). Check existing files with a directory listing.
3. Tree screenshot: the user attaches a PNG (about 2145x1224). Convert with PIL to `public/images/passive-trees/<slug>.webp` and put `::tree-image[<slug>]` first in the Passive Tree section.
4. Tooltips: see 2.3. Merge new entities into the **site's current** `data/game-tooltips.json` (do not overwrite it with an older copy, the site copy can contain entries your copy lacks, and the dev server rewrites it).
5. Add the YouTube mapping (2.6) and set `tier:` in front matter.
6. Commit the files to his PC, then verify (section 8).

### 3.5 The dev server
He runs `npm run dev`; the pane then loads `http://localhost:3000/werewolf/<slug>`. If the pane loses the connection, ask him to restart it. The dev server hot-reloads markdown and data files. A paragraph that lost its YAML indentation will crash the page with a server error (it happened with Pathfinder), so keep the exact 6-space indentation under `content: |`.

### 3.6 Git (only when he asks)
He does not want automatic commits or pushes. He has used phrases like "push it to the site" and "update the guide in the site". If it is ambiguous, install the files locally and offer the `.bat` instead of pushing. When he does ask to push, generate a `.bat` in `/mnt/user-data/outputs/` and send it, like this (the `.tmp-check` exclusion matters):
```
@echo off
cd /d D:\werewolf-site
git add -A -- . ":(exclude).tmp-check"
git status --short
git commit -m "<message>" -m "Co-Authored-By: <the model> <noreply@anthropic.com>" -m "Claude-Session: <session url if known>"
git push
echo.
echo Done. If you see an error above, send me a screenshot.
pause
```
Earlier `.bat` files (push-shaman, push-stormweaver) followed this. Follow the attribution lines your own environment tells you to use. **State of the repo at handoff:** I do not know what has been pushed since the Stormweaver push. Blood Mage, the favicon, the class tier list, the unranked move, the tree images, the FAQ, and several guides were installed locally and were not pushed by me. Run `git status` through a `.bat` log or ask him, never assume.

---

## 4. The article format

### 4.1 Front matter and skeleton
```yaml
---
title: <Ascendancy name>
image: /images/ascendancies/<slug>.png
class: <Druid|Huntress|Mercenary|Sorceress|Ranger|Witch|Monk|Warrior>
tier: <S+|S|A|B|C>
sections:
  - title: "Introduction"
    content: |
      - [Introduction](#introduction)
      - [Build Links](#build-links)
      - [Skill Gems](#skill-gems)
      - [Gear](#gear)
      - [Passive Tree](#passive-tree)

      This guide builds on the [general werewolf guide](/werewolf-general/) and only covers what is specific to the **<Name>**. If a skill, support, or mechanic here is unclear, read the general guide first.

      <intro paragraphs>
  - title: "Build Links"
    content: |
      - **[Leveling Build](<poe.ninja link>)**
      - **[Budget Build](<poe.ninja link>)**
      - **[Full Build](<poe.ninja link>)**

      <one short note: what the Leveling/Budget builds swap out vs the Full build>
  - title: "Skill Gems"
    content: |
      The setups follow the [general guide](/werewolf-general/#gem-setups). Everything below is what the **<Name>** changes.

      **<Skill>**. <why/what differs>

      ### Full Endgame Gem Setups

      These are the exact setups from the [Full build](<link>). Hover any gem to see what it does.

      ::build-gems[<slug>-full-endgame]
  - title: "Gear"
    content: |
      ::build-gear[<slug>-full-endgame]

      The rare items below are described by what they give us, because the bases change for everyone depending on their resistances, attributes, and the rest of their gear. <optional: what almost everything wants>

      **Weapon**. ...
      **Helmet**. ...
      ...
  - title: "Passive Tree"
    content: |
      ::tree-image[<slug>]

      <ascendancy first, then the rest of the tree>
---
```
Notes: the contents list is the only bulleted list besides the three build links. Oracle additionally has a "Mirror Tier Build" section and a fourth build link; the others do not. The contents list entries and section titles are always these five. Inside the YAML, `content: |` blocks are indented 6 spaces.

### 4.2 What each section contains
- **Introduction**: the standard "builds on the general guide" paragraph, then 3 to 4 paragraphs: what the ascendancy gives the werewolf and why it matters, what is special or different about this build, the damage and defence idea in plain words, and the rotation line (**"The rotation is the one from the general guide, and nothing changes in it."** unless the transcript says otherwise; Oracle added Savage Fury). It must **not open with a negative** (a weakness, a tier caveat). Do not mention the tier in the intro unless he says so (he removed "I put it in the B tier next to the Pathfinder..." from Blood Mage). Weaknesses go later where relevant, or are dropped if already explained elsewhere (for example Blood Mage's energy shield recovery is explained once, in the Belt paragraph).
- **Build Links**: three poe.ninja links (Leveling, Budget, Full) and one note on what the Leveling and Budget builds replace relative to the Full build (verify by comparing XMLs; mention only real differences, for example "Cold Mastery and Cold Penetration take the place of Vorana’s Siege, Rakiata’s Flow, and Rigwald’s Ferocity").
- **Skill Gems**: only skills that differ from the general guide's setups or that this ascendancy adds (curses, remnants, Berserk's supports, and so on), each as `**Skill**. explanation`. Link to `/werewolf-general/#...` when pointing at shared material. End with the "Full Endgame Gem Setups" box.
- **Gear**: gear box directive, the standard preface, then one short paragraph per slot (**Weapon**, **Helmet**, **Amulet**, **Body armour**, **Gloves**, **Boots**, **Rings**, **Belt**; sometimes **Attributes**). Only things that matter. No flasks or charm filler.
- **Passive Tree**: tree image first, then ascendancy nodes (what each does and why it is taken or skipped), then the main damage and defence nodes, jewels, and unusual interactions (From Nothing, Megalomaniac, Timeless Jewels, and so on).

### 4.3 Reference sentences that are approved boilerplate
- "This guide builds on the [general werewolf guide](/werewolf-general/) and only covers what is specific to the **X**. If a skill, support, or mechanic here is unclear, read the general guide first."
- "The setups follow the [general guide](/werewolf-general/#gem-setups). Everything below is what the **X** changes."
- "These are the exact setups from the [Full build](...). Hover any gem to see what it does."
- "The rare items below are described by what they give us, because the bases change for everyone depending on their resistances, attributes, and the rest of their gear."
- "The Leveling and Budget builds use the supports without lineage from the general guide, so **A** stands in for **B**. The Full build is the one the rest of this guide describes."

---

## 5. Voice and style of the articles

- **First person, conversational, matter-of-fact**, as if Jazzarus is speaking: "I take them without thinking about it", "I recommend". It is a guide in his voice, not a transcript.
- **Explain why things work**, concretely and briefly. Do not over-explain, do not lecture, do not add generic filler.
- **Name everything.** Every node, item, gem, support, rune, jewel and unique is written in **bold** by its proper name (verified on poe2db) because each one gets a tooltip. Do not describe a thing without naming it ("a node that gives X" is wrong).
- **Do not repeat the general guide.** If the general guide covers it, either skip it or link the anchor. Only what is different.
- **Length**: full, like the Oracle article. His newer videos only explain what is new, so transcripts are shorter, but the articles must not shrink to a third. He also does not want artificial lengthening. Real depth, no padding. A guide must be "one-shot-able" from a transcript.
- **Paragraph style**: medium paragraphs, no headings inside sections apart from `### Full Endgame Gem Setups`. No bullets (except contents and build links). No tables.
- **Slot description order** in Gear: Weapon, Helmet, Amulet, Body armour, Gloves, Boots, Rings, Belt (adapt as needed).
- Quotes from the video are paraphrased, never copied. Remove video chatter, swearing, "boys", jokes, calls to like or comment, "next video" talk, and the website promotion.

---

## 6. The rules (consolidated, with the history behind each)

Treat these as hard constraints. Each came from a correction.

### Punctuation and phrasing
1. **No em dashes or en dashes** anywhere in articles (also avoid them in the FAQ). Use commas, periods, colons.
2. **No "it's not X, it's Y" constructions** and similar contrast templates ("what you actually mean is X"). Rewrite as a plain statement.
3. **No bullet points** in the articles apart from the contents list and the three build links.
4. First person, no profanity, no "boys", no video narration like "I was running around without energy shield all the time" or "I tried everything, including..." beyond a single plain sentence if it is genuinely useful (the Blood Mage article keeps one: full bleeding came out weaker, even with splits).

### Content truth
5. **Only what he said or what the build data shows.** Do not add claims. If you are unsure about a game mechanic, verify on poe2db or leave it out. After the Deadeye article he said: do not add things just because they appear in poe.ninja if he did not mention them ("drifting"). Exceptions: items and nodes shown in the build data that he clearly relies on and that are needed to make the article complete (Pathfinder was allowed "good additions that make absolute sense and improve the article"; only do that when he says so, and keep them minimal).
6. **Do not mention bonded rune modifiers** when the build does not get their benefit. Bonded modifiers on gear cards are otherwise fine to show (the gear box shows them), and a rune's role can be mentioned when it is relevant.
7. Skip generic filler (for example a flasks line that just describes the flasks).
8. **Never use the randomly generated names of rare items** from poe.ninja (not replicable). Describe rares by what they give. Take unique names from the transcript and poe2db, and use poe.ninja only for clarification.
9. **Do not name rare item bases** (Polished Bracers, Sirenscale Gloves, and so on) unless the base is the point (Spiny Talisman, Unset Ring, Absent Amulet as a unique-like base he names). He said this repeatedly. When mentioning bases that vary per player (rings, for example), say they are not fixed.
10. **For uniques name only the unique**, not the base type (Silks of Veneration, not Enlightened Robe; Morior Invictus, not Grand Regalia).
11. **No video link in the article text.** The video goes only into `YouTubePlayer.tsx`.
12. **No credit lines to viewers** (the Stormweaver "thanks to X" line was removed).

### Evergreen
13. Articles must be **evergreen**: no "I crafted this", no prices or currency amounts (words like "expensive" or "cheap" are fine), no crafting instructions, no patch or league or version references, no "right now" wording. Crafting and prices change between seasons.
14. When you spot something that could age an article, **flag it to him and do not change it** unless he says so. Past event: the previous Claude flagged four evergreen issues and, in one pass, also implemented them; he reverted them all (Amazon "Her Declaration", three in Gemling, one in Shaman) and said not to implement flagged items. Flag only.

### Workflow rules
15. **Research every game name on poe2db up front.** No "I couldn't verify" gaps left for him. He wants names correct the first time (video auto-transcripts garble names: "chaon satchel" is Shavronne’s Satchel, "cat's rejuvenation" is Khatal’s Rejuvenation, "crown of ice" is Crown of Eyes, "sang women" is Sanguimancy, "mood" most likely means Mageblood but if it is unclear leave it out).
16. **Do not publish or push** without his explicit instruction. Several times he said "write it, don't publish yet" (Stormweaver, Shaman, Gemling) and later "Ok, update the guide in the site".
17. **No computer use.** Verify through the browser pane and file reads.
18. When he asks to **replace an old placeholder or bad guide, replace it wholesale** from the new material; do not patch.
19. When he reviews and gives edit instructions, apply exactly those and nothing else. Reread the file you touched, and confirm what changed in one or two sentences. Do not reword neighbouring text.
20. **Audits**: when asked to audit older articles for rule violations, produce a list for him to approve; do not change anything unasked. From the last audit (items numbered per article, RT = Ritualist, DE = Deadeye, and so on) he approved removals RT5, RT6, RT7, RT9 and DE4 only. The numbered list itself is not preserved, so if he refers to it, ask him to paste it. Anything he did not approve stays.

### Things he specifically removed or rejected (do not repeat)
- "my best werewolf so far"; the rotation walkthrough paragraph; "so I only cover what changes..." sentences; repeating general guide material; Carrion Hunger, Pain Spark, Dread Knot mentions in Shaman; "Grim Gloves" and "for the first time we need" in Chronomancer; the Raven-Touched "endgame doesn't use it" mentions in Gemling; the Enlightened Robe base mention in Disciple of Varashta; the Blood Boil unique-enemy passage in Ritualist; the Herald of Ice line in Pathfinder; Deadeye bonded modifiers and a flasks line; the Stormweaver jewel-socket paragraph; a viewer credit.
- Reasoning he approved: Stormweaver has no life to pay for Atalui’s Bloodletting; add Sine Aequo notes where the transcript has them (Sine Aequo gloves early, swap to rare gloves later because freeze buildup depends on damage); the Absent Amulet cost note.

---

## 7. The standing "approved" facts and nuances to remember

- **Rotation** (general guide): Pounce, Cross Slash, Lunar Assault, Arctic Howl, Shred, Cross Slash. The ascendancy guides never re-explain it; they say it is the general one (Oracle adds Savage Fury).
- **Lunar Blessing** needs rage, which **Eternal Rage** supplies; late game Eternal Rage moves to the **Absent Amulet** (no spirit cost). **Berserk** amplifies rage and drains life when rage is not being lost, so builds with Berserk need regeneration (Vitality supports, Tecrod’s Gaze in Morior Invictus).
- **Uhtred’s Omen** works with exactly one other support; **Uhtred’s Augury** needs exactly two other supports.
- **Mana Remnants** works from critical hits against enemies with an elemental ailment (frozen targets qualify), supported by Harmonic Remnants II and Remnant Potency I.
- **Morior Invictus** gives life regeneration, elemental resistance and spirit per filled socket; typical sockets are Soul Core of Tacati and Tecrod’s Gaze.
- **Cadigan’s Epiphany** in gloves destroys the augment sockets and creates a jewel socket.
- **Raven-Touched Shard** in the helmet lets him anoint the helmet; Zarokh’s Gift (an extra jewel socket) is the usual anoint on helmet or amulet, Battle Trance (+8 maximum rage) on Crown of Eyes.
- **Heavy Frost** and **Rakiata’s Flow** are explained in the general guide; do not re-explain.
- Gem names with lineage versions: Full builds use lineage supports (Rakiata’s Flow, Rigwald’s Ferocity, Vorana’s Siege, Vruun’s Aftermath, Paquate’s Pact, Morrigan’s Insight, Garukhan’s Resolve, Atalui’s Bloodletting); Leveling and Budget builds swap them for plain supports (Cold Penetration, Cold Mastery, Biting Frost II, and so on).
- Unique-name matching: write the unique alone and in bold (for example **Crown of Eyes**, **Shavronne’s Satchel**).

---

## 8. Verification checklist (do it before telling him it is done)

Create a task list at the start of every request that involves tool calls and mark tasks as you go; the last task is always checking the work. Check without computer use:
1. Files committed to the right device paths (the commit tool lists them).
2. Browser pane: open `http://localhost:3000/werewolf/<slug>` (request access first). Confirm headings (Introduction, Build Links, Skill Gems, Full Endgame Gem Setups, Gear, Passive Tree, then the YouTube/Twitch panel), no "Application error", the gem boxes and gear boxes render, the YouTube iframe src has the right id (`youtube-nocookie.com/embed/<id>`).
3. Tooltips: count `.gameTerm`; list bold nodes outside `.gameTerm` and not in links; only the section labels and build link texts should remain.
4. Images: `fetch` the tree image URL for status 200 and the content type; set `loading='eager'` and check `naturalWidth` (lazy images report 0 until scrolled). Check no broken `<img>`.
5. `/tier-list`: confirm the ascendancy appears in the right tier, the Unranked section is last, nothing else regressed (the heading list helps).
6. Text checks on your own draft before committing: no dashes (`[—–]`), no "it's not X, it's Y", no bullets except the allowed ones, all bold names ≤5 words exist in the catalog, no video link, no prices.
7. Reply with the result only, say that nothing was pushed.

---

## 9. Procedure for a new ascendancy article (what he will send)

He sends: the **video transcript** (a text file), the **video link** (often private or scheduled), three **poe.ninja links** (Leveling, Budget, Full Build), a **passive-tree screenshot**, and the **tier**. Sometimes he adds extra instructions for that article. He may say "write it, you know the drill".

Steps:
1. Start with one line saying what you are doing, set up the task list.
2. Read the transcript. Note what he explicitly says about the ascendancy nodes taken and skipped, the key interactions, the gear, the supports, the passive tree decisions.
3. Decode the three PoB links in the browser pane (3.3). Extract gems, gear, jewels, allocated nodes; compare Leveling/Budget to Full.
4. Look up every name on poe2db (3.2). Resolve garbled transcript names. Do not leave unverified names.
5. Re-read the general guide (anchors), one or two recent finished articles (Pathfinder or Deadeye for structure, Oracle for the gold standard), and your rule list.
6. Write the article from scratch using the skeleton (4.1). Keep to what he said plus what the build data shows. No additions.
7. Produce build JSON (importer), tooltips (merge), images (tree webp, any new icons), YouTube mapping.
8. Run the text checks (8.6). Commit files to his PC. Verify in the browser pane.
9. Report briefly. Do not push. Offer the `.bat` only if he asks to publish.

If a rule conflict or genuine ambiguity appears (for example, a transcript statement that contradicts the build data), pick the most conservative reading and tell him in one line, or leave it out and tell him.

---

## 10. Known open items and flagged discrepancies (do not change unasked; mention only if relevant)

- **Execute II vs III on Cross Slash**: the general guide's setup lists Execute III while some builds (including Blood Mage's Full build) use Execute II. Not reconciled.
- **FAQ vs general guide**: the FAQ's Savage Fury setup wording differs from the general guide.
- **Ritualist wording** about Undying Hate and From Nothing differs from how Tactician and Deadeye word the same ideas.
- The Witch class has no class-tier-list card yet (ask him).
- The favicon image is only 64x64.
- The repo may have unpushed local changes (see 3.6). The FAQ, the class tier list, the unranked move, tree images and several guides have been installed locally; ask before assuming they are live.
- Because the dev server rewrites `data/game-tooltips.json`, always start from the site's current copy.

---

## 11. History in short (so you understand the standards)

1. He first asked the previous Claude to read a shared claude.ai conversation to learn the article style (the share link needed to be made public first). The official articles are the **general guide, Oracle and Amazon**. All the other ascendancy articles that existed then were bad and were replaced one by one.
2. Corrections to official articles: Amazon critical strike is 25%; Oracle names were updated; Gemling was rewritten from the shared version (not the site's), with the Raven-Touched mentions removed.
3. Order of work afterwards: Gemling (with tooltips, gem setups and the gear box from the Late Endgame build), tooltip fixes (missing bold-name tooltips, support gems missing icons), Shaman, Stormweaver, Chronomancer, the FAQ (from a brain dump he gave, turned into Q&As; later reorderings of the "good at" paragraphs and wording of rarity and Split Personality), Disciple of Varashta, Spirit Walker, Ritualist, Witchhunter, Tactician, Deadeye, Pathfinder, the audit, the 13 tree screenshots with click-to-enlarge (centred to the same width as the gear box), the class tier list, the unranked move, Blood Mage, the favicon.
4. Notable corrections: the previous Claude once took control of his PC (he objected), reverted evergreen edits (4 reverted), invented claims in Deadeye (removed), repeated transcript wording in Blood Mage (rewritten from scratch). Those are why rules 5, 14, 17 and the "no opening with a negative" rule exist.
5. Shaman style decisions: no rotation paragraph, no "so I only cover what changes" meta-sentences, trimmed repeats of the general guide, Sine Aequo (early gloves) note, Carrion Hunger and similar nodes removed.
6. Stormweaver decisions: tier B, Atalui’s Bloodletting reason (no life to pay), no viewer credit, no jewel-sockets paragraph; "update directly on the article for the latest version" means he edits an article while working with you; always build on the **latest site version**, never an older cached copy.
7. Blood Mage specifics (his latest article): intro opens with the general guide link, the rotation line, and what the ascendancy gives (tankiness); the bleeding explanation stays short; Blasphemy and Enfeeble with Whispers of the Flesh is the unique idea; Crown of Eyes spell damage plus Mystical Rage via From Nothing; crit via Spiny Talisman and the tree; Shavronne’s Satchel needs an instant-recovery life flask; the energy shield recovery problem is explained once, in the Belt paragraph; tier B (placed next to Pathfinder and Stormweaver, above Deadeye).

---

## 12. Memory and tooling notes for the new account

- The previous account's memory files held these preferences (re-save them in the new account if memory is available; they are the same as in section 6): no computer use; never use random rare names; articles as full as Oracle despite shorter transcripts; evergreen with flag-don't-change; unique alone without base type; do not name rare bases unnecessarily; do not add things he did not say, no bonded modifier mentions when no benefit, no filler paragraphs; do not open with a negative point; gem I/II/III tooltip uses Tier I; always name game things (hover tooltips) and do not repeat the general guide; he does not run command-line steps; he wants every game name researched on poe2db up front; official finished articles are General, Oracle, Amazon.
- Tool names differ between accounts and sessions. Use capabilities: list/stage/commit files on his PC via the bridge, the built-in browser pane (navigate, run JavaScript, read page text, request site access), file read/write/edit in the container, a task list, sending files to him, a web search/fetch tool for poe2db. If a capability is missing, say what is missing and what he can attach instead.
- Artifacts: for the site content use files, not artifacts. For this kind of handoff or notes, a markdown file sent to him is right.

---

## 13. First message to send when you start

Confirm in one or two sentences that you have the context (name the guides done and what is next) and ask for the next input, or ask him what he wants to do. Do not recite this document back. If he drops a transcript with links and a screenshot, go straight to section 9.
