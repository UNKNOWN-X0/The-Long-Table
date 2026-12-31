# Graph Report - The-Long-Table  (2026-12-31)

## Corpus Check
- 268 files · ~226,399 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 28 file(s) not represented in the graph (top: .css 16, (none) 5, .bat 1)

## Summary
- 1688 nodes · 4839 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 146 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `52613323`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Room and Ending Browser Sweeps
- Room Server
- Room Connections and Player Emblems
- Game Catalog, Hub and Library
- App Shell and Rules Screen
- Release Notes and Translation Keys
- Custom Word Packs
- Build Dependencies
- Continuous Integration
- Test Assertions and Setup
- Round Screens, Sound and Table Scene
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Deterministic Game Fixtures and Strict Mode
- Icon Board
- Coverage Reporting
- Randomised Game Fuzzing
- Community Pack Tools
- Dependency Review Workflow
- Wheel Animation and Local State
- Engine Regression Tests
- Behavior Fingerprint and Clue Text
- Room Hosting Configuration
- Bug Report Form
- Licences and Notices
- Word Pack Request Form
- Verify and Icon Tools
- Standards Invariants and Release Notes
- Dealing, Roles and Scoring
- Design System Overview
- Product Context
- Pack Library
- Tavern Redesign
- App Icons
- README Screenshot
- Word Loading and Sources
- Saved Games and Names
- CodeQL Workflow
- Security Policy
- String Board and Language Compare
- Theme Contrast Checks
- Room Persistence
- attributes
- Contributing and Standards
- Code of Conduct
- Role Cards and Community Roles
- Roadmap
- Name and Stylesheet-Use Checks
- Wheel Picker Core
- Game Rules and First Run
- Browser Layout Checks
- Design Components
- Pack Editor and Sharing
- Rule Configuration and Presets
- quick.sh
- Feature Request Form
- roles/community/README.md
- Dependabot Config
- Interface Strings and Translation
- Lobby Settings and Choice Controls
- Issue Template Links
- Action and Preset Icons
- Theme, Sound and Settings
- Pull Request Template
- Pack Search
- Project Instructions
- Error Reporting
- Turn Order and State Views
- Random Wheel Design Notes

## God Nodes (most connected - your core abstractions)
1. `useT()` - 115 edges
2. `react` - 51 edges
3. `Icon()` - 48 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 39 edges
6. `step()` - 35 edges
7. `createGame()` - 31 edges
8. `WheelGame()` - 31 edges
9. `Shell()` - 31 edges
10. `CHANGELOG` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Invariants` --references--> `validatePack()`  [INFERRED]
  STANDARDS.md → src/content/words/custom.js
- `Invariants` --references--> `normaliseConfig()`  [INFERRED]
  STANDARDS.md → src/core/rules.js
- `The plan (owner, 2026-11-26, issue #103)` --references--> `onWinningSide()`  [INFERRED]
  DESIGN.md → src/core/select.js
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

## Communities (73 total, 4 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.08
Nodes (33): CHANGELOG, Keep a Changelog / semver, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep (+25 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.07
Nodes (55): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+47 more)

### Community 2 - "Room Connections and Player Emblems"
Cohesion: 0.08
Nodes (38): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), SEEN_KEYS, StringBoard, write() (+30 more)

### Community 3 - "Game Catalog, Hub and Library"
Cohesion: 0.29
Nodes (6): channels(), contrast(), hue(), hueGap(), luminance(), SIDES

### Community 4 - "App Shell and Rules Screen"
Cohesion: 0.22
Nodes (18): loadCommunityRoles(), shareRoleLink(), encodeRole(), makeOwnId(), isOwnRole(), nameOf(), ROLE_EMOJI, RoleCode() (+10 more)

### Community 5 - "Release Notes and Translation Keys"
Cohesion: 0.21
Nodes (12): OWN_TONE, base, ROLE_ICONS, CardBackIcon(), CrewIcon(), DetectiveIcon(), HintIcon(), ImposterIcon() (+4 more)

### Community 7 - "Custom Word Packs"
Cohesion: 0.10
Nodes (34): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, buildPack(), clean() (+26 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^8.4.2, @vitejs/plugin-react@^6.3.1 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.05
Nodes (46): if, name, needs, runs-on, steps, concurrency, cancel-in-progress, group (+38 more)

### Community 10 - "Test Assertions and Setup"
Cohesion: 0.14
Nodes (9): BY_ID, endingFor(), ROLE, ROLES, roleSpec(), sideOf(), SPECIAL_ROLES, winsWithImposters() (+1 more)

### Community 11 - "Round Screens, Sound and Table Scene"
Cohesion: 0.06
Nodes (105): react, speakingOrder(), describe(), PartyHub(), EndGameButton(), hintLine(), PlayerList(), Scoreboard() (+97 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.09
Nodes (23): dealAndReveal(), dist, engines, fail(), here, moved, newest(), openPage() (+15 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (32): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+24 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.14
Nodes (16): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), cssFilesIn(), parseStrictly() (+8 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Deterministic Game Fixtures and Strict Mode"
Cohesion: 0.14
Nodes (21): EMPTY_HISTORY, applyAll(), reduce(), clueRound(), deals(), FIVE, one(), OURS (+13 more)

### Community 17 - "Icon Board"
Cohesion: 0.24
Nodes (10): BALANCE, balanceProblems(), NAMES, ownBalanceProblems(), plainAt(), plainGames, playMany(), loner (+2 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.10
Nodes (15): all, floors, floorsFile, isHarness(), isTest(), measured, MODULES, order (+7 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.22
Nodes (13): chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction(), someAction() (+5 more)

### Community 20 - "Community Pack Tools"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Wheel Animation and Local State"
Cohesion: 0.52
Nodes (3): motionMs(), toMs(), exitMs()

### Community 23 - "Engine Regression Tests"
Cohesion: 0.33
Nodes (7): createGame(), deepFreeze(), guard(), isStrict(), setStrict(), strict, table()

### Community 24 - "Behavior Fingerprint and Clue Text"
Cohesion: 0.29
Nodes (10): wordsReady(), cluesThisRound(), currentTurn(), behaviour(), bySeat(), games(), NAMES, scripted() (+2 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "Licences and Notices"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify and Icon Tools"
Cohesion: 0.06
Nodes (27): KEYS, root, files(), src, loadPlaywright(), root, SHARED, here (+19 more)

### Community 30 - "Standards Invariants and Release Notes"
Cohesion: 0.31
Nodes (7): files, clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL

### Community 31 - "Dealing, Roles and Scoring"
Cohesion: 0.18
Nodes (28): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+20 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.11
Nodes (19): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Imposter game, The Long Table (product), Operating Context, Platform (+11 more)

### Community 34 - "Pack Library"
Cohesion: 0.17
Nodes (25): cache, files, loadCommunity(), SHARE_URL, shareLink(), WORD_LANGUAGES, Packs(), WordLanguageList() (+17 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.22
Nodes (9): Redesign issue workflow, 1.30.0 party hub, 1.31.0 tavern-table redesign and wood themes, Joiner's Table direction, Five wood themes (Birch, Oak, Teak, Mahogany, Walnut), index.html app shell, Vite entry src/main.jsx, Home-screen icons and manifest (+1 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Word Loading and Sources"
Cohesion: 0.13
Nodes (20): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), DEFAULT_WORD_LANG (+12 more)

### Community 39 - "Saved Games and Names"
Cohesion: 0.14
Nodes (24): order(), MAX_PLAYERS, nameProblem(), clearGame(), CLUE_TIMER_CHOICES, CLUE_TIMER_KEY, CONFIG_KEY, GAME_KEY (+16 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.29
Nodes (6): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions

### Community 42 - "String Board and Language Compare"
Cohesion: 0.31
Nodes (10): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+2 more)

### Community 43 - "Theme Contrast Checks"
Cohesion: 0.36
Nodes (7): MAX_WIN_POINTS, paysTheEliminated(), pointsFor(), ROLE_POINTS, WIN_POINTS, WIN_REASONS, here

### Community 44 - "Room Persistence"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Contributing and Standards"
Cohesion: 0.15
Nodes (18): Pull request template, PR checklist, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide (+10 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Role Cards and Community Roles"
Cohesion: 0.11
Nodes (23): cardProblems(), decodeRole(), fromB64(), isPoints(), KEYS, MAX_BONUS, MAX_ROLE_POINTS, MAX_TURN_AFTER (+15 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Name and Stylesheet-Use Checks"
Cohesion: 0.14
Nodes (22): builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE, sourceFiles(), stripNonCode() (+14 more)

### Community 51 - "Wheel Picker Core"
Cohesion: 0.09
Nodes (47): fail(), GameError, mulberry32(), randomSeed(), pasteRows(), PickedSoFar(), WheelGame(), canSpin() (+39 more)

### Community 52 - "Game Rules and First Run"
Cohesion: 0.13
Nodes (23): IconBoard(), FIRST, HowItWorks(), STEPS, ImposterRules(), WheelRules(), IMPOSTER_STEPS, imposterSteps() (+15 more)

### Community 53 - "Browser Layout Checks"
Cohesion: 0.43
Nodes (6): renderPhase(), SCREEN_FOR_PHASE, SCREEN_NAMES, screenFor(), here, MODES

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (32): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+24 more)

### Community 55 - "Pack Editor and Sharing"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 56 - "Rule Configuration and Presets"
Cohesion: 0.36
Nodes (8): DEFAULT_CONFIG, closestPreset(), PRESET_KEYS, presetFor(), PRESETS, same(), dealtWith(), TABLE

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 62 - "Dependabot Config"
Cohesion: 0.13
Nodes (14): patterns, actions, minor-and-patch, vite, update-types, interval, updates, directory (+6 more)

### Community 64 - "Interface Strings and Translation"
Cohesion: 0.14
Nodes (18): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog(), FALLBACK_LANG (+10 more)

### Community 65 - "Lobby Settings and Choice Controls"
Cohesion: 0.21
Nodes (18): DECOY, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, MIN_PLAYERS, ROUNDS_UNLIMITED, Roles(), imposterHint(), TELLTALE (+10 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Action and Preset Icons"
Cohesion: 0.16
Nodes (30): ICONS, ICONS, Presets(), ArmchairIcon(), BookIcon(), BrainIcon(), ChevronLeftIcon(), ContrastIcon() (+22 more)

### Community 69 - "Theme, Sound and Settings"
Cohesion: 0.06
Nodes (33): AppSettings(), audio(), enabled, prepareSound(), setSoundEnabled(), SOUNDS, events, FakeAudio (+25 more)

### Community 73 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 74 - "Project Instructions"
Cohesion: 0.29
Nodes (7): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, Behaviour fingerprint (400 scripted games)

### Community 75 - "Error Reporting"
Cohesion: 0.11
Nodes (30): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), described(), facts, failures (+22 more)

### Community 76 - "Turn Order and State Views"
Cohesion: 0.27
Nodes (10): everWithImposters(), autoImposterCount(), MAX_NAME, maxImpostersFor(), PLAIN_CREW_FLOOR, publicImposterCount(), resolveImposterCount(), SAFETY_ROUNDS (+2 more)

### Community 78 - "Random Wheel Design Notes"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Release History` to `Room Server`, `Custom Word Packs`, `Project Instructions`, `Contributing and Standards`, `Dealing, Roles and Scoring`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.07575757575757576 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Word Packs` to `Release History`, `Word Loading and Sources`, `Dealing, Roles and Scoring`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Round Screens, Sound and Table Scene` to `Interface Strings and Translation`, `Lobby Settings and Choice Controls`, `Room Connections and Player Emblems`, `Pack Library`, `App Shell and Rules Screen`, `Release Notes and Translation Keys`, `Action and Preset Icons`, `Saved Games and Names`, `Build Dependencies`, `Theme, Sound and Settings`, `String Board and Language Compare`, `Error Reporting`, `Wheel Picker Core`, `Game Rules and First Run`, `Wheel Animation and Local State`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.0676056338028169 - nodes in this community are weakly interconnected._