# Graph Report - The-Long-Table  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1550 nodes · 4376 edges · 71 communities (68 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5b72c1f2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Every-Ending Browser Sweep
- Room Server
- Room Client and App Shell
- What's New and Motion
- Lobby Settings and Presets
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- Pack Library and Community Shelf
- Players, Avatars and Scoreboard
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Clue and Call Panels
- Every-Room Browser Sweep
- Coverage Reporting
- Randomised Game Fuzzing
- createGame
- Rules Screens and Role Icons
- Engine Tests
- Word Loading
- ref_node_assert
- Room Hosting Configuration
- Bug Report Form
- Project Standards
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
- Product Principles
- Local Game Storage and Phase Routing
- Community Pack Files
- Security Policy
- Role Cards and Role Library
- String and Stylesheet Checks
- Room Recovery File
- attributes
- Role Balance Check
- Code of Conduct
- CheckIcon
- Roadmap
- ImposterMark
- Translations and String Board
- Icon Tool
- Pack Search
- Design Components
- ref_node_path
- App Shell and Rules Screens
- Round Screens and Role Card
- Feature Request Form
- roles/community/README.md
- Avatar
- Lobby and Table Scene
- useT
- Rules and Presets
- Issue Template Links
- Icons and Lobby Parts
- Sound Engine Tests
- Pull Request Template
- playerById
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 111 edges
2. `react` - 50 edges
3. `Icon()` - 46 edges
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
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Lessons` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `onWinningSide()`  [INFERRED]
  DESIGN.md → src/core/select.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `motionMs()`  [INFERRED]
  DESIGN.md → src/ui/motionMs.js

## Import Cycles
- 2-file cycle: `src/App.jsx -> src/features/packs/Library.jsx -> src/App.jsx`
- 2-file cycle: `src/core/deal.js -> src/core/engine.js -> src/core/deal.js`

## Hyperedges (group relationships)
- **Three positioning claims** — product_secrets_server, product_three_languages, product_zero_setup [EXTRACTED 1.00]
- **Three screens of The Long Table app flow** — assets_preview_home_screen, assets_preview_clues_screen, assets_preview_word_packs_screen [EXTRACTED 1.00]
- **Community pack pipeline** — readme_community_library, src_content_words_community_readme_pack_format, src_content_words_community_readme_add_command, agents_community_pack_flow [INFERRED 0.85]
- **Change verification ladder** — standards_checks, standards_fingerprint, standards_definition_of_done, _github_pull_request_template_checklist [INFERRED 0.85]

## Communities (71 total, 3 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.14
Nodes (18): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+10 more)

### Community 0 - "Every-Ending Browser Sweep"
Cohesion: 0.15
Nodes (15): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+7 more)

### Community 1 - "Room Server"
Cohesion: 0.06
Nodes (56): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+48 more)

### Community 2 - "Room Client and App Shell"
Cohesion: 0.14
Nodes (18): api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom(), loadSession() (+10 more)

### Community 3 - "What's New and Motion"
Cohesion: 0.38
Nodes (7): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog()

### Community 4 - "Lobby Settings and Presets"
Cohesion: 0.09
Nodes (38): loadCommunity(), WORD_LANGUAGES, imposterHint(), HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer(), Rounds() (+30 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.20
Nodes (20): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+12 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.09
Nodes (25): name, runs-on, steps, jobs, browser, tests, node, name (+17 more)

### Community 10 - "Pack Library and Community Shelf"
Cohesion: 0.15
Nodes (11): cache, files, SHARE_URL, shareLink(), foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks() (+3 more)

### Community 11 - "Players, Avatars and Scoreboard"
Cohesion: 0.12
Nodes (11): PlayerList(), Scoreboard(), WinValues(), RoleFace(), roleName(), GameOverCard(), Tally(), SeatActions() (+3 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.16
Nodes (12): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+4 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.10
Nodes (28): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), AMBIENT, bindings() (+20 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Clue and Call Panels"
Cohesion: 0.28
Nodes (17): PackChip(), CallButton(), CallPanel(), NotTheImposter(), ClueGrid(), ClueInput(), ClueList(), roundLabel() (+9 more)

### Community 17 - "Every-Room Browser Sweep"
Cohesion: 0.14
Nodes (16): code, dealAndLook(), dist, errors, fail(), guests, here, newest() (+8 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.15
Nodes (19): clueRound(), voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS (+11 more)

### Community 20 - "createGame"
Cohesion: 0.17
Nodes (15): createGame(), reduce(), deepFreeze(), guard(), isStrict(), setStrict(), strict, table() (+7 more)

### Community 21 - "Rules Screens and Role Icons"
Cohesion: 0.20
Nodes (14): FirstRun(), ImposterRules(), RULES, IMPOSTER_STEPS, imposterSteps(), RuleSteps(), base, CardBackIcon() (+6 more)

### Community 22 - "Engine Tests"
Cohesion: 0.23
Nodes (12): EMPTY_HISTORY, applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds() (+4 more)

### Community 23 - "Word Loading"
Cohesion: 0.10
Nodes (28): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+20 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.11
Nodes (13): roleFileFor(), KEYS, root, files(), src, here, contents, plist (+5 more)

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

### Community 29 - "Verify, Icons and Playwright Loader"
Cohesion: 0.13
Nodes (10): loadPlaywright(), root, SHARED, canBuild, failed, hasBrowser, mark, results (+2 more)

### Community 30 - "Agent Instructions"
Cohesion: 0.22
Nodes (9): Community pack intake, Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, npm run community add (+1 more)

### Community 31 - "Dealing, Errors and Randomness"
Cohesion: 0.15
Nodes (28): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+20 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "step"
Cohesion: 0.15
Nodes (19): resolveVote(), tally(), BY_ID, ROLE, roleSpec(), sideOf(), SPECIAL_ROLES, winsWithImposters() (+11 more)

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
Cohesion: 0.10
Nodes (19): 1.24.0 rooms survive restart, rate limits, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, Icons, Third-party notices, Playtest guide (+11 more)

### Community 39 - "Local Game Storage and Phase Routing"
Cohesion: 0.11
Nodes (36): nameProblem(), EndGameButton(), LocalGame(), clearGame(), CLUE_TIMER_KEY, CONFIG_KEY, GAME_KEY, isResumable() (+28 more)

### Community 40 - "Community Pack Files"
Cohesion: 0.18
Nodes (12): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, byAt, [command, code, ...rest] (+4 more)

### Community 41 - "Security Policy"
Cohesion: 0.22
Nodes (9): Contributing, Report a problem, Send a change, Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy (+1 more)

### Community 42 - "Role Cards and Role Library"
Cohesion: 0.08
Nodes (44): files, loadCommunityRoles(), clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), SHARE_ROLE_URL, shareRoleLink() (+36 more)

### Community 43 - "String and Stylesheet Checks"
Cohesion: 0.23
Nodes (10): builtAtRuntime(), errorCodesInSource(), root, sourceFiles(), keysMentionedIn(), mentionedKeys(), classesRendered(), classesStyled() (+2 more)

### Community 44 - "Room Recovery File"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Role Balance Check"
Cohesion: 0.16
Nodes (11): PHASE, BALANCE, balanceProblems(), NAMES, ownBalanceProblems(), plainAt(), plainGames, playMany() (+3 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.14
Nodes (14): Code of Conduct, 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Contributor Covenant (+6 more)

### Community 48 - "CheckIcon"
Cohesion: 0.31
Nodes (8): AiPrompt, COUNTS, inRound(), PhaseStepper(), STEP_PHASES, CheckIcon(), CopyIcon(), RoomCode()

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "ImposterMark"
Cohesion: 0.31
Nodes (7): Icons, IconBoard(), Resume(), BrandMark(), CHAIR_LINES, CHAIR_SOLIDS, ImposterMark()

### Community 51 - "Translations and String Board"
Cohesion: 0.09
Nodes (28): FILTERS, StringBoard(), StringRow(), hintLine(), translator(), compareAll(), compareKey(), hasTrouble() (+20 more)

### Community 52 - "Icon Tool"
Cohesion: 0.25
Nodes (5): APP_ICON, here, ICO, ICONS, PUBLIC

### Community 53 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (33): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+25 more)

### Community 55 - "ref_node_path"
Cohesion: 0.38
Nodes (6): here, LAYOUTS, measure(), SHOTS, slug(), snapshot()

### Community 57 - "App Shell and Rules Screens"
Cohesion: 0.16
Nodes (24): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write(), Crash() (+16 more)

### Community 58 - "Round Screens and Role Card"
Cohesion: 0.14
Nodes (10): OWN_TONE, RoleCard(), VerdictCard(), OnlineGame(), Room(), OnlineReveal(), Announce(), HoldCard() (+2 more)

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 62 - "Avatar"
Cohesion: 0.24
Nodes (17): PartyHub(), Credit(), useErrorText(), JoinScreen(), AddPlayerForm(), EmblemChoice(), EmblemPicker(), LobbyHint() (+9 more)

### Community 63 - "Lobby and Table Scene"
Cohesion: 0.17
Nodes (13): useWords(), Lobby(), CLUE_TIMER_CHOICES, saveClueTimer(), OnlineLobby(), Candle(), chairsFor(), Crown() (+5 more)

### Community 64 - "useT"
Cohesion: 0.22
Nodes (14): react, ConfirmBar(), VoteGrid(), VoteProgress(), detectLanguage(), LanguageContext, LanguageProvider(), supported() (+6 more)

### Community 65 - "Rules and Presets"
Cohesion: 0.16
Nodes (22): ownRoleCards(), everWithImposters(), autoImposterCount(), DECOY, DEFAULT_CONFIG, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, MAX_NAME (+14 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icons and Lobby Parts"
Cohesion: 0.14
Nodes (35): ICONS, ICONS, Presets(), ArmchairIcon(), BookIcon(), BrainIcon(), ChevronLeftIcon(), ContrastIcon() (+27 more)

### Community 69 - "Sound Engine Tests"
Cohesion: 0.24
Nodes (5): events, FakeAudio, made, node(), param()

### Community 71 - "playerById"
Cohesion: 0.56
Nodes (6): DealStrip(), PassGate(), StealCard(), useT(), Reveal(), Steal()

### Community 75 - "Error Reporting"
Cohesion: 0.06
Nodes (47): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), describe(), described(), facts (+39 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Project Standards` to `Rules and Presets`, `Room Server`, `Product Context`, `Custom Pack Codes`, `Release History`, `Agent Instructions`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useT` to `Room Client and App Shell`, `What's New and Motion`, `Lobby Settings and Presets`, `Build Dependencies`, `Pack Library and Community Shelf`, `Players, Avatars and Scoreboard`, `Clue and Call Panels`, `Rules Screens and Role Icons`, `Local Game Storage and Phase Routing`, `Role Cards and Role Library`, `CheckIcon`, `ImposterMark`, `Translations and String Board`, `App Shell and Rules Screens`, `Round Screens and Role Card`, `Avatar`, `Lobby and Table Scene`, `Icons and Lobby Parts`, `Error Reporting`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.06368011847463902 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Project Standards`, `Dealing, Errors and Randomness`, `Word Loading`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `Room Client and App Shell` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._