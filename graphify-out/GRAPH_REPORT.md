# Graph Report - The-Long-Table  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1437 nodes · 4139 edges · 60 communities (58 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b38467a7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Room and Ending Browser Sweeps
- Room Server
- Room Client
- String and Source Checks
- Community Pack Files
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- Pack Library and Adult Badge
- String Checks
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- useT
- Role Cards
- Coverage Reporting
- Randomised Game Fuzzing
- createGame
- Themes and String Checks
- Game Reducer and Test Harness
- Word Loading
- ref_node_assert
- Room Hosting Configuration
- Bug Report Form
- Project Standards
- Word Pack Request Form
- Verify, Icons and Playwright Loader
- Content licence
- Dealing, Errors and Scoring
- Design System Overview
- Product Context
- Public State and Round Outcomes
- Tavern Redesign
- App Icons
- README Screenshot
- Product Principles
- Pack Sharing
- Special Roles
- Security Policy
- Lobby Settings
- Role Balance Check
- Rules and Presets
- Phase Routing
- Pack Search
- Code of Conduct
- ref_node_fs
- Roadmap
- Motion
- App Shell, Strings and What's New
- Design Components
- Sound Engine Tests
- Feature Request Form
- Issue Template Links
- Icons and Lobby Parts
- Pull Request Template
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 111 edges
2. `react` - 50 edges
3. `Icon()` - 45 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 37 edges
6. `step()` - 33 edges
7. `CHANGELOG` - 31 edges
8. `Shell()` - 29 edges
9. `createGame()` - 29 edges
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

## Communities (60 total, 2 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.14
Nodes (18): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+10 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.06
Nodes (61): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+53 more)

### Community 2 - "Room Client"
Cohesion: 0.13
Nodes (18): note(), api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom() (+10 more)

### Community 3 - "String and Source Checks"
Cohesion: 0.29
Nodes (10): AMBIENT, bindings(), NOT_SOURCE, sourceFiles(), stripNonCode(), unresolvedNames(), classesRendered(), classesStyled() (+2 more)

### Community 4 - "Community Pack Files"
Cohesion: 0.18
Nodes (13): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, PACK_LIMITS, byAt (+5 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.22
Nodes (17): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+9 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.09
Nodes (25): name, runs-on, steps, jobs, browser, tests, node, name (+17 more)

### Community 10 - "Pack Library and Adult Badge"
Cohesion: 0.27
Nodes (10): loadCommunity(), WORD_LANGUAGES, Packs(), WordLanguage(), WordLanguageList(), AdultBadge(), Marked(), PackLibrary() (+2 more)

### Community 11 - "String Checks"
Cohesion: 0.20
Nodes (14): compareAll(), compareKey(), placeholdersIn(), placeholderTrouble(), readsAsUntranslated(), answers(), askedKeys(), BUILT_AT_RUNTIME (+6 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.11
Nodes (18): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+10 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.15
Nodes (16): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), cssFilesIn(), parseStrictly() (+8 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "useT"
Cohesion: 0.05
Nodes (122): react, MAX_PLAYERS, nameProblem(), describe(), keepQuiet(), PartyHub(), GameLibrary(), EndGameButton() (+114 more)

### Community 17 - "Role Cards"
Cohesion: 0.21
Nodes (9): cardProblems(), isPoints(), KEYS, MAX_ROLE_POINTS, REVEALS, SIDES, builtAtRuntime(), errorCodesInSource() (+1 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.16
Nodes (15): fail(), GameError, chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS (+7 more)

### Community 20 - "createGame"
Cohesion: 0.15
Nodes (18): createGame(), buildPublicState(), publicState(), deepFreeze(), guard(), isStrict(), setStrict(), strict (+10 more)

### Community 21 - "Themes and String Checks"
Cohesion: 0.14
Nodes (19): read(), systemMode(), ThemeContext, ThemeProvider(), ALL, contrast(), css, here (+11 more)

### Community 22 - "Game Reducer and Test Harness"
Cohesion: 0.15
Nodes (19): applyAll(), reduce(), clueRound(), deals(), FIVE, one(), OURS, revealAll() (+11 more)

### Community 23 - "Word Loading"
Cohesion: 0.12
Nodes (22): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+14 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.29
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "Project Standards"
Cohesion: 0.17
Nodes (15): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.x screens and endings sweeps, Checks, Code, Rules live in src/core, pure (+7 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify, Icons and Playwright Loader"
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Content licence"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 31 - "Dealing, Errors and Scoring"
Cohesion: 0.15
Nodes (22): dealRoles(), decoyFor(), EMPTY_HISTORY, hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord() (+14 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "Public State and Round Outcomes"
Cohesion: 0.23
Nodes (19): advanceAfterVerdict(), finish(), resolveOutcome(), resolveVote(), step(), tally(), endingFor(), roleSpec() (+11 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.12
Nodes (16): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, Redesign issue workflow, 1.23.0 reload keeps the round, verify and CI, 1.30.0 party hub (+8 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Product Principles"
Cohesion: 0.13
Nodes (16): 1.24.0 rooms survive restart, rate limits, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide, One site, shared table, many games (+8 more)

### Community 39 - "Pack Sharing"
Cohesion: 0.22
Nodes (5): cache, files, SHARE_URL, shareLink(), EMOJI

### Community 40 - "Special Roles"
Cohesion: 0.28
Nodes (3): BY_ID, ROLE, SPECIAL_ROLES

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "Lobby Settings"
Cohesion: 0.09
Nodes (35): DECOY, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, Roles(), imposterHint(), TELLTALE, HowMany(), WhatTheySee() (+27 more)

### Community 43 - "Role Balance Check"
Cohesion: 0.18
Nodes (9): mulberry32(), randomSeed(), shuffle(), BALANCE, balanceProblems(), NAMES, plainAt(), plainGames (+1 more)

### Community 44 - "Rules and Presets"
Cohesion: 0.17
Nodes (19): winsWithImposters(), autoImposterCount(), DEFAULT_CONFIG, MAX_NAME, maxImpostersFor(), MIN_PLAYERS, normaliseConfig(), PLAIN_CREW_FLOOR (+11 more)

### Community 45 - "Phase Routing"
Cohesion: 0.43
Nodes (6): renderPhase(), SCREEN_FOR_PHASE, SCREEN_NAMES, screenFor(), here, MODES

### Community 46 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "ref_node_fs"
Cohesion: 0.12
Nodes (8): here, contents, plist, root, args, file, here, { lines, text, hash }

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 51 - "App Shell, Strings and What's New"
Cohesion: 0.05
Nodes (57): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write(), hasNews() (+49 more)

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (32): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+24 more)

### Community 56 - "Sound Engine Tests"
Cohesion: 0.24
Nodes (5): events, FakeAudio, made, node(), param()

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icons and Lobby Parts"
Cohesion: 0.07
Nodes (62): IconBoard(), ICONS, ICONS, Presets(), AiPrompt, COUNTS, FirstRun(), HowItWorks() (+54 more)

### Community 75 - "Error Reporting"
Cohesion: 0.15
Nodes (23): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), described(), facts, failures (+15 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 465 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Project Standards` to `Product Context`, `Tavern Redesign`, `Custom Pack Codes`, `Security Policy`, `Rules and Presets`, `createGame`, `Release History`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Public State and Round Outcomes`, `App Shell, Strings and What's New`, `Word Loading`, `Project Standards`, `Dealing, Errors and Scoring`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `normaliseConfig()` connect `Rules and Presets` to `Public State and Round Outcomes`, `Custom Pack Codes`, `createGame`, `Word Loading`, `Project Standards`, `Dealing, Errors and Scoring`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.055246913580246915 - nodes in this community are weakly interconnected._