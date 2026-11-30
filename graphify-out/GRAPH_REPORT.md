# Graph Report - The-Long-Table  (2026-11-30)

## Corpus Check
- 251 files · ~211,265 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 25 file(s) not represented in the graph (top: .css 15, (none) 3, .bat 1)

## Summary
- 1558 nodes · 4406 edges · 63 communities (58 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c330092`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Room and Ending Browser Sweeps
- Room Server
- FakeEventSource
- Pack Lint
- Lobby Settings
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- Pack Library, Faces and Community Shelf
- useT
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Own Role Tests
- Motion
- Coverage Reporting
- Randomised Game Fuzzing
- createGame
- GameError
- Engine Tests
- Word Loading
- ref_node_assert
- Room Hosting Configuration
- Bug Report Form
- README
- Word Pack Request Form
- Verify, Icons and Playwright Loader
- Agent Instructions
- Dealing, Errors and Randomness
- Design System Overview
- Product Context
- step
- Tavern Redesign
- App Icons
- README Screenshot
- Content licence
- App Shell, Storage and Room Client
- Community Pack Files
- Security Policy
- Role Cards and Role Library
- String Board
- Room Recovery File
- attributes
- Role Balance Check
- Code of Conduct
- Invariants
- Roadmap
- Translations
- Pack Search
- Design Components
- Emblem and Game Tests
- Feature Request Form
- roles/community/README.md
- Presets
- Issue Template Links
- Icon Set
- Sound and Themes
- Pull Request Template
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 111 edges
2. `react` - 50 edges
3. `Icon()` - 47 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 39 edges
6. `step()` - 34 edges
7. `createGame()` - 31 edges
8. `CHANGELOG` - 31 edges
9. `Shell()` - 29 edges
10. `Avatar()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Icons` --references--> `BrandMark()`  [INFERRED]
  DESIGN.md → src/ui/icons/brand.jsx
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Lessons` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `onWinningSide()`  [INFERRED]
  DESIGN.md → src/core/select.js

## Import Cycles
- 2-file cycle: `src/App.jsx -> src/features/packs/Library.jsx -> src/App.jsx`
- 2-file cycle: `src/core/deal.js -> src/core/engine.js -> src/core/deal.js`

## Hyperedges (group relationships)
- **Three positioning claims** — product_secrets_server, product_three_languages, product_zero_setup [EXTRACTED 1.00]
- **Three screens of The Long Table app flow** — assets_preview_home_screen, assets_preview_clues_screen, assets_preview_word_packs_screen [EXTRACTED 1.00]
- **Community pack pipeline** — readme_community_library, src_content_words_community_readme_pack_format, src_content_words_community_readme_add_command, agents_community_pack_flow [INFERRED 0.85]
- **Change verification ladder** — standards_checks, standards_fingerprint, standards_definition_of_done, _github_pull_request_template_checklist [INFERRED 0.85]

## Communities (63 total, 5 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.10
Nodes (25): CHANGELOG, Keep a Changelog / semver, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep (+17 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.07
Nodes (52): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+44 more)

### Community 3 - "Pack Lint"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 4 - "Lobby Settings"
Cohesion: 0.18
Nodes (21): IMPOSTERS_AUTO, IMPOSTERS_RANDOM, imposterHint(), TELLTALE, HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer() (+13 more)

### Community 5 - "Style Checks"
Cohesion: 0.17
Nodes (15): sourceFiles(), classesRendered(), classesStyled(), classPrefixes(), unusedClasses(), braces(), code(), gateAt (+7 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.20
Nodes (17): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+9 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.09
Nodes (25): name, runs-on, steps, jobs, browser, tests, node, name (+17 more)

### Community 10 - "Pack Library, Faces and Community Shelf"
Cohesion: 0.15
Nodes (17): cache, files, loadCommunity(), SHARE_URL, shareLink(), Packs(), WordLanguage(), WordLanguageList() (+9 more)

### Community 11 - "useT"
Cohesion: 0.05
Nodes (75): react, playerById(), PartyHub(), PlayerList(), Scoreboard(), WinValues(), PackChip(), isOwnRole() (+67 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.16
Nodes (12): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+4 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.11
Nodes (23): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), AMBIENT, bindings() (+15 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Own Role Tests"
Cohesion: 0.29
Nodes (4): PHASE, loner, lookout, table()

### Community 17 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.16
Nodes (18): clueRound(), voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS (+10 more)

### Community 20 - "createGame"
Cohesion: 0.13
Nodes (23): createGame(), reduce(), publicState(), deepFreeze(), guard(), isStrict(), setStrict(), strict (+15 more)

### Community 22 - "Engine Tests"
Cohesion: 0.16
Nodes (21): applyAll(), resolveVote(), tally(), deals(), FIVE, one(), OURS, revealAll() (+13 more)

### Community 23 - "Word Loading"
Cohesion: 0.12
Nodes (23): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+15 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.08
Nodes (20): files(), src, SCREEN_FOR_PHASE, SCREEN_NAMES, here, MODES, here, LAYOUTS (+12 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "README"
Cohesion: 0.14
Nodes (19): Pull request template, PR checklist, 1.21.x screens and endings sweeps, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change (+11 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify, Icons and Playwright Loader"
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Agent Instructions"
Cohesion: 0.29
Nodes (7): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, Behaviour fingerprint (400 scripted games)

### Community 31 - "Dealing, Errors and Randomness"
Cohesion: 0.14
Nodes (29): dealRoles(), decoyFor(), EMPTY_HISTORY, hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord() (+21 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.09
Nodes (23): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+15 more)

### Community 34 - "step"
Cohesion: 0.18
Nodes (17): BY_ID, endingFor(), everWithImposters(), ROLE, ROLES, roleSpec(), sideOf(), SPECIAL_ROLES (+9 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.22
Nodes (9): Redesign issue workflow, 1.30.0 party hub, 1.31.0 tavern-table redesign and wood themes, Joiner's Table direction, Five wood themes (Birch, Oak, Teak, Mahogany, Walnut), index.html app shell, Vite entry src/main.jsx, Home-screen icons and manifest (+1 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Content licence"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 39 - "App Shell, Storage and Room Client"
Cohesion: 0.05
Nodes (89): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write(), hasNews() (+81 more)

### Community 40 - "Community Pack Files"
Cohesion: 0.18
Nodes (13): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, WORD_LANGUAGES, byAt (+5 more)

### Community 41 - "Security Policy"
Cohesion: 0.29
Nodes (6): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions

### Community 42 - "Role Cards and Role Library"
Cohesion: 0.07
Nodes (44): files, loadCommunityRoles(), clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL (+36 more)

### Community 43 - "String Board"
Cohesion: 0.19
Nodes (16): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+8 more)

### Community 44 - "Room Recovery File"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Role Balance Check"
Cohesion: 0.17
Nodes (9): KEYS, root, BALANCE, balanceProblems(), NAMES, ownBalanceProblems(), plainAt(), plainGames (+1 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Invariants"
Cohesion: 0.67
Nodes (3): Rule violations travel as codes, Invariants, No dependencies beyond React and Vite

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 51 - "Translations"
Cohesion: 0.08
Nodes (24): here, hintLine(), translator(), builtAtRuntime(), errorCodesInSource(), root, detectLanguage(), LanguageProvider() (+16 more)

### Community 53 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (32): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+24 more)

### Community 57 - "Emblem and Game Tests"
Cohesion: 0.20
Nodes (11): gameById(), GAMES, gamesFor(), MODES, wordGames(), channels(), contrast(), hue() (+3 more)

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 65 - "Presets"
Cohesion: 0.24
Nodes (11): DECOY, DEFAULT_CONFIG, MIN_PLAYERS, PLAIN_CREW_FLOOR, ROUNDS_UNLIMITED, closestPreset(), PRESET_KEYS, presetFor() (+3 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icon Set"
Cohesion: 0.07
Nodes (65): IconBoard(), ICONS, ICONS, Presets(), AiPrompt, COUNTS, inRound(), FirstRun() (+57 more)

### Community 69 - "Sound and Themes"
Cohesion: 0.06
Nodes (33): AppSettings(), audio(), enabled, setSoundEnabled(), SOUNDS, events, FakeAudio, made (+25 more)

### Community 75 - "Error Reporting"
Cohesion: 0.15
Nodes (23): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), described(), facts, failures (+15 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Invariants` to `Product Context`, `Custom Pack Codes`, `createGame`, `Agent Instructions`, `README`, `Release History`, `Dealing, Errors and Randomness`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Invariants`, `Dealing, Errors and Randomness`, `App Shell, Storage and Room Client`, `Word Loading`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `normaliseConfig()` connect `Dealing, Errors and Randomness` to `Presets`, `step`, `Custom Pack Codes`, `Own Role Tests`, `Invariants`, `createGame`, `Word Loading`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.06692242114236999 - nodes in this community are weakly interconnected._