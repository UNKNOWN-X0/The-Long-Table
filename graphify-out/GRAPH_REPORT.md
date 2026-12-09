# Graph Report - The-Long-Table  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1711 nodes · 4732 edges · 70 communities (65 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 146 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df7ede02`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Ending Sweep
- Room Server
- Room Client and Session
- Table, Lobby and Scoreboard Screens
- App Shell, Room Store and Changelog
- Style Checks
- Custom Word Packs
- Build Dependencies
- Continuous Integration
- Server Tests and Helpers
- Clue, Vote and Call Screens
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Role Cards and Role Glyphs
- Icon Board
- Coverage Reporting
- Randomised Game Fuzzing
- Community Pack Tools
- Dependency Review Workflow
- Random Wheel Screen and Turntable
- Engine, Fingerprint and Strict Tests
- Layout Baselines and Fingerprint Tool
- Room Hosting Configuration
- Bug Report Form
- Licences and Notices
- Word Pack Request Form
- Verify and Icon Tools
- Standards Invariants and Release Notes
- Dealing and Engine Core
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
- Verdict and Game-Over Screens
- Emblems and Party Seating
- Online Game Screen
- attributes
- Contributing and Standards
- Code of Conduct
- Role Cards and Community Roles
- Roadmap
- Source Checks
- Wheel Picker Core
- Rule Steps
- Room Sweep
- Design Components
- Pack Editor and Sharing
- Rule Presets
- Scoring
- Shell and Phase Stepper
- Feature Request Form
- roles/community/README.md
- Dependabot Config
- Pack Lint and String Board
- Imposter Rules and Settings
- Issue Template Links
- Interface Icons
- Theme, Sound and Settings
- Pull Request Template
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 113 edges
2. `react` - 51 edges
3. `Icon()` - 49 edges
4. `reduce()` - 39 edges
5. `LocalGame()` - 39 edges
6. `step()` - 35 edges
7. `CHANGELOG` - 31 edges
8. `createGame()` - 29 edges
9. `Avatar()` - 28 edges
10. `PackEditor()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Lessons` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Invariants` --references--> `normaliseConfig()`  [INFERRED]
  STANDARDS.md → src/core/rules.js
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

## Communities (70 total, 5 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.12
Nodes (21): CHANGELOG, Keep a Changelog / semver, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep (+13 more)

### Community 0 - "Ending Sweep"
Cohesion: 0.15
Nodes (15): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+7 more)

### Community 1 - "Room Server"
Cohesion: 0.08
Nodes (48): aRoom(), same(), callerOf(), Limit, LIMITS, sweepLimits(), withServer(), addListener() (+40 more)

### Community 2 - "Room Client and Session"
Cohesion: 0.14
Nodes (18): api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom(), loadSession() (+10 more)

### Community 3 - "Table, Lobby and Scoreboard Screens"
Cohesion: 0.20
Nodes (22): react, PartyHub(), Scoreboard(), WinValues(), useWords(), Credit(), LanguageContext, useErrorText() (+14 more)

### Community 4 - "App Shell, Room Store and Changelog"
Cohesion: 0.07
Nodes (43): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord() (+35 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Word Packs"
Cohesion: 0.18
Nodes (21): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+13 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^8.4.1, @vitejs/plugin-react@^6.3.1 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.08
Nodes (27): name, runs-on, steps, jobs, browser, tests, node, name (+19 more)

### Community 10 - "Server Tests and Helpers"
Cohesion: 0.10
Nodes (17): _resetLimits(), act(), here, post(), withServer(), files(), src, PHASE (+9 more)

### Community 11 - "Clue, Vote and Call Screens"
Cohesion: 0.17
Nodes (32): playerById(), PackChip(), CallButton(), CallPanel(), NotTheImposter(), ClueGrid(), ClueInput(), ClueList() (+24 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.12
Nodes (16): dealAndReveal(), dist, engines, fail(), here, moved, newest(), openPage() (+8 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.14
Nodes (16): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), cssFilesIn(), parseStrictly() (+8 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Role Cards and Role Glyphs"
Cohesion: 0.16
Nodes (17): OWN_TONE, RoleCard(), EyeIcon(), base, HoldRing(), ROLE_ICONS, CardBackIcon(), CrewIcon() (+9 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.10
Nodes (15): all, floors, floorsFile, isHarness(), isTest(), measured, MODULES, order (+7 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.14
Nodes (22): chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction(), someAction() (+14 more)

### Community 20 - "Community Pack Tools"
Cohesion: 0.10
Nodes (19): BUILTIN_LANGUAGES, inFlight, loaded, LOADERS, clean(), CREDIT_MAX, readCommunityPack(), slugFor() (+11 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Random Wheel Screen and Turntable"
Cohesion: 0.10
Nodes (22): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used, WheelGame(), loadWheelEntries(), saveWheelEntries(), WHEEL_STORED_MAX (+14 more)

### Community 23 - "Engine, Fingerprint and Strict Tests"
Cohesion: 0.09
Nodes (32): wordsReady(), createGame(), applyAll(), reduce(), clueRound(), deals(), revealAll(), started() (+24 more)

### Community 24 - "Layout Baselines and Fingerprint Tool"
Cohesion: 0.11
Nodes (14): here, LAYOUTS, measure(), SHOTS, slug(), snapshot(), here, contents (+6 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "Licences and Notices"
Cohesion: 0.20
Nodes (9): Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, Icons, Lucide icons (ISC), Third-party notices, Community packs (+1 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify and Icon Tools"
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Standards Invariants and Release Notes"
Cohesion: 0.14
Nodes (14): Fingerprint bless procedure, 1.18.0 custom word packs and share codes, 1.20.0 six-folder refactor, 1.21.0 error screen and safe reports, 1.23.0 reload keeps the round, verify and CI, Free and highly customisable, Making it yours recipes, Rules live in src/core, pure (+6 more)

### Community 31 - "Dealing and Engine Core"
Cohesion: 0.11
Nodes (45): dealRoles(), decoyFor(), EMPTY_HISTORY, hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord() (+37 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.11
Nodes (19): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Imposter game, The Long Table (product), Operating Context, Platform (+11 more)

### Community 34 - "Pack Library"
Cohesion: 0.20
Nodes (19): loadCommunity(), Packs(), WordLanguage(), WordLanguageList(), AdultBadge(), PackFace(), Marked(), PackLibrary() (+11 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.13
Nodes (15): Community pack intake, Local workflow, Project data, Project instructions, Redesign issues, Redesign issue workflow, 1.30.0 party hub, 1.31.0 tavern-table redesign and wood themes (+7 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Word Loading and Sources"
Cohesion: 0.19
Nodes (16): _forgetWords(), loadAllWords(), loadWords(), DEFAULT_WORD_LANG, _forgetWords(), loadAllWords(), loadWords(), packById() (+8 more)

### Community 39 - "Saved Games and Names"
Cohesion: 0.09
Nodes (33): MAX_PLAYERS, nameProblem(), LocalGame(), Resume(), clearGame(), CLUE_TIMER_CHOICES, CLUE_TIMER_KEY, CONFIG_KEY (+25 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "Verdict and Game-Over Screens"
Cohesion: 0.45
Nodes (9): PlayerList(), isOwnRole(), RoleFace(), roleName(), GameOverCard(), VerdictCard(), TrophyIcon(), Confetti() (+1 more)

### Community 43 - "Emblems and Party Seating"
Cohesion: 0.28
Nodes (13): JoinScreen(), EmblemChoice(), EmblemPicker(), useParty(), EmblemIcon(), byId, defaultEmblem(), EMBLEM_IDS (+5 more)

### Community 44 - "Online Game Screen"
Cohesion: 0.20
Nodes (13): keepQuiet(), EndGameButton(), savePacks(), OnlineGame(), Room(), OnlineReveal(), isPlaying(), renderPhase() (+5 more)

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
Cohesion: 0.07
Nodes (45): files, loadCommunityRoles(), clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL (+37 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Source Checks"
Cohesion: 0.11
Nodes (23): REVEALS, builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE, sourceFiles() (+15 more)

### Community 51 - "Wheel Picker Core"
Cohesion: 0.25
Nodes (13): fail(), GameError, canSpin(), cleanEntries(), MAX_ENTRIES, MAX_LENGTH, MIN_ENTRIES, spinProblem() (+5 more)

### Community 53 - "Room Sweep"
Cohesion: 0.14
Nodes (16): code, dealAndLook(), dist, errors, fail(), guests, here, newest() (+8 more)

### Community 54 - "Design Components"
Cohesion: 0.09
Nodes (29): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+21 more)

### Community 55 - "Pack Editor and Sharing"
Cohesion: 0.23
Nodes (9): cache, files, SHARE_URL, shareLink(), AiPrompt, COUNTS, EMOJI, CopyIcon() (+1 more)

### Community 56 - "Rule Presets"
Cohesion: 0.30
Nodes (11): DEFAULT_CONFIG, closestPreset(), PRESET_KEYS, presetFor(), PRESETS, same(), TABLE, ICONS (+3 more)

### Community 57 - "Scoring"
Cohesion: 0.36
Nodes (7): MAX_WIN_POINTS, paysTheEliminated(), pointsFor(), ROLE_POINTS, WIN_POINTS, WIN_REASONS, here

### Community 58 - "Shell and Phase Stepper"
Cohesion: 0.42
Nodes (7): inRound(), PhaseStepper(), STEP_PHASES, ChevronLeftIcon(), BrandMark(), RoomCode(), Shell()

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 62 - "Dependabot Config"
Cohesion: 0.13
Nodes (14): patterns, actions, minor-and-patch, vite, update-types, interval, updates, directory (+6 more)

### Community 64 - "Pack Lint and String Board"
Cohesion: 0.07
Nodes (34): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding(), FILTERS, StringBoard() (+26 more)

### Community 65 - "Imposter Rules and Settings"
Cohesion: 0.15
Nodes (31): everWithImposters(), autoImposterCount(), DECOY, IMPOSTERS_AUTO, IMPOSTERS_RANDOM, MAX_NAME, maxImpostersFor(), MIN_PLAYERS (+23 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Interface Icons"
Cohesion: 0.15
Nodes (25): STEPS, ArmchairIcon(), BookIcon(), BrainIcon(), ContrastIcon(), DiceIcon(), FerrisWheelIcon(), GamesIcon() (+17 more)

### Community 69 - "Theme, Sound and Settings"
Cohesion: 0.06
Nodes (34): SettingsIcon(), AppSettings(), audio(), enabled, setSoundEnabled(), SOUNDS, events, FakeAudio (+26 more)

### Community 75 - "Error Reporting"
Cohesion: 0.09
Nodes (34): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), describe(), described(), facts (+26 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 594 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Standards Invariants and Release Notes` to `Custom Word Packs`, `Security Policy`, `Contributing and Standards`, `Engine, Fingerprint and Strict Tests`, `Dealing and Engine Core`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Table, Lobby and Scoreboard Screens` to `Room Client and Session`, `App Shell, Room Store and Changelog`, `Custom Word Packs`, `Build Dependencies`, `Clue, Vote and Call Screens`, `Role Cards and Role Glyphs`, `Random Wheel Screen and Turntable`, `Pack Library`, `Saved Games and Names`, `Verdict and Game-Over Screens`, `Emblems and Party Seating`, `Online Game Screen`, `Role Cards and Community Roles`, `Pack Editor and Sharing`, `Shell and Phase Stepper`, `Pack Lint and String Board`, `Imposter Rules and Settings`, `Interface Icons`, `Theme, Sound and Settings`, `Error Reporting`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.07966101694915254 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Word Packs` to `Standards Invariants and Release Notes`, `Word Loading and Sources`, `Dealing and Engine Core`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Room Client and Session` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._