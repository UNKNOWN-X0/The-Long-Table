# Graph Report - The-Long-Table  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1644 nodes · 4469 edges · 76 communities (73 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `43be50e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Room and Ending Browser Sweeps
- Room Server
- Room Client and Its Fake Stream
- Pack Lint
- App Shell and Routing
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- Role Library and Sharing
- Clue, Vote and Call Screens
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Public State and Strict Checks
- Motion
- Coverage Reporting
- Randomised Game Fuzzing
- createGame
- Dependency Review Workflow
- Engine Tests
- Word Loading
- ref_node_assert
- Room Hosting Configuration
- Bug Report Form
- README
- Word Pack Request Form
- Verify, Icons and Playwright Loader
- Agent Instructions
- Dealing
- Design System Overview
- Product Context
- Votes, Outcomes and Scoring
- Tavern Redesign
- App Icons
- README Screenshot
- Content licence
- Saved Games and Names
- CodeQL Workflow
- Security Policy
- Role Cards
- String Board
- Room Recovery File
- attributes
- Role Balance Check
- Code of Conduct
- Scoreboard and Role Faces
- Roadmap
- Source Checks
- Language Detection and Motion
- Players, Emblems and Joining
- Table Scene and Room Lobby
- Design Components
- One-Phone Round Screens
- Room Game and Pack Store
- Emblem and Game Tests
- Pack Chips and Role Cards UI
- Feature Request Form
- Error Screens
- roles/community/README.md
- Dependabot Config
- What's New
- String Loading
- Presets
- Issue Template Links
- Icon Set
- Community Role Files
- Sound and Themes
- Pull Request Template
- Saved Own Roles
- Translation
- Phase to Screen Map
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 111 edges
2. `react` - 49 edges
3. `Icon()` - 47 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 39 edges
6. `step()` - 34 edges
7. `createGame()` - 31 edges
8. `CHANGELOG` - 31 edges
9. `Avatar()` - 28 edges
10. `Shell()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Lessons` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `motionMs()`  [INFERRED]
  DESIGN.md → src/ui/motionMs.js
- `Invariants` --references--> `normaliseConfig()`  [INFERRED]
  STANDARDS.md → src/core/rules.js

## Import Cycles
- 2-file cycle: `src/App.jsx -> src/features/packs/Library.jsx -> src/App.jsx`
- 2-file cycle: `src/core/deal.js -> src/core/engine.js -> src/core/deal.js`

## Hyperedges (group relationships)
- **Three positioning claims** — product_secrets_server, product_three_languages, product_zero_setup [EXTRACTED 1.00]
- **Three screens of The Long Table app flow** — assets_preview_home_screen, assets_preview_clues_screen, assets_preview_word_packs_screen [EXTRACTED 1.00]
- **Community pack pipeline** — readme_community_library, src_content_words_community_readme_pack_format, src_content_words_community_readme_add_command, agents_community_pack_flow [INFERRED 0.85]
- **Change verification ladder** — standards_checks, standards_fingerprint, standards_definition_of_done, _github_pull_request_template_checklist [INFERRED 0.85]

## Communities (76 total, 3 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.08
Nodes (33): CHANGELOG, Keep a Changelog / semver, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep (+25 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.06
Nodes (55): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+47 more)

### Community 2 - "Room Client and Its Fake Stream"
Cohesion: 0.14
Nodes (18): api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom(), loadSession() (+10 more)

### Community 3 - "Pack Lint"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 4 - "App Shell and Routing"
Cohesion: 0.14
Nodes (26): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write(), Crash() (+18 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.11
Nodes (33): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, buildPack(), clean() (+25 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.08
Nodes (27): name, runs-on, steps, jobs, browser, tests, node, name (+19 more)

### Community 10 - "Role Library and Sharing"
Cohesion: 0.20
Nodes (14): loadCommunityRoles(), shareRoleLink(), encodeRole(), makeOwnId(), Roles(), nameOf(), ROLE_EMOJI, RoleCode() (+6 more)

### Community 11 - "Clue, Vote and Call Screens"
Cohesion: 0.26
Nodes (19): CallButton(), CallPanel(), ClueGrid(), ClueInput(), ClueList(), roundLabel(), Timer(), TurnOrder() (+11 more)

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

### Community 16 - "Public State and Strict Checks"
Cohesion: 0.18
Nodes (13): PHASE, publicImposterCount(), buildPublicState(), canCall(), isAlive(), scrubbed, speakingOrder(), deepFreeze() (+5 more)

### Community 17 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.17
Nodes (14): voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction() (+6 more)

### Community 20 - "createGame"
Cohesion: 0.13
Nodes (23): createGame(), reduce(), clueRound(), loner, lookout, table(), cluesThisRound(), currentTurn() (+15 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Engine Tests"
Cohesion: 0.15
Nodes (13): EMPTY_HISTORY, applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds() (+5 more)

### Community 23 - "Word Loading"
Cohesion: 0.05
Nodes (64): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+56 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.11
Nodes (12): KEYS, root, files(), src, here, contents, plist, root (+4 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "README"
Cohesion: 0.15
Nodes (18): Pull request template, PR checklist, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide (+10 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify, Icons and Playwright Loader"
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Agent Instructions"
Cohesion: 0.29
Nodes (7): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, Behaviour fingerprint (400 scripted games)

### Community 31 - "Dealing"
Cohesion: 0.25
Nodes (14): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+6 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.11
Nodes (19): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Imposter game, The Long Table (product), Operating Context, Platform (+11 more)

### Community 34 - "Votes, Outcomes and Scoring"
Cohesion: 0.15
Nodes (24): advanceAfterVerdict(), finish(), resolveOutcome(), resolveVote(), tally(), BY_ID, endingFor(), ROLE (+16 more)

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

### Community 39 - "Saved Games and Names"
Cohesion: 0.13
Nodes (28): MAX_NAME, MAX_PLAYERS, nameProblem(), TELLTALE_DECOYS, clearGame(), CLUE_TIMER_KEY, CONFIG_KEY, GAME_KEY (+20 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.29
Nodes (6): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions

### Community 42 - "Role Cards"
Cohesion: 0.16
Nodes (17): cardProblems(), decodeRole(), fromB64(), isPoints(), KEYS, MAX_BONUS, MAX_ROLE_POINTS, MAX_TURN_AFTER (+9 more)

### Community 43 - "String Board"
Cohesion: 0.31
Nodes (10): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+2 more)

### Community 44 - "Room Recovery File"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Role Balance Check"
Cohesion: 0.19
Nodes (10): mulberry32(), randomSeed(), shuffle(), BALANCE, balanceProblems(), NAMES, ownBalanceProblems(), plainAt() (+2 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Scoreboard and Role Faces"
Cohesion: 0.14
Nodes (7): PlayerList(), Scoreboard(), WinValues(), isOwnRole(), RoleFace(), roleName(), GameOverCard()

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Source Checks"
Cohesion: 0.14
Nodes (22): builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE, sourceFiles(), stripNonCode() (+14 more)

### Community 51 - "Language Detection and Motion"
Cohesion: 0.21
Nodes (7): detectLanguage(), LanguageProvider(), supported(), loadStrings(), stringsReady(), startIn, Backdrop()

### Community 52 - "Players, Emblems and Joining"
Cohesion: 0.22
Nodes (16): DealStrip(), JoinScreen(), AddPlayerForm(), EmblemChoice(), EmblemPicker(), LobbyHint(), EmblemIcon(), byId (+8 more)

### Community 53 - "Table Scene and Room Lobby"
Cohesion: 0.17
Nodes (11): MIN_PLAYERS, CLUE_TIMER_CHOICES, OnlineLobby(), Candle(), chairsFor(), Crown(), Mug(), seatPoints() (+3 more)

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (32): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+24 more)

### Community 55 - "One-Phone Round Screens"
Cohesion: 0.25
Nodes (16): playerById(), EndGameButton(), NotTheImposter(), PassGate(), StealCard(), LocalGame(), Lobby(), Resume() (+8 more)

### Community 56 - "Room Game and Pack Store"
Cohesion: 0.14
Nodes (8): loadPacks(), savePacks(), RoleCard(), OnlineGame(), Room(), OnlineReveal(), isPlaying(), usePhaseStart()

### Community 57 - "Emblem and Game Tests"
Cohesion: 0.20
Nodes (11): gameById(), GAMES, gamesFor(), MODES, wordGames(), channels(), contrast(), hue() (+3 more)

### Community 58 - "Pack Chips and Role Cards UI"
Cohesion: 0.15
Nodes (5): packById(), PackChip(), OWN_TONE, ROLE_ICONS, ROLE_FACE

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 60 - "Error Screens"
Cohesion: 0.34
Nodes (6): react, ErrorScreen(), FailureNotice(), ReportCard(), LanguageContext, BrokenIcon()

### Community 62 - "Dependabot Config"
Cohesion: 0.15
Nodes (12): patterns, actions, minor-and-patch, update-types, interval, updates, directory, groups (+4 more)

### Community 63 - "What's New"
Cohesion: 0.38
Nodes (7): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog()

### Community 64 - "String Loading"
Cohesion: 0.24
Nodes (6): FALLBACK_LANG, inFlight, LANGUAGES, LOADERS, STRINGS, LANGS

### Community 65 - "Presets"
Cohesion: 0.19
Nodes (16): everWithImposters(), autoImposterCount(), DECOY, DEFAULT_CONFIG, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, maxImpostersFor(), PLAIN_CREW_FLOOR (+8 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icon Set"
Cohesion: 0.07
Nodes (62): IconBoard(), ICONS, ICONS, Presets(), AiPrompt, COUNTS, FirstRun(), HowItWorks() (+54 more)

### Community 68 - "Community Role Files"
Cohesion: 0.31
Nodes (7): files, clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL

### Community 69 - "Sound and Themes"
Cohesion: 0.06
Nodes (36): OPENS_WITH, HoldCard(), AppSettings(), audio(), enabled, play(), setSoundEnabled(), SOUNDS (+28 more)

### Community 71 - "Saved Own Roles"
Cohesion: 0.33
Nodes (6): OWN_LIMITS, loadOwnRoles(), OWN_ROLES_KEY, OWN_ROLES_VERSION, saveOwnRoles(), owl

### Community 72 - "Translation"
Cohesion: 0.36
Nodes (6): hintLine(), translator(), localeNumber(), numbers, resolveKey(), translate()

### Community 73 - "Phase to Screen Map"
Cohesion: 0.43
Nodes (6): renderPhase(), SCREEN_FOR_PHASE, SCREEN_NAMES, screenFor(), here, MODES

### Community 75 - "Error Reporting"
Cohesion: 0.15
Nodes (22): ErrorBoundary, breadcrumbs, currentSecrets(), describe(), described(), facts, failures, failuresSoFar() (+14 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 564 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Release History` to `Custom Pack Codes`, `createGame`, `README`, `Agent Instructions`, `Dealing`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.07575757575757576 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Error Screens` to `Room Client and Its Fake Stream`, `Icon Set`, `App Shell and Routing`, `Sound and Themes`, `Saved Games and Names`, `Build Dependencies`, `Role Library and Sharing`, `String Board`, `Clue, Vote and Call Screens`, `Scoreboard and Role Faces`, `Language Detection and Motion`, `Players, Emblems and Joining`, `One-Phone Round Screens`, `Table Scene and Room Lobby`, `Word Loading`, `Room Game and Pack Store`, `Pack Chips and Role Cards UI`, `What's New`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Votes, Outcomes and Scoring`, `Word Loading`, `Room Game and Pack Store`, `Release History`, `Dealing`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.0625694187338023 - nodes in this community are weakly interconnected._