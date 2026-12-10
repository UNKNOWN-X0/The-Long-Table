---
name: The Long Table
description: Phone-first party games where friends gather around a crafted tavern table, starting with Imposter.
colors:
  birch-dark-wood: "#383429"
  birch-light-wood: "#e9dfca"
  oak-dark-ground: "#191610"
  oak-dark-surface: "#29251e"
  oak-dark-raised: "#373126"
  oak-light-ground: "#eee4d1"
  oak-light-surface: "#fff5df"
  oak-light-raised: "#e7d6b7"
  teak-dark-wood: "#3d2c1c"
  teak-light-wood: "#e7ca99"
  mahogany-dark-wood: "#3a2822"
  mahogany-light-wood: "#e7c9bb"
  walnut-dark-wood: "#382b24"
  walnut-light-wood: "#ddcbb4"
  accent-dark: "#d9ac27"
  accent-light: "#7d5714"
  on-accent-dark: "#1b1309"
  on-accent-light: "#ffffff"
  crew-dark: "#55db8b"
  crew-light: "#126a3b"
  imposter-dark: "#ff8294"
  imposter-light: "#b51e3e"
typography:
  display:
    fontFamily: "Thonburi, Noto Sans Thai, IBM Plex Sans Thai, Sarabun, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Thonburi, Noto Sans Thai, IBM Plex Sans Thai, Sarabun, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Thonburi, Noto Sans Thai, IBM Plex Sans Thai, Sarabun, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Thonburi, Noto Sans Thai, IBM Plex Sans Thai, Sarabun, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Thonburi, Noto Sans Thai, IBM Plex Sans Thai, Sarabun, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  control: "8px"
  table: "2px"
  pill: "999px"
spacing:
  tap: "52px"
components:
  button-primary-dark:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.on-accent-dark}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
  button-primary-light:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.on-accent-light}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
  panel:
    backgroundColor: "{colors.oak-dark-surface}"
    rounded: "{rounded.control}"
---

# Design System: The Long Table

## Overview

**Creative North Star: “The Joiner’s Table”**

Friends gather around one rectangular wooden table, whether passing one phone or joining a room. The table itself is the Feast table chosen on 2026-11-25 (`.impeccable/mocks/table-avatars/index.html?v=a`, built as `src/ui/table/TableScene.jsx`), which replaces the earlier Joinery mock's flat plank panel: a lamplit tabletop with a thick rim; players sit along its long sides as emblem avatars; ordinary controls remain easy to read beside or below it. On a shared phone, keep the private card covered until its deliberate handoff. Preserve the mock’s English, Thai, and German layouts and its light and dark modes.

The tavern comes from the table, the warm wood palettes, and the party gathered around it. Keep the rest of the page and controls calm, legible surfaces. Do not spread plank stripes across the page or ordinary control panels. Use the exact approved table arrangement and interaction states as the source for the hub rebuild and carry its table language into every Imposter screen.

**Key Characteristics:**
- Five wood palettes, each with light and dark mode; Oak is the default.
- Each wood carries its own warm-metal accent for actions; green and red identify the two sides.
- Rectangular plank table, long-side seating, covered private card, readable controls.
- System sans typography with Thai-capable faces; 52px minimum primary tap targets.

## Colors

Each theme changes the warm wood surfaces and brings its own action accent, while green and red retain their game meanings. The complete palettes and contrast checks live in `src/ui/styles/tokens.css` and `src/ui/theme/theme.test.js`.

### Primary
- **Wood Accent** (owner, 2026-11-25: the accent follows the theme; the earlier cool blue is retired): each wood has its own warm-metal action colour that fills primary actions and marks actionable words and icons. Dark mode fills a bright metal with dark text; light mode fills the same hue deepened, with white text.

  | Wood | Dark fill | Light fill | Reads as |
  |---|---|---|---|
  | Birch | `#db9e25` | `#865a18` | honey amber |
  | Oak (default) | `#d9ac27` | `#7d5714` | brass |
  | Teak | `#e3801d` | `#884711` | burnt amber |
  | Mahogany | `#e0753f` | `#963d1a` | copper |
  | Walnut | `#c69c3a` | `#765022` | antique bronze |

  Each accent stays distinct from every wood surface and at least 25° of hue away from crew green and imposter red (the copper on Mahogany is the close call); `src/ui/theme/theme.test.js` enforces both.

### Secondary
- **Crew Green:** marks the crew side and crew outcomes.
- **Imposter Red:** marks the imposter side, danger actions, and imposter outcomes.

### Neutral
- **Wood surfaces:** Birch is pale cream, Oak is honey brown, Teak is golden brown, Mahogany is red brown, and Walnut is dark chocolate. Each uses its own warm ramp in both modes.
- **Text and lines:** warm cream text on dark wood and deep brown text on light wood; dividers and outlines use the theme’s wood line token.
- **Table:** use the selected wood palette for the plank boards, grain, and edge. Keep table text or icons contrast-safe; keep controls on their own solid surfaces.

### Named Rules
**The Accent Follows The Wood Rule.** The wood's accent marks something to tap or a current interactive state; it is never blue and never borrowed from another wood. Green and red communicate sides, never generic emphasis.

**The Table Holds The Texture Rule.** Visible plank construction belongs to the tabletop. Do not texture the page background or ordinary panels.

## Typography

**Display Font:** the platform sans stack, with Thonburi, Noto Sans Thai, IBM Plex Sans Thai, and Sarabun before Latin fallbacks, matching the approved mock.
**Body Font:** the same stack.
**Mono Font:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, only where people paste or read raw text: the pack editor's word list (so word and near miss line up) and the crash report. Never for interface copy.

**Character:** direct, friendly, and readable in a busy room. Use weight and clear size steps for hierarchy; keep names and controls horizontal and untransformed in every language.

### Hierarchy
- **Display** (800, 32px, 1.2): the main title and prominent round outcome.
- **Headline** (800, 30px, 1.15): screen and section headings.
- **Title** (700, 23px, 1.3): the table prompt and important question.
- **Body** (400, 16px, 1.5): instructions, player details, and supporting text; keep paragraphs to about 65ch.
- **Label** (650, 13px, 1.3): compact seat details, status, and utility controls.

### Named Rules
**The Name Stays Readable Rule.** Player names, room codes, and action labels stay horizontal, wrap safely, and never become texture or ornament.

## Layout

The table is the main spatial anchor. It is rectangular and wider than it is tall, with seats along the two long sides and the covered card or table state centered between them. Keep names and controls outside the plank seams. On a desktop, place the action group beside the table; on a phone, stack it below the table with the intro and primary choice still easy to reach. At narrow widths, reduce side gutters and seat widths before allowing the table or text to overflow. At wider widths, cap the experience near 1200px; the table scene grows with its column up to 760px. Below 600px the top-down table turns upright so its long sides run down the phone and twelve seats still fit at 390px without sideways scrolling. Use English, Thai, and German copy at phone and desktop widths when checking the layout.

The hub starts with the brand and a short invitation, then the shared table and its actions. Since 2026-11-25 (issue #37, owner: "why add players in game instead of at lobby") the party gathers at the hub's table: people add themselves there with an emblem before anyone picks a game, and every game starts with that party; a game's own lobby edits the same list. Library, help, news, settings, and language remain available as utility navigation without displacing the gathering area. Do not imply that anyone is seated when the party is empty.

## Elevation & Depth

The system is mostly flat. Wood colour, the table’s inlaid edge, and fine borders define surfaces; use soft shadows only to separate a tabletop from its floor or a covered card from the table. Floating menus and dialogs may use the mode’s shared shadow. Avoid card-on-card stacks, oversized glows, and hard offset shadows.

### Shadow Vocabulary
- **Floating surface** (`--shadow`): a menu or dialog lifted above the page.
- **Private card** (`--shadow-card`): separation for the covered or revealed card during handoff.
- **Control thumb** (`--shadow-thumb`): the moving thumb in a segmented control.

## Shapes

Use crisp joinery: rounded rim corners on the feast table and circular seat tokens, 8px corners on controls and panels, and pill geometry only for compact room codes or segmented-control tracks. The table edge is a full, inlaid border; seats are distinct blocks along its sides. Borders follow the wood line token. Keep focus rings visible outside every shape and never rely on colour alone for selection.

## Components

### Buttons
- **Shape:** 8px corners and at least 52px high for primary actions.
- **Primary:** the wood accent as fill with `--on-accent` text; one clear action per decision.
- **Secondary:** solid wood surface with a full theme-line border.
- **Hover / Focus / Press:** subtle colour change, visible 3px focus outline, and brief press response; state remains clear without motion.

### Panels
- **Style:** solid warm surface, full border, readable padding, and no plank texture.
- **Use:** group related choices and status; do not nest panels as page scaffolding.

### Table and Seats
Owner's choice, 2026-11-25 (issue #28): **A · Feast table** for the look, and **players pick their own emblem** for the avatar. One component draws it, `src/ui/table/TableScene.jsx`, which takes the seated people in order and a chair count and knows nothing about the rules; the hub and the local lobby use it now, and the room screens and the round reuse it.

- **Table:** a top-down tabletop, wider than it is tall, under warm lamplight: five planks with joins and butt ends, a thick rim, an inlaid edge, a soft floor shadow, and a few original props (two mugs, a candle) at the corners where they never cover a seat or text. Every wood colour comes from the theme's `--table-*` tokens.
- **Chairs:** drawn on both long sides, one always free, never fewer than six and never more than twelve, in even numbers (`chairsFor`). Seats fill alternately far side and near side, so people sit across from each other.
- **Seats:** a taken seat shows the player's emblem in a ringed circle with their name on a surface chip below it; the host wears a small crown, with "host" spoken for screen readers; a dropped room player stays seated, dimmed and labelled "away". An open seat is a dashed circle with "+" and "Open". Joining plays a short sit-down, only for a seat filled after the table first drew (not for people already seated when it loads); reduced motion removes it.
- **Lobby, game first (issue #54, 2026-11-25):** on one phone the lobby is titled with the game's name and pitch, then **Who is playing?** as a strip of emblems and names with **Edit** (the table, seat actions and add form open in place; they open by themselves while fewer than the game's minimum are seated), then **Deal**, then Game settings. This supersedes the #7 order below for one phone; rooms keep the table, since joining is the seating there.
- **Lobby (issue #7, 2026-11-25):** the table is the roster, so there is no separate player list. Tapping a taken seat selects it (a ring in the accent) and opens a bar under the table with Cancel and "Remove <name>"; in a room only the host can, and never on their own seat. Your own seat says "you" under your name. The order is table, emblem and name, then Deal, so a first game is names and one tap; "Game settings" follows with the quick-start presets first and the rest behind "Customize rules and roles".
- **Clue screen on one phone (issue #57, 2026-11-25):** the order lives in the table's "speaking" mark and the **Next: <name>** button only (the order chips stay in rooms, beside typed clues). **Time per speaker** is a segmented Off / 30 s / 60 s on the screen itself, off by default and remembered on the phone; when on, the timer card names the speaker and **Next** restarts it. Round 2's line speaks of clues said out loud, not of clues on the table.
- **Round (issue #18, 2026-11-25):** the clue screen seats everyone at the table; the speaker's emblem wears an accent ring and "speaking" under the name, a voted-out player is dimmed with the name struck through and "out". On one phone the primary button walks the turn ("Next: Nok") and becomes the vote on the last speaker.
- **This is me (issue #58):** on the room join screen, when this phone's party has people, they are offered as 52px chips with their emblems above the name field ("Or type your name"); picking one fills in the name and that person's emblem.
- **Rooms (issue #19, 2026-11-25):** the join screen has the emblem picker; the server keeps a phone's emblem unless it is taken, then gives the first free one. Each payload carries `seats` (emblems by player, and who has no open connection); a seat with no connection is dimmed and labelled "away", never removed. When the crown moves, a banner says who hosts now ("You are hosting now" on their own phone).
- **Voting (issue #56, 2026-11-25):** a tap only picks; a confirm bar under the table or list names the player ("Vote Nok out") beside Cancel, and nothing is sent until it is pressed. The same for the secret vote, for choosing who calls the word, for "nobody goes", and for a vote in a room. On one phone the show-of-hands vote is made at the table; voted-out seats cannot be picked.
- **Plate:** any text on the table sits on a plate (surface colour, fine border) in the middle, never on the grain.
- **Emblem choice (issue #52):** beside the name field the emblem is one 52px button in its colour; tapping it opens the twelve-emblem picker on its own line under the row, and picking closes it. The hub, the lobby and the room join screen share it.
- **Avatars:** twelve emblems (mug, key, flame, dice, feather, moon, anchor, leaf, star, bell, sun, fish), one per seat, drawn from Lucide (ISC, credited in `NOTICE.md`) on the shared 24px icon grid. Each owns a muted ink colour of its own; `#fff7e8` on every one meets 4.5:1, and none comes within 25° of hue of crew green or imposter red (`src/ui/icons/emblems.test.js`). On one phone, the lobby's picker offers the emblems nobody has taken; a name without a choice falls back on a stable default. Nothing about an avatar or seat changes with a role, word or vote.

### Random Wheel
Owner's choice, 2026-12-08 (issue #201): **the Lazy Susan**, a round wooden turntable on the Feast table, for the game that picks one entry from a list (issue #204). One component draws it, `src/ui/table/LazySusan.jsx`, which takes the entries, which one is selected (or none) and whether it is spinning, and knows nothing about the rules; the screen is `src/features/wheel/WheelGame.jsx`, and the picking is `src/games/wheel/core`.

- **Turntable:** a round disc in the wood's own tones: slices alternate `--table-wood` and the wood darkened toward `--table-grain` (an odd count gives the last slice a third tone so the seam still shows), with grain, a thick rim in `--table-grain`, an inlaid ring in `--table-edge`, a soft floor shadow, and a brass cap in the middle. It is clipped to a circle, so a turning square never reaches past the page. It is at most 440px, and no taller than 42% of the screen, so on a phone the result and the Spin bar stay near it.
- **Plates:** each entry's name sits on a small plate along its slice's own radius (surface colour, fine border), never on the grain. A name is cut short with an ellipsis to what its plate holds, counted in characters, and the whole name is in the list and on the result plate. Up to sixteen slices stay legible at 320px because the plate keeps its type between 16 and 18 units (about 11px at 320px, the smallest the wheel draws) and only the cut changes; no slice count falls back to numbers.
- **Emblems:** on wheels of up to ten slices, an entry that exactly matches a seated player's name puts their emblem at the hub end, before the name. The emblem follows the text's orientation, and every plate reads outward from hub to rim. The seated player's avatar appears before their full name on the result plate at any slice count.
- **Pointer:** a brass triangle at the top in `--accent` that never turns, with a dark outline so it reads on every wood. The slice it ends on is marked with an accent outline and an accent border on its plate.
- **Spin:** the pick is chosen when **Spin** is pressed or a flick is released. From wherever the disc last stopped, it turns forward four to six full laps plus the distance to a random point between 15% and 85% of the chosen slice, easing to rest with `--ease-spin` over a time scaled from `--motion-spin` (4.2s for five laps). The turn is applied only inside the `prefers-reduced-motion: no-preference` block. Under reduced motion the turntable stays still, the chosen slice is marked and the result appears at once. While it turns, the list and its buttons are off.
- **Drag:** a slow drag leaves the disc where it was released, and a quick flick spins it clockwise even under reduced motion.
- **Result plate:** under the wheel, a large plate (surface colour, fine border, the name at up to 38px, wrapping anywhere) under "The wheel picked". The region is `aria-live="polite"` and always on the page, so the pick is announced when it lands and never depends on motion or on the marked slice.
- **Picked so far** shows up to eight picks from this visit under the result plate, newest first, in full and outside the live region. **Clear** and leaving the wheel empty the history.
- **Feedback (issue #216):** With sound effects on, wooden clacks follow the seams past the pointer and a soft settle marks the result, which also gives one short buzz on supported phones, even with reduced motion.
- **Buttons:** **Spin** is the primary button in the sticky action bar, like the round's main action, off until two to sixteen entries remain, and the reason ("Add at least 2 entries to spin", "The wheel holds 16 entries at most") is text above it; after a result it reads **Spin again**. On the result plate, **Remove and spin again** takes the pick off the list and spins the rest (off, with its reason, when fewer than two would be left), and **Put everything back**, shown only after a removal, restores the list from before the first one. Editing the list by hand or **Use the party** ends that: the list is the group's again. All are at least 52px high.
- **List:** a card of rows (a 52px text field and a 52px remove button each), a live count, **Use the party** (fills from the hub's table), **Add an entry**, and a ghost **Clear the list** button when there are entries. Blank rows are ignored, an entry is cut at 40 characters, and Enter in a filled row opens the next one. A multiline paste splits at line breaks and tabs, starting at the edited row, with a hint under the list if any lines exceed the 50-row limit. Removing a row, replacing entries with the party, or clearing the list offers one inline **Undo** under the rows. It restores the previous rows, including blanks, and expires at the next edit, spin, or after about eight seconds. The status is announced politely, and the clear and undo buttons have 52px targets. The list is saved on the phone (`wheel.entries`) and read back as untrusted.
- **Rules:** a game's first-rules dialog is keyed per game (`wheel.seenRules`; Imposter keeps `imposter.seenRules`). The wheel's How to play is three steps and a line that the wheel is a fair random pick and the group decides what it means.
- **Mark:** `WheelMark` (issue #211), the turntable seen from above as solid shapes in the table mark's weight, drawn like Imposter's mark and taking the wood's accent the same way: six slices cut out of the disc, a cut ring inside the rim, a cap with its own cut ring and the pointer at the top, separated from the disc by a gap. On the first-run dialog (`animated`) the disc gives a rare small turn and settles; it is still in the game library, the pack chip and How to play, and under reduced motion. The cut-outs are at least 1.8 units on the 48 grid so they survive at 18px.

### Pack Library and Editor
- **Frame:** opened from the hub or from a lobby, the library and editor sit in the game frame (brand beside Back, rule under the top bar, centred column).
- **Findings:** the editor lists every finding about the pasted words in line order, numbered by the line as typed. Skipped lines sit on the imposter-deep tint and quote what was typed; warnings (a dropped or risky near miss) sit on `--surface-2`. Tinted rows, never a coloured side stripe. The list scrolls inside itself so Save stays in reach.

- **Write it with AI:** a row above the word box opens a sheet with a copyable prompt (topic from the pack name, words in the pack's word language, 30/50/100 entries). It is text only: no network call, no key.

- **Layout (owner, 2026-11-26):** both screens use the settings' rows and sheets. The library: the word language is a row (sheet with the three languages), then search, then the hub-style "Add a pack" card; each shelf ("Your packs", "Built in", or one list of matches while searching) is a heading over one card of pack rows (emoji column, name, word count). While searching, a row's second line says how many words matched and the first three. Tapping a pack opens a sheet with its hint line, every word and near miss, Copy, and Edit for the table's own. The editor keeps the word box, counts and findings on the page, because that is the work; "Name and icon", "Write it with AI", "Send this to anybody", "Have a code?" and a red "Delete" are rows whose sheets hold the rest. An error from sharing or loading shows inside the sheet that caused it. The word counts are sentence case, not uppercase badges.
- **Community shelf (owner, 2026-11-26):** under Built in, "From the community" lists the packs players shared (row second line: word count and "by …"). A community pack's sheet leads with **Add to my packs**, which saves an editable copy and then reads **In your packs**; Done goes quiet whenever a sheet has its own main action. Below the shelf, a hub-style card **Share a pack with everyone** opens the GitHub issue form; with no community packs in a language, the shelf heading and one line invite the first. The editor's share sheet adds **Share it with everyone**, opening the form with the code filled in.

### Game Library
- **Flow (owner, 2026-11-25, issue #51):** who is playing (the hub's table), then how (**Play on one phone** / **Play in a room**), then which game: each mode opens the library, which lists the games for that mode. Only through a mode, and shown even while Imposter is the only game. In a room, **Have a code? Join a room** sits above the games, because a guest's game was chosen by the host.
- **First rules (issue #53):** nothing covers the hub on a first visit. A game's rules show once, as a dialog over its lobby, the first time that game is opened (keyed per game, e.g. `imposter.seenRules`), and stay reachable from **How to play**.
- **Card:** the game's mark, name (Title), player range, one-line pitch, a "needs at least N" note when the party is short (one phone), then **How to play** beside the primary **Play <game>**.

### Presets
- **Row (owner, 2026-11-25, issue #55: option C):** Standard (the engine's defaults, read from them so they cannot drift), Quick, Careful, Chaos, as one segmented row that fits a 390px phone in all three languages. A table that has changed nothing is on Standard. When the settings match no preset, no chip is pressed and the line under the row reads "Yours: whatever you have set below."

### Private Card
- **Style:** a face-down card: a plain back with an inlaid frame inside the edge, no stripes. It opens only when an explicit hold completes.
- **Peek (issue #22, 2026-11-25):** on one phone the card is open only while it is held; lifting the finger, sliding off, a cancelled pointer, or backgrounding the phone covers it at once. A keyboard opens it with Enter or Space and covers it with the same key, Escape, or moving focus. Holding again looks again.
- **Handoff:** the pass screen shows the next player's emblem with the pass mark and their name. Once the card has been seen and is covered again, the button names who gets the phone next ("Covered — pass to Nok"), or starts the round after the last card.
- **State:** handoff and reveal animation never disclose the word or role before the existing privacy gate permits it; reduced motion preserves the same gate. In a room, on a phone of your own, the card stays open after the hold.

### Room-code Chip
- **Style:** tracked, tabular code with an obvious copy action; pill-shaped and large enough to tap.

### Banners and Dialogs
- **Style:** theme-surface background, complete border, concise status or action, and a visible keyboard focus path. Do not use colour as the only success or error signal.

### Settings
- **Layout (owner, 2026-11-26):** game settings are summary rows and sheets, in both lobbies. The presets stay inline at the top as the one-tap choice. Under them, each group (Words, The imposters, The round, Roles and score) is a sentence-case heading over one card of rows; the card parts the groups, so there is no hairline between them. A row shows the setting's name, what it is set to underneath in the dim colour, and a chevron; tapping it opens a sheet (`ui/primitives/Sheet.jsx`) holding that setting's own controls and a Done button. An on/off setting keeps its switch on the row, with its ⓘ tip, so it stays one tap; its second line explains the setting and does not change with the switch, and the title and switch sit at the top of the row, so toggling moves no text (#124). In both lobbies the scoreboard and the win values come after the settings. The sheet is the modal anchored to the bottom of a phone and centred on a wide screen; it closes by Done, Escape or a tap outside, and returns focus to its row. Inside sheets, word packs are a two-column grid of tiles with a tick, and roles are cards like the hub's ways to play (glyph column, name, what it does, tick). Nothing is folded away behind a "Customize" disclosure.
- **Tips (issue #82):** the ⓘ is Lucide's info ring at 18px in the dim ink, the accent while open, with a 52px touch target. Tapping it opens the explanation in place, as a tinted block under the setting's name that pushes what follows down; a second tap or Escape closes it (not a tap elsewhere, which would move the page under the finger). Option lines sit on one two-column grid. Never a floating bubble: a card's edge or a sheet's top cut those off.
- **Presets (owner, 2026-11-26, issue #83):** "How do you want to play?" is four cards, two by two, in the hub's card colours: a Lucide icon (armchair Standard, zap Quick, brain Careful, tornado Chaos), the name, one line of what that evening is like, and the tick; the chosen card has the accent border. The full sentence of what the chosen preset sets sits under the cards. A full-width "Your own rules" card is always there (#124): dashed and quiet while a preset is chosen ("Change any setting below to make your own"), ticked once the settings match no preset, naming the nearest preset and how many settings changed. It is always there so switching a setting never adds a card above the settings and moves them.
- **Settings for this phone (owner, 2026-11-27, issue #129):** one top-bar button (a gear with the current language's short name, e.g. ⚙ EN) opens one bottom sheet, Settings, with three sections: **Display** (Appearance as three cards, System, Light, Dark, each a small page preview in that mode; Wood as five tiles showing that wood's plank and accent, every preview painted by the real tokens through its own `data-theme` and `data-mode`), **Sound** (the Sound effects switch), and **Language** (rows with flag, own name, its name in the current language, tick; choosing one switches at once and the sheet stays open). It replaced the separate display and language buttons (#84) and freed the bar: the hub's top bar is one row from 320px. All of it is per phone, never a game setting.
- **How to play (owner, 2026-11-26, issue #85):** two screens. The hub's footer link opens **How it works** (`howto`): four steps of an evening (seat everyone, choose how to play, pick a game, make the words yours), then **The games** as hub-style cards that each open that game's rules, then **Playing in a room** (what a room needs). A game's card opens its own **How to play** (`rules:<game>`); Imposter's is its four steps, **The roles** as a card of rows, and **Playing well** as a sentence-case section. Steps are a card each (`RuleSteps`): a Lucide icon in its own column, a numbered title, what happens. The first-run dialog uses the same steps.
- **Role library (owner, 2026-11-30, issues #135, #152):** the Roles row opens a sheet that is the role library, built like the pack library: the role tip as a hint, a "Built in" heading, and one card of rows (glyph column, name, "side · On/Off"). Tapping a row swaps the list for that role's detail in the same sheet, never a second sheet on top: a Back button, the glyph and name, its tip, four labelled facts (side, what their card shows, how they win, points) read from the role's card, and an "In this game" switch row. Blind mode keeps every switch off and says so.
- **Your own roles (owner, 2026-11-30, issue #153):** the role library adds a "Your roles" shelf (a role's emoji in the glyph column), a hub-style "Write a role" card and a quiet "Have a code?" button. Writing a role swaps in an editor in the same sheet: the name, then its face picked with the shared face picker (`FacePicker`: fifteen emoji, then fifteen Lucide icons on the accent colour, five across at any width so each is three full rows, 52px tiles that shrink to 44px on a 320px phone; picking one clears the other), an optional line for their card, then Side and Their card shows as option lists and, for a role that plays alone, Points as number tiles; a crew or imposters role gets "Extra points when their side wins" tiles instead (Off, +1, +2, +3). Its one filled button is "Check balance and save"; a role that would tip the game is not saved, and a red banner lists why. An own role's detail adds Send this to anybody, Edit and a red Delete as rows. The Roles sheet's Done is quiet, since its views have their own main action. A "From the community" shelf follows "Your roles" (rows add "by …"); a community role can be switched on as it is, or added to Your roles as the table's own copy. An own role's detail also links "Share it with everyone" to the Share a role form. On the card, a table's own role shows its emoji, "You are the {name}", the banners for the blocks it uses, and its line.
- **What a win is worth, with roles (owner, 2026-11-30):** under the plain endings (ranked, the top one gold), a small dim "Roles in this game" heading lists each role switched on, in the order switched on: its face, how it scores ("Jester, voted out", "Sidekick, when the imposters win", "Turncoat, with the side they end on") and what that pays (its own points, or "as the imposters"). Role rows are not ranked, so none is gold. A role that is not in the game is not listed.
- **Pack faces (owner, 2026-11-30):** a pack's "Name and icon" sheet uses the same face picker as roles: fifteen emoji, then fifteen topic icons (house, utensils, music, clapperboard, plane, dog, cat, book, gamepad, coffee, globe, briefcase, trophy, shirt, palette). A pack with an icon shows it, in the accent colour, wherever its emoji would be: library rows, the pack sheet's title, the lobby's chips and the chip on a card.
- **The lobby's word pack chips (owner, 2026-11-30):** built-in packs are a two-column grid of tiles (face, name, tick). A pack the table wrote spans the whole row, below them, as one tile with a 40px pencil joined on its right (same rounded corners; dashed gold with its pack when chosen). Beside a pencil, half a phone's width is too little for a name and its tick. An 18+ badge sits inside the name and wraps under it.
- **Packs for adults (owner, 2026-11-29, issue #141):** a community pack with `"adult": true` keeps its place on the shelf and carries an **18+** tag after its name, on its row and in its sheet's hint line: the ordinary `.tag` pill on the imposter-deep tint with Imposter Red text. It is a badge, never a filter; nothing is hidden. A table's own copy keeps it (#149): the same tag shows on its row under "Your packs" and on its chip in the lobby's word packs.
- **Word packs are for word games (owner, 2026-11-26, issue #86):** a game in the catalog sets `words: true` when it plays with word packs. The pack library says so under its title ("For games played with words:" and a chip per game, its mark and name); a game card that uses packs carries a "Uses word packs" tag; the hub's packs section names those games, and it and the footer link disappear if no game uses words. Game marks come from one place, `src/games/marks.jsx`.

### Labels
- **Sentence case (issue #101):** no label is set in capitals. `.eyebrow` (a label over something, as in "Pass the phone to", "The word was", "Room code") is 14px, bold, in the dim ink; tags, the round's stepper, a clue's speaker and the clue table's header are sentence case too, and the strings are written that way. The role name on a revealed card stays the loudest line in large sentence-case type. The one exception is the room-code input, which stays in capitals because codes are typed that way.

### Choices
- **Rows and tiles (owner, 2026-11-26, issue #97):** there is no sliding pill. A choice that means something (Imposter sees, Imposter knows, word language) is a card of rows (`OptionList`): name, what it does underneath, and a tick, the chosen row's name in the accent; since each row explains itself, its ⓘ keeps only the lead line. A number (imposters, rounds, the AI word count, the clue timer) is a row of square tiles (`NumberTiles`) in the card colours, the chosen one bordered in the accent with a small tick. An option locked by blind mode stays visible, dimmed, its line saying why. On/off is the switch (`OnOff`).

### Icons
- **Set (owner, 2026-11-25, issue #39):** interface icons are Lucide drawings (ISC, `NOTICE.md`) on a 24px grid at a 1.8 stroke with round caps, painted in `currentColor`; single-point dots are drawn at 2.4 to 2.6 so they read. Each keeps one motion behind `anim`, and reduced motion stops it. Since issue #87 every interface icon is Lucide, the jester (`drama`), the blind card (`file-question`) and the card back (`gallery-horizontal-end`) included; only the two marks in `brand.jsx` are the project's own. A new icon is a Lucide drawing copied at 0.460.0.
- **Marks (owner, 2026-11-26, issue #62):** The Long Table's mark (`BrandMark`) is the table seen from its head, running away from you, with its front edge and legs showing and solid chairs down both sides drawn in the same perspective, shrinking toward the far end; it is still, and it is the app icon, the browser tab and the top-bar home link. The app icon is walnut `#422617` on oak `#e0b580` (OKLCH 30% 0.05 48 on 80% 0.085 72, contrast 7.3:1), the owner's pick from three wood pairs; in the app the mark takes the wood's accent like any other icon. Imposter's mark (`ImposterMark`, owner's pick B in issue #98) is a disguise of a fedora over square spectacles, solid shapes in the table mark's weight with the hat band and a lens glint cut out; the eyes behind the lenses blink. It appears in the game library, How it works, the pack library chip, its first-run rules and its resume screen. The Random Wheel's mark (`WheelMark`, owner's ask 2026-12-09, issue #211) is the Lazy Susan seen from above: a solid disc cut into six slices by thin radial gaps, a cut ring just inside the rim, a solid cap with a cut ring round it, and the brass pointer at the top as a separate solid triangle with a small cut gap between it and the disc; the disc now and then gives one small turn and settles, and the pointer never moves. It appears in the game library, How it works, the pack library chip, its first-run rules and How to play. A new game brings its own mark to the library; the hub mark never changes per game.

### Navigation
- **Style:** utility actions stay secondary to the table and primary party actions. On phones they wrap or stack without clipping; do not reinstate the permanent noticeboard rail.

### Motion

Motion explains a change; it never carries meaning on its own. Every animation sits inside one `@media (prefers-reduced-motion: no-preference)` block, and `src/ui/styles/styles.test.js` fails the build if one does not, or if anything drawn on by an animation would be left invisible without it. With reduced motion the game is completely still and every state still reads.

#### Vocabulary (tokens in `tokens.css`)
- **Press** `--motion-press` 80ms, `--ease-standard`: everything you tap sinks 1px (buttons, rows, cards, tiles, chips, pickers), one rule in `styles/interaction.css`, loaded last (#108).
- **State** `--motion-state` 150ms, `--ease-standard`: selection rings, toggles, focus, picker choices, and the tick filling (#108).
- **Enter** `--motion-enter` 320ms, `--ease-emphasis`: a panel, banner or seat arriving (a player sitting down at the table).
- **Reveal** `--motion-reveal` 450ms: the private card turning over, only after the hold completes.
- **Exit** `--motion-exit` 200ms, `--ease-standard`: a sheet sliding back down, its dim fading, an ⓘ explanation folding away (#108).
- **Beat** `--motion-beat` 600ms: the pause before the verdict lands (#109).
- **Celebration** `--motion-celebration` 700ms and **Confetti** `--motion-confetti` 1500ms, `--ease-celebration`: the game-over screen only.

#### Where it is used
- **Table:** a seat fills with a short sit-down (Enter); the speaking ring and the selected seat change with State. No lamplight flicker.
- **Private card:** the hold ring fills while held; the face turns in (Reveal) only once the hold completes and covers at once on release, with no exit animation that could leave the word on screen.
- **Icons:** each icon has one motion behind `anim` (the hand waves, the bell swings, the eyes blink), used where it says something; never looping decoration elsewhere.
- **Round:** the verdict and the game-over card enter; the winners' confetti plays once.
- Transform and opacity only, so nothing shifts the layout; focus stays where it was while anything moves.

#### The plan (owner, 2026-11-26, issue #103)
Agreed after a measured walk-through of a whole evening on one phone and in a room. The owner chose: these rules, fixes before motion, and keeping three steps to see a card (tap "I'm holding it", hold to look, tap "Covered").

- **Rules.** Motion explains and never makes a tap wait. Calm screens are still: nothing loops on a screen people read, and loops are kept for waiting on someone. Big moments (the reveal, the verdict, a win) get one beat; settings, sheets and lists get only the standard enter and press. One family: every tappable thing presses the same way, every sheet and panel enters and leaves the same way, every selection changes the same way. Reduced motion means none, and anything shown only by motion is also announced. Only `transform` and `opacity` move; nothing flashes more than three times a second.
- **Tokens to add.** `--motion-exit` 200ms (a sheet, tip or card leaving, `--ease-standard`) and `--motion-beat` 600ms (the pause before the verdict lands). No hard-coded times.
- **Moments.** The deal: cards slide to each seat in turn (Enter, 40ms stagger). Passing the phone: the next player's seat lights (State). A clue turn: the speaking ring moves to the next seat (Enter). The vote: the chosen seat lifts, the others dim (State). The verdict: the seat lights, a Beat, the card turns and stamps the side (Reveal), skippable by a tap. A win: the winning seats rise, confetti once (Celebration).
- **Layout this rests on.** Every phase opens at the top with focus on its heading; the round's main action is pinned within reach while the table is drawn smaller; a room's top bar stays on one row; the clue timer lives in the round's settings, not the clues screen.
- **Done:** every phase opens at the top with focus on its heading (#104, `src/modes/usePhaseStart.js`). The round's main action sits in a sticky bar at the bottom of the screen (`ActionBar`: clues, the vote, a room's Deal and the clue box), and the table is drawn at 280px upright during a round (`ts-round`), so the button starts on screen at 390×844 and 375×667 (#105). During a round a room's code is a compact chip on the progress line (code and copy icon), so the top bar keeps to one row, 65px, from 320px up in every language (#106). The verdict's beat: when the table votes somebody out, their emblem is held up with "The table chose …" for one Beat, then the answer stamps in; a tap skips it, and there is none under reduced motion, for a tie, or for a called word (#109). Code that waits on a token reads it with `motionMs()` (`src/ui/motionMs.js`), which understands both `ms` and the minifier's `s`. Passing the phone shows everyone's emblem in order above the pass card (`DealStrip`): the next lifted and ringed, those done dimmed with a tick, dealt in one by one on the first hand-over; during the clues one speaking ring glides from seat to seat by transform (#110). On the end screen the winning side's rows rise once, one after another, and the rest dim to 55% (`onWinningSide` in `core/select.js`; the jester alone when the jester wins); the confetti still plays once (#111). Time per speaker is a row in The round group of the one-phone lobby, and its clock rides in the action bar as one row (who is speaking, the time, Pause, Reset) only when it is on (#107).
- **Status (2026-11-26):** all eight follow-ups are done.
- **Follow-ups, in order:** #104 phases open at the top, #105 the main action in reach, #106 a room's top bar on one row, #107 the clue timer into settings, #108 one motion family, #109 the verdict's beat, #110 the deal and the turn, #111 the win.

### Sound
- **Owner, 2026-11-26, issue #118:** off until somebody turns it on, per phone, with the "Sound effects" switch in the Settings sheet's Sound section (#129). Sounds are made with the Web Audio API (`src/ui/sound/`), so there are no sound files to license or download.
- **Moments:** the deal (a few swishes), the card turning (a flick and a tap, the same for every role so a sound never tells one), the vote's knock as the verdict begins, the verdict's stamp when the answer lands, the win (a rising chord), the clue turn passing (a soft tick), and the timer's last five seconds and its end. No taps on buttons; nothing loops; each phone in a room plays its own.
- Every sound also fires a `sound` event on `window`, which the screen sweep uses to check the moments without hearing them.

## Do's and Don'ts

- **Do** use the feast table scene (owner's choice, 2026-11-25) for the table, long-side seats and emblem avatars, with the covered private card and actions beside or below it.
- **Do** keep the table as the one strongly textured surface; use wood tones without page-wide stripes.
- **Do** keep controls, player names, status text, and the wood itself distinct at every mode and language.
- **Do** respect 52px touch targets, visible keyboard focus, and `prefers-reduced-motion`.
- **Don't** use the superseded Neighborhood Noticeboard hierarchy or its separate hub/game styles.
- **Don't** add decoration, texture, or motion that lowers contrast or implies a state that is not true.
