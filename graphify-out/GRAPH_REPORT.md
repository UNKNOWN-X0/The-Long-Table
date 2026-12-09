# Graph Report - ltt-199  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1752 nodes · 4780 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 146 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `95e81524`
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
- Shell and Phase Stepper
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
1. `useT()` - 113 edges
2. `react` - 51 edges
3. `Icon()` - 48 edges
4. `reduce()` - 39 edges
5. `LocalGame()` - 39 edges
6. `step()` - 35 edges
7. `createGame()` - 31 edges
8. `CHANGELOG` - 31 edges
9. `Avatar()` - 28 edges
10. `PackEditor()` - 26 edges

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

## Communities (73 total, 4 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.15
Nodes (17): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+9 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.07
Nodes (53): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+45 more)

### Community 2 - "Room Connections and Player Emblems"
Cohesion: 0.08
Nodes (37): note(), JoinScreen(), OnlineGame(), api(), ApiError, clearSession(), connect(), createRoom() (+29 more)

### Community 3 - "Game Catalog, Hub and Library"
Cohesion: 0.16
Nodes (13): PartyHub(), GameLibrary(), Credit(), STEPS, gameById(), GAMES, gamesFor(), MODES (+5 more)

### Community 4 - "App Shell and Rules Screen"
Cohesion: 0.23
Nodes (12): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), SEEN_KEYS, StringBoard, write() (+4 more)

### Community 5 - "Release Notes and Translation Keys"
Cohesion: 0.26
Nodes (10): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog(), builtAtRuntime() (+2 more)

### Community 7 - "Custom Word Packs"
Cohesion: 0.20
Nodes (18): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+10 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^8.4.1, @vitejs/plugin-react@^6.3.1 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.05
Nodes (46): if, name, needs, runs-on, steps, concurrency, cancel-in-progress, group (+38 more)

### Community 10 - "Test Assertions and Setup"
Cohesion: 0.15
Nodes (7): files(), src, here, here, contents, plist, root

### Community 11 - "Round Screens, Sound and Table Scene"
Cohesion: 0.06
Nodes (80): react, MIN_PLAYERS, playerById(), hintLine(), PlayerList(), Scoreboard(), WinValues(), PackChip() (+72 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.12
Nodes (16): dealAndReveal(), dist, engines, fail(), here, moved, newest(), openPage() (+8 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.13
Nodes (18): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), answers(), isBuiltAtRuntime() (+10 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Deterministic Game Fixtures and Strict Mode"
Cohesion: 0.14
Nodes (18): createGame(), reduce(), clueRound(), voteOut(), table(), deepFreeze(), guard(), isStrict() (+10 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.10
Nodes (15): all, floors, floorsFile, isHarness(), isTest(), measured, MODULES, order (+7 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.15
Nodes (20): chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction(), someAction() (+12 more)

### Community 20 - "Community Pack Tools"
Cohesion: 0.16
Nodes (15): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, PACK_LIMITS, addRole() (+7 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Wheel Animation and Local State"
Cohesion: 0.12
Nodes (18): WheelGame(), loadWheelEntries(), saveWheelEntries(), WHEEL_STORED_MAX, motionMs(), toMs(), LazySusan(), toneOf() (+10 more)

### Community 23 - "Engine Regression Tests"
Cohesion: 0.09
Nodes (11): applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds(), SEVEN (+3 more)

### Community 24 - "Behavior Fingerprint and Clue Text"
Cohesion: 0.13
Nodes (15): translator(), localeNumber(), resolveKey(), translate(), behaviour(), bySeat(), games(), NAMES (+7 more)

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
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Standards Invariants and Release Notes"
Cohesion: 0.15
Nodes (16): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.0 error screen and safe reports, Checks, Code, Rules live in src/core, pure (+8 more)

### Community 31 - "Dealing, Roles and Scoring"
Cohesion: 0.12
Nodes (34): dealRoles(), decoyFor(), EMPTY_HISTORY, hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord() (+26 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "Pack Library"
Cohesion: 0.30
Nodes (15): loadCommunity(), WORD_LANGUAGES, Packs(), WordLanguage(), WordLanguageList(), AdultBadge(), PackFace(), Marked() (+7 more)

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
Cohesion: 0.12
Nodes (22): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+14 more)

### Community 39 - "Saved Games and Names"
Cohesion: 0.07
Nodes (51): order(), MAX_PLAYERS, nameProblem(), describe(), keepQuiet(), EndGameButton(), Library(), loadPacks() (+43 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "String Board and Language Compare"
Cohesion: 0.23
Nodes (12): compareAll(), compareKey(), placeholdersIn(), placeholderTrouble(), readsAsUntranslated(), askedKeys(), BUILT_AT_RUNTIME, deadKeys() (+4 more)

### Community 43 - "Theme Contrast Checks"
Cohesion: 0.20
Nodes (10): ALL, contrast(), css, here, hue(), hueGap(), index, luminance() (+2 more)

### Community 44 - "Room Persistence"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Contributing and Standards"
Cohesion: 0.13
Nodes (16): 1.24.0 rooms survive restart, rate limits, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide, One site, shared table, many games (+8 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Role Cards and Community Roles"
Cohesion: 0.07
Nodes (49): files, loadCommunityRoles(), clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL (+41 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Name and Stylesheet-Use Checks"
Cohesion: 0.13
Nodes (20): AMBIENT, bindings(), NOT_SOURCE, sourceFiles(), stripNonCode(), unresolvedNames(), classesRendered(), classesStyled() (+12 more)

### Community 51 - "Wheel Picker Core"
Cohesion: 0.25
Nodes (13): fail(), GameError, canSpin(), cleanEntries(), MAX_ENTRIES, MAX_LENGTH, MIN_ENTRIES, spinProblem() (+5 more)

### Community 52 - "Game Rules and First Run"
Cohesion: 0.13
Nodes (11): FIRST, FirstRun(), ImposterRules(), RULES, WheelRules(), IMPOSTER_STEPS, imposterSteps(), RuleSteps() (+3 more)

### Community 53 - "Browser Layout Checks"
Cohesion: 0.38
Nodes (6): here, LAYOUTS, measure(), SHOTS, slug(), snapshot()

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (31): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+23 more)

### Community 55 - "Pack Editor and Sharing"
Cohesion: 0.14
Nodes (17): cache, files, SHARE_URL, shareLink(), foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks() (+9 more)

### Community 56 - "Rule Configuration and Presets"
Cohesion: 0.17
Nodes (21): autoImposterCount(), DECOY, DEFAULT_CONFIG, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, MAX_NAME, maxImpostersFor(), normaliseConfig() (+13 more)

### Community 58 - "Shell and Phase Stepper"
Cohesion: 0.19
Nodes (13): Icons, inRound(), PhaseStepper(), STEP_PHASES, ChevronLeftIcon(), BrandMark(), CHAIR_LINES, CHAIR_SOLIDS (+5 more)

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 62 - "Dependabot Config"
Cohesion: 0.13
Nodes (14): patterns, actions, minor-and-patch, vite, update-types, interval, updates, directory (+6 more)

### Community 64 - "Interface Strings and Translation"
Cohesion: 0.17
Nodes (13): FILTERS, StringBoard(), StringRow(), hasTrouble(), FALLBACK_LANG, inFlight, LANGUAGES, loadAllStrings() (+5 more)

### Community 65 - "Lobby Settings and Choice Controls"
Cohesion: 0.26
Nodes (17): imposterHint(), HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer(), Rounds(), SECTIONS, SEES (+9 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Action and Preset Icons"
Cohesion: 0.16
Nodes (23): ICONS, ArmchairIcon(), BookIcon(), BrainIcon(), ContrastIcon(), DiceIcon(), GamesIcon(), HourglassIcon() (+15 more)

### Community 69 - "Theme, Sound and Settings"
Cohesion: 0.08
Nodes (24): SettingsIcon(), AppSettings(), audio(), enabled, setSoundEnabled(), SOUNDS, events, FakeAudio (+16 more)

### Community 73 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 74 - "Project Instructions"
Cohesion: 0.29
Nodes (7): Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, Behaviour fingerprint (400 scripted games)

### Community 75 - "Error Reporting"
Cohesion: 0.11
Nodes (29): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), described(), facts, failures (+21 more)

### Community 76 - "Turn Order and State Views"
Cohesion: 0.22
Nodes (16): resolveOutcome(), resolveVote(), tally(), PHASE, publicImposterCount(), buildPublicState(), canCall(), cluesThisRound() (+8 more)

### Community 78 - "Random Wheel Design Notes"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 621 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Standards Invariants and Release Notes` to `Room Server`, `Product Context`, `Custom Word Packs`, `Security Policy`, `Project Instructions`, `Rule Configuration and Presets`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Round Screens, Sound and Table Scene` to `Interface Strings and Translation`, `Lobby Settings and Choice Controls`, `Pack Library`, `Game Catalog, Hub and Library`, `App Shell and Rules Screen`, `Release Notes and Translation Keys`, `Word Loading and Sources`, `Saved Games and Names`, `Build Dependencies`, `Room Connections and Player Emblems`, `Action and Preset Icons`, `Error Reporting`, `Theme, Sound and Settings`, `Role Cards and Community Roles`, `Game Rules and First Run`, `Wheel Animation and Local State`, `Pack Editor and Sharing`, `Shell and Phase Stepper`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.06777493606138107 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Word Packs` to `Standards Invariants and Release Notes`, `Saved Games and Names`, `Word Loading and Sources`, `Dealing, Roles and Scoring`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Room Connections and Player Emblems` be split into smaller, more focused modules?**
  _Cohesion score 0.08408953418027829 - nodes in this community are weakly interconnected._