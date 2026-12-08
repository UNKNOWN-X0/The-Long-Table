# Graph Report - The-Long-Table  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1609 nodes · 4566 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6be3cd82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Ending Browser Sweep
- Room Server
- Room Client and Session
- Pack Lint
- App Shell and Rules Screens
- Style Checks
- Custom and Community Word Packs
- Build Dependencies
- Continuous Integration
- Role Balance Checks
- Clues, Calls and Voting Screens
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Role Cards, Verdict and Avatars
- Lobby and Table Scene
- Coverage Reporting
- Randomised Game Fuzzing
- Strict Mode and Test Games
- Dependency Review Workflow
- Role Library and Sharing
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
- Party Hub and Emblems
- Saved Games and Names
- CodeQL Workflow
- Security Policy
- Own Role Card Codec
- String Board
- Votes, Outcomes and Scoring
- attributes
- Standards and Changelog
- Code of Conduct
- Lobby Settings Controls
- Roadmap
- Source Checks
- Wheel Picker, Errors and Sound Tests
- Room Browser Sweep
- App Settings and Sound
- Design Components
- Layout Snapshots
- Motion Timing
- Online Game Screens
- Community Role Sharing
- Feature Request Form
- Room Store
- roles/community/README.md
- Dependabot Config
- Changelog Screen
- Translation
- Engine Tests and Imposter Counts
- Issue Template Links
- Icons and Presets
- Own Role Storage
- Themes
- Pull Request Template
- Error Reporting

## God Nodes (most connected - your core abstractions)
1. `useT()` - 111 edges
2. `react` - 49 edges
3. `Icon()` - 47 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 39 edges
6. `step()` - 35 edges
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

## Communities (73 total, 4 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.14
Nodes (18): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+10 more)

### Community 0 - "Ending Browser Sweep"
Cohesion: 0.15
Nodes (15): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+7 more)

### Community 1 - "Room Server"
Cohesion: 0.07
Nodes (53): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+45 more)

### Community 2 - "Room Client and Session"
Cohesion: 0.14
Nodes (18): api(), ApiError, clearSession(), connect(), createRoom(), joinRoom(), leaveRoom(), loadSession() (+10 more)

### Community 3 - "Pack Lint"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 4 - "App Shell and Rules Screens"
Cohesion: 0.09
Nodes (37): Icons, App(), IconBoard, read(), readHash(), StringBoard, write(), Crash() (+29 more)

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom and Community Word Packs"
Cohesion: 0.06
Nodes (66): LIB_LANG_KEY, cache, files, loadCommunity(), clean(), CREDIT_MAX, readCommunityPack(), slugFor() (+58 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^8.4.1, @vitejs/plugin-react@^6.3.1 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.08
Nodes (27): name, runs-on, steps, jobs, browser, tests, node, name (+19 more)

### Community 10 - "Role Balance Checks"
Cohesion: 0.29
Nodes (9): BALANCE, balanceProblems(), NAMES, ownBalanceProblems(), plainAt(), plainGames, playMany(), addRole() (+1 more)

### Community 11 - "Clues, Calls and Voting Screens"
Cohesion: 0.20
Nodes (28): playerById(), CallButton(), CallPanel(), NotTheImposter(), ClueGrid(), ClueInput(), ClueList(), roundLabel() (+20 more)

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.16
Nodes (12): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+4 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.14
Nodes (16): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), cssFilesIn(), parseStrictly() (+8 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "Role Cards, Verdict and Avatars"
Cohesion: 0.16
Nodes (20): react, hintLine(), PlayerList(), PackChip(), roleName(), DealStrip(), OWN_TONE, RoleCard() (+12 more)

### Community 17 - "Lobby and Table Scene"
Cohesion: 0.27
Nodes (16): MIN_PLAYERS, Scoreboard(), WinValues(), useWords(), Lobby(), OnlineLobby(), LobbyHint(), SeatActions() (+8 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.10
Nodes (15): all, floors, floorsFile, isHarness(), isTest(), measured, MODULES, order (+7 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.17
Nodes (17): clueRound(), voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS (+9 more)

### Community 20 - "Strict Mode and Test Games"
Cohesion: 0.15
Nodes (18): createGame(), reduce(), table(), buildPublicState(), publicState(), deepFreeze(), guard(), isStrict() (+10 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Role Library and Sharing"
Cohesion: 0.22
Nodes (17): loadCommunityRoles(), shareRoleLink(), encodeRole(), makeOwnId(), OWN_PREFIX, isOwnRole(), RoleFace(), nameOf() (+9 more)

### Community 23 - "Word Loading"
Cohesion: 0.10
Nodes (28): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+20 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.11
Nodes (10): files(), src, here, contents, plist, root, args, file (+2 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "README"
Cohesion: 0.10
Nodes (19): 1.24.0 rooms survive restart, rate limits, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, Icons, Third-party notices, Playtest guide (+11 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Verify, Icons and Playwright Loader"
Cohesion: 0.09
Nodes (15): loadPlaywright(), root, SHARED, APP_ICON, here, ICO, ICONS, PUBLIC (+7 more)

### Community 30 - "Agent Instructions"
Cohesion: 0.22
Nodes (9): Community pack intake, Fingerprint bless procedure, Local workflow, Project data, Project instructions, Redesign issues, 1.23.0 reload keeps the round, verify and CI, npm run community add (+1 more)

### Community 31 - "Dealing"
Cohesion: 0.23
Nodes (18): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+10 more)

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "Votes, Outcomes and Scoring"
Cohesion: 0.16
Nodes (12): BY_ID, ROLE, ROLES, sideOf(), SPECIAL_ROLES, MAX_WIN_POINTS, paysTheEliminated(), pointsFor() (+4 more)

### Community 35 - "Tavern Redesign"
Cohesion: 0.22
Nodes (9): Redesign issue workflow, 1.30.0 party hub, 1.31.0 tavern-table redesign and wood themes, Joiner's Table direction, Five wood themes (Birch, Oak, Teak, Mahogany, Walnut), index.html app shell, Vite entry src/main.jsx, Home-screen icons and manifest (+1 more)

### Community 36 - "App Icons"
Cohesion: 0.32
Nodes (8): apple-touch-icon.png (180px rounded-square rendering of the mark), favicon-32.png (32px favicon rendering of the mark), icon.svg (standalone SVG source of the mark, rounded square), icon-192.png (192px PWA icon rendering of the mark), icon-512.png (512px PWA icon rendering of the mark), icon-maskable.svg (Android maskable SVG source of the mark), icon-maskable-512.png (512px maskable rendering, full-bleed oak background, mark shrunk to 72%), The Long Table app mark: a long walnut (#422617) table seen from its head on an oak (#e0b580) ground, front edge and two legs showing, three chairs per side shrinking toward the far end; same geometry as BrandMark in src/ui/icons/brand.jsx

### Community 37 - "README Screenshot"
Cohesion: 0.47
Nodes (6): The Long Table README preview screenshot (three phone screens composited), Clues screen (dark theme): Round 1 of 4, Places, 'Give your clues', Cat speaking, Next: Ben button, vote prompt, Home screen: 'Make room for everyone.' with wooden table, 5 seated player avatars (Ben, Ann, Dan, Cat, Eve, Open seat), Add a player input, light theme, Wooden long-table seating motif with player avatar tokens, Warm wood palette with light and dark themes, gold accent buttons, Word packs screen: 1,000 words across 10 packs, word language, search, Add a pack, Built in list (Food & Drink, Animals, Places, Movies & TV, Sports & Hobbies)

### Community 38 - "Party Hub and Emblems"
Cohesion: 0.28
Nodes (12): PartyHub(), Credit(), wordGames(), AddPlayerForm(), EmblemChoice(), EmblemPicker(), EmblemIcon(), byId (+4 more)

### Community 39 - "Saved Games and Names"
Cohesion: 0.10
Nodes (41): PHASE, MAX_PLAYERS, nameProblem(), LocalGame(), Resume(), clearGame(), CLUE_TIMER_CHOICES, CLUE_TIMER_KEY (+33 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.22
Nodes (9): Contributing, Report a problem, Send a change, Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy (+1 more)

### Community 42 - "Own Role Card Codec"
Cohesion: 0.18
Nodes (16): cardProblems(), decodeRole(), fromB64(), isPoints(), KEYS, MAX_BONUS, MAX_ROLE_POINTS, MAX_TURN_AFTER (+8 more)

### Community 43 - "String Board"
Cohesion: 0.31
Nodes (10): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+2 more)

### Community 44 - "Votes, Outcomes and Scoring"
Cohesion: 0.22
Nodes (17): advanceAfterVerdict(), finish(), resolveOutcome(), resolveVote(), tally(), endingFor(), roleSpec(), winsWithImposters() (+9 more)

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Standards and Changelog"
Cohesion: 0.15
Nodes (16): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.0 error screen and safe reports, Checks, Code, Rules live in src/core, pure (+8 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.14
Nodes (14): Code of Conduct, 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Contributor Covenant (+6 more)

### Community 48 - "Lobby Settings Controls"
Cohesion: 0.22
Nodes (18): ROUNDS_UNLIMITED, Roles(), imposterHint(), HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer(), Rounds() (+10 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Source Checks"
Cohesion: 0.13
Nodes (24): REVEALS, SIDES, builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE (+16 more)

### Community 51 - "Wheel Picker, Errors and Sound Tests"
Cohesion: 0.09
Nodes (25): fail(), GameError, MODES, canSpin(), cleanEntries(), MAX_ENTRIES, MAX_LENGTH, MIN_ENTRIES (+17 more)

### Community 52 - "Room Browser Sweep"
Cohesion: 0.14
Nodes (16): code, dealAndLook(), dist, errors, fail(), guests, here, newest() (+8 more)

### Community 53 - "App Settings and Sound"
Cohesion: 0.18
Nodes (9): AppSettings(), audio(), enabled, setSoundEnabled(), SOUNDS, loadSound(), saveSound(), SOUND_KEY (+1 more)

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (33): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+25 more)

### Community 55 - "Layout Snapshots"
Cohesion: 0.38
Nodes (6): here, LAYOUTS, measure(), SHOTS, slug(), snapshot()

### Community 57 - "Online Game Screens"
Cohesion: 0.34
Nodes (9): EndGameButton(), useErrorText(), JoinScreen(), OnlineGame(), Room(), OnlineReveal(), EmblemContext, Announce() (+1 more)

### Community 58 - "Community Role Sharing"
Cohesion: 0.23
Nodes (9): files, clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), roleFileFor(), SHARE_ROLE_URL, KEYS (+1 more)

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 60 - "Room Store"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 62 - "Dependabot Config"
Cohesion: 0.13
Nodes (14): patterns, actions, minor-and-patch, vite, update-types, interval, updates, directory (+6 more)

### Community 63 - "Changelog Screen"
Cohesion: 0.38
Nodes (7): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog()

### Community 64 - "Translation"
Cohesion: 0.13
Nodes (16): translator(), detectLanguage(), LanguageProvider(), supported(), FALLBACK_LANG, inFlight, LANGUAGES, LOADERS (+8 more)

### Community 65 - "Engine Tests and Imposter Counts"
Cohesion: 0.14
Nodes (25): EMPTY_HISTORY, applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds() (+17 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icons and Presets"
Cohesion: 0.10
Nodes (48): DEFAULT_CONFIG, ICONS, closestPreset(), PRESET_KEYS, presetFor(), PRESETS, same(), TABLE (+40 more)

### Community 68 - "Own Role Storage"
Cohesion: 0.33
Nodes (6): OWN_LIMITS, loadOwnRoles(), OWN_ROLES_KEY, OWN_ROLES_VERSION, saveOwnRoles(), owl

### Community 69 - "Themes"
Cohesion: 0.14
Nodes (19): read(), systemMode(), ThemeContext, ThemeProvider(), ALL, contrast(), css, here (+11 more)

### Community 75 - "Error Reporting"
Cohesion: 0.14
Nodes (26): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), describe(), described(), facts (+18 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Standards and Changelog` to `Product Context`, `Custom and Community Word Packs`, `Strict Mode and Test Games`, `Agent Instructions`, `Release History`, `Dealing`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Role Cards, Verdict and Avatars` to `Room Client and Session`, `Icons and Presets`, `App Shell and Rules Screens`, `Themes`, `Party Hub and Emblems`, `Custom and Community Word Packs`, `Build Dependencies`, `Saved Games and Names`, `Error Reporting`, `String Board`, `Clues, Calls and Voting Screens`, `Lobby Settings Controls`, `Lobby and Table Scene`, `App Settings and Sound`, `Role Library and Sharing`, `Online Game Screens`, `Changelog Screen`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.06692242114236999 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom and Community Word Packs` to `Dealing`, `Standards and Changelog`, `Word Loading`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Room Client and Session` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._