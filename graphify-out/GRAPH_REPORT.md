# Graph Report - The-Long-Table  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1428 nodes · 4127 edges · 64 communities (61 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c0ad376`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Pack Library and Search
- Room Server
- Room Client
- String and Source Checks
- Room and Ending Browser Sweeps
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- ref_node_test
- Community Pack Files
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- useT
- Local Game Storage
- Coverage Reporting
- Randomised Game Fuzzing
- reduce
- Themes and String Checks
- Dealing and Engine Tests
- Word Loading
- String Board
- Room Hosting Configuration
- Bug Report Form
- Project Standards
- Word Pack Request Form
- ref_node_fs
- Agent Instructions
- Dealing Roles and Words
- Design System Overview
- Product Context
- Public State and Round Outcomes
- Tavern Redesign
- App Icons
- README Screenshot
- Product Principles
- Room Recovery File
- Content licence
- Security Policy
- Lobby Settings
- Role Balance Check
- Imposter Count Rules
- Motion
- Pack Editor and Sharing
- Code of Conduct
- Behaviour Fingerprint
- Roadmap
- Presets
- What's New
- Pack Lint
- Role Cards
- Design Components
- GameError
- Sound Engine Tests
- Feature Request Form
- Scoring, Errors and Randomness
- Issue Template Links
- Icons and Lobby Parts
- Pull Request Template
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 109 edges
2. `react` - 49 edges
3. `Icon()` - 45 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 37 edges
6. `step()` - 33 edges
7. `CHANGELOG` - 31 edges
8. `createGame()` - 29 edges
9. `Shell()` - 29 edges
10. `Avatar()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Invariants` --references--> `normaliseConfig()`  [INFERRED]
  STANDARDS.md → src/core/rules.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `onWinningSide()`  [INFERRED]
  DESIGN.md → src/core/select.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `motionMs()`  [INFERRED]
  DESIGN.md → src/ui/motionMs.js
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js

## Import Cycles
- 2-file cycle: `src/App.jsx -> src/features/packs/Library.jsx -> src/App.jsx`
- 2-file cycle: `src/core/deal.js -> src/core/engine.js -> src/core/deal.js`

## Hyperedges (group relationships)
- **Three positioning claims** — product_secrets_server, product_three_languages, product_zero_setup [EXTRACTED 1.00]
- **Three screens of The Long Table app flow** — assets_preview_home_screen, assets_preview_clues_screen, assets_preview_word_packs_screen [EXTRACTED 1.00]
- **Community pack pipeline** — readme_community_library, src_content_words_community_readme_pack_format, src_content_words_community_readme_add_command, agents_community_pack_flow [INFERRED 0.85]
- **Change verification ladder** — standards_checks, standards_fingerprint, standards_definition_of_done, _github_pull_request_template_checklist [INFERRED 0.85]

## Communities (64 total, 3 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.15
Nodes (17): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+9 more)

### Community 0 - "Pack Library and Search"
Cohesion: 0.17
Nodes (13): SHARE_URL, AdultBadge(), Marked(), PackLibrary(), PackSheet(), rowLine(), filterPack(), matchAt() (+5 more)

### Community 1 - "Room Server"
Cohesion: 0.08
Nodes (49): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+41 more)

### Community 2 - "Room Client"
Cohesion: 0.14
Nodes (18): api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom(), loadSession() (+10 more)

### Community 3 - "String and Source Checks"
Cohesion: 0.18
Nodes (15): builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE, sourceFiles(), stripNonCode() (+7 more)

### Community 4 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.22
Nodes (15): buildPack(), clean(), CODE_VERSION, hasAWord(), isCustomPackId(), makePackId(), migratePack(), PACK_LIMITS (+7 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.09
Nodes (25): name, runs-on, steps, jobs, browser, tests, node, name (+17 more)

### Community 10 - "ref_node_test"
Cohesion: 0.11
Nodes (13): hintLine(), translator(), FALLBACK_LANG, inFlight, LANGUAGES, LOADERS, STRINGS, stringsReady() (+5 more)

### Community 11 - "Community Pack Files"
Cohesion: 0.15
Nodes (15): cache, files, loadCommunity(), clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS (+7 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.11
Nodes (18): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+10 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.13
Nodes (18): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), answers(), isBuiltAtRuntime() (+10 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "useT"
Cohesion: 0.07
Nodes (84): react, MIN_PLAYERS, playerById(), EndGameButton(), PlayerList(), Scoreboard(), WinValues(), Settings() (+76 more)

### Community 17 - "Local Game Storage"
Cohesion: 0.11
Nodes (37): MAX_PLAYERS, nameProblem(), LocalGame(), Resume(), clearGame(), CLUE_TIMER_KEY, CONFIG_KEY, GAME_KEY (+29 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.17
Nodes (17): clueRound(), voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS (+9 more)

### Community 20 - "reduce"
Cohesion: 0.17
Nodes (15): createGame(), reduce(), deepFreeze(), guard(), isStrict(), setStrict(), strict, table() (+7 more)

### Community 21 - "Themes and String Checks"
Cohesion: 0.14
Nodes (19): read(), systemMode(), ThemeContext, ThemeProvider(), ALL, contrast(), css, here (+11 more)

### Community 22 - "Dealing and Engine Tests"
Cohesion: 0.21
Nodes (13): EMPTY_HISTORY, applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds() (+5 more)

### Community 23 - "Word Loading"
Cohesion: 0.13
Nodes (20): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), DEFAULT_WORD_LANG (+12 more)

### Community 24 - "String Board"
Cohesion: 0.21
Nodes (15): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+7 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "Project Standards"
Cohesion: 0.15
Nodes (16): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.0 error screen and safe reports, Checks, Code, Rules live in src/core, pure (+8 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "ref_node_fs"
Cohesion: 0.06
Nodes (23): loadPlaywright(), root, SHARED, here, contents, plist, root, args (+15 more)

### Community 30 - "Agent Instructions"
Cohesion: 0.29
Nodes (7): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, Behaviour fingerprint (400 scripted games)

### Community 31 - "Dealing Roles and Words"
Cohesion: 0.25
Nodes (14): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+6 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "Public State and Round Outcomes"
Cohesion: 0.18
Nodes (22): advanceAfterVerdict(), finish(), resolveOutcome(), resolveVote(), tally(), PHASE, BY_ID, endingFor() (+14 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.22
Nodes (9): Redesign issue workflow, 1.30.0 party hub, 1.31.0 tavern-table redesign and wood themes, Joiner's Table direction, Five wood themes (Birch, Oak, Teak, Mahogany, Walnut), index.html app shell, Vite entry src/main.jsx, Home-screen icons and manifest (+1 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Product Principles"
Cohesion: 0.13
Nodes (16): 1.24.0 rooms survive restart, rate limits, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide, One site, shared table, many games (+8 more)

### Community 39 - "Room Recovery File"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 40 - "Content licence"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "Lobby Settings"
Cohesion: 0.10
Nodes (34): WORD_LANGUAGES, Roles(), imposterHint(), HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer(), Rounds() (+26 more)

### Community 43 - "Role Balance Check"
Cohesion: 0.18
Nodes (9): mulberry32(), randomSeed(), shuffle(), BALANCE, balanceProblems(), NAMES, plainAt(), plainGames (+1 more)

### Community 44 - "Imposter Count Rules"
Cohesion: 0.18
Nodes (15): act(), here, post(), autoImposterCount(), DECOY, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, MAX_NAME (+7 more)

### Community 45 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 46 - "Pack Editor and Sharing"
Cohesion: 0.28
Nodes (11): shareLink(), decodePack(), encodePack(), fromBase64(), toBase64(), toText(), AiPrompt, COUNTS (+3 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Behaviour Fingerprint"
Cohesion: 0.29
Nodes (10): wordsReady(), buildPublicState(), publicState(), behaviour(), bySeat(), games(), NAMES, scripted() (+2 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Presets"
Cohesion: 0.35
Nodes (9): DEFAULT_CONFIG, closestPreset(), PRESET_KEYS, presetFor(), PRESETS, same(), TABLE, ICONS (+1 more)

### Community 51 - "What's New"
Cohesion: 0.38
Nodes (7): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog()

### Community 52 - "Pack Lint"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 53 - "Role Cards"
Cohesion: 0.36
Nodes (6): cardProblems(), isPoints(), KEYS, MAX_ROLE_POINTS, REVEALS, SIDES

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (31): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+23 more)

### Community 56 - "Sound Engine Tests"
Cohesion: 0.24
Nodes (5): events, FakeAudio, made, node(), param()

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 65 - "Scoring, Errors and Randomness"
Cohesion: 0.36
Nodes (7): MAX_WIN_POINTS, paysTheEliminated(), pointsFor(), ROLE_POINTS, WIN_POINTS, WIN_REASONS, here

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icons and Lobby Parts"
Cohesion: 0.05
Nodes (86): Icons, App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write() (+78 more)

### Community 75 - "Error Reporting"
Cohesion: 0.11
Nodes (32): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), describe(), described(), facts (+24 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 468 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Project Standards` to `Product Context`, `Custom Pack Codes`, `Security Policy`, `Behaviour Fingerprint`, `Agent Instructions`, `Dealing Roles and Words`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.07759562841530054 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useT` to `Pack Library and Search`, `Room Client`, `Icons and Lobby Parts`, `Build Dependencies`, `Lobby Settings`, `Error Reporting`, `Pack Editor and Sharing`, `Local Game Storage`, `What's New`, `Themes and String Checks`, `String Board`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Room Client` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Public State and Round Outcomes`, `Project Standards`, `Dealing Roles and Words`, `Word Loading`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._