# Graph Report - The-Long-Table  (2026-11-29)

## Corpus Check
- 225 files · ~196,209 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .css 15, (none) 3, .bat 1)

## Summary
- 1393 nodes · 4049 edges · 60 communities (57 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa7367c7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- custom.js
- Room Server
- Local Storage and Room Client
- String Board
- every-room.mjs
- strings.js
- community.test.js
- Build Dependencies
- Continuous Integration
- server/store.js
- ref_node_assert
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- strings/index.js
- STRINGS
- Coverage Reporting
- Randomised Game Fuzzing
- Vote and Round Outcomes
- Themes and String Checks
- presets.test.js
- PackLibrary.jsx
- engine.test.js
- Room Hosting Configuration
- Bug Report Form
- PackEditor.jsx
- Word Pack Request Form
- Style Checks
- Project Standards
- changelog.test.js
- Design System Overview
- Product Context
- Special Roles
- Tavern Redesign
- App Icons
- README Screenshot
- Product Principles
- lint.test.js
- Content licence
- Security Policy
- Settings.jsx
- layout.mjs
- FakeEventSource
- Motion
- Code of Conduct
- Roadmap
- Design Components
- Sound Engine Tests
- Feature Request Form
- Round Screens and Local Storage
- Verify, Layout and Icon Tools
- Dealing Roles and Words
- Issue Template Links
- Icons and Lobby Parts
- Pull Request Template
- Error Reporting
- Game Reducer and Strict Mode

## God Nodes (most connected - your core abstractions)
1. `useT()` - 109 edges
2. `react` - 49 edges
3. `Icon()` - 45 edges
4. `LocalGame()` - 40 edges
5. `reduce()` - 35 edges
6. `step()` - 33 edges
7. `CHANGELOG` - 31 edges
8. `Shell()` - 29 edges
9. `Avatar()` - 28 edges
10. `createGame()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Table and Seats` --references--> `chairsFor()`  [INFERRED]
  DESIGN.md → src/ui/table/TableScene.jsx
- `Invariants` --references--> `validatePack()`  [INFERRED]
  STANDARDS.md → src/content/words/custom.js
- `Invariants` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Lessons` --references--> `publicState()`  [INFERRED]
  STANDARDS.md → src/core/select.js
- `Icons` --references--> `BrandMark()`  [INFERRED]
  DESIGN.md → src/ui/icons/brand.jsx

## Import Cycles
- 2-file cycle: `src/App.jsx -> src/features/packs/Library.jsx -> src/App.jsx`
- 2-file cycle: `src/core/deal.js -> src/core/engine.js -> src/core/deal.js`

## Hyperedges (group relationships)
- **Three positioning claims** — product_secrets_server, product_three_languages, product_zero_setup [EXTRACTED 1.00]
- **Three screens of The Long Table app flow** — assets_preview_home_screen, assets_preview_clues_screen, assets_preview_word_packs_screen [EXTRACTED 1.00]
- **Community pack pipeline** — readme_community_library, src_content_words_community_readme_pack_format, src_content_words_community_readme_add_command, agents_community_pack_flow [INFERRED 0.85]
- **Change verification ladder** — standards_checks, standards_fingerprint, standards_definition_of_done, _github_pull_request_template_checklist [INFERRED 0.85]

## Communities (60 total, 3 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.14
Nodes (18): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+10 more)

### Community 0 - "custom.js"
Cohesion: 0.23
Nodes (15): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+7 more)

### Community 1 - "Room Server"
Cohesion: 0.06
Nodes (54): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+46 more)

### Community 2 - "Local Storage and Room Client"
Cohesion: 0.06
Nodes (84): App(), IconBoard, LIB_LANG_KEY, read(), readHash(), StringBoard, write(), PHASE (+76 more)

### Community 3 - "String Board"
Cohesion: 0.31
Nodes (10): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+2 more)

### Community 4 - "every-room.mjs"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 5 - "strings.js"
Cohesion: 0.17
Nodes (14): AMBIENT, bindings(), NOT_SOURCE, stripNonCode(), unresolvedNames(), answers(), askedKeys(), BUILT_AT_RUNTIME (+6 more)

### Community 7 - "community.test.js"
Cohesion: 0.17
Nodes (14): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, parsePairs(), WORD_LANGUAGES (+6 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.09
Nodes (25): name, runs-on, steps, jobs, browser, tests, node, name (+17 more)

### Community 10 - "server/store.js"
Cohesion: 0.25
Nodes (8): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord()

### Community 11 - "ref_node_assert"
Cohesion: 0.18
Nodes (5): PACK_LIMITS, builtAtRuntime(), errorCodesInSource(), root, here

### Community 12 - "Every-Screen Browser Sweep"
Cohesion: 0.16
Nodes (12): dealAndReveal(), dist, fail(), here, moved, newest(), openPage(), root (+4 more)

### Community 13 - "Pages Deployment"
Cohesion: 0.06
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 14 - "Icon and Stylesheet Checks"
Cohesion: 0.15
Nodes (16): inPublic(), linkedFiles(), manifestIcons(), missing(), PNG_MAGIC, pngSize(), cssFilesIn(), parseStrictly() (+8 more)

### Community 15 - "Share-a-Pack Issue Form"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 16 - "strings/index.js"
Cohesion: 0.17
Nodes (9): detectLanguage(), LanguageProvider(), supported(), inFlight, LOADERS, loadStrings(), stringsReady(), startIn (+1 more)

### Community 17 - "STRINGS"
Cohesion: 0.20
Nodes (9): translator(), FALLBACK_LANG, LANGUAGES, STRINGS, localeNumber(), numbers, resolveKey(), LANGS (+1 more)

### Community 18 - "Coverage Reporting"
Cohesion: 0.12
Nodes (14): all, floorsFile, isHarness(), isTest(), measured, MODULES, order, out (+6 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.18
Nodes (15): voteOut(), chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction() (+7 more)

### Community 20 - "Vote and Round Outcomes"
Cohesion: 0.29
Nodes (13): resolveVote(), tally(), publicImposterCount(), buildPublicState(), canCall(), isAlive(), isImposter(), isImposterSide() (+5 more)

### Community 21 - "Themes and String Checks"
Cohesion: 0.14
Nodes (19): read(), systemMode(), ThemeContext, ThemeProvider(), ALL, contrast(), css, here (+11 more)

### Community 22 - "presets.test.js"
Cohesion: 0.42
Nodes (7): DEFAULT_CONFIG, closestPreset(), PRESET_KEYS, presetFor(), PRESETS, same(), TABLE

### Community 23 - "PackLibrary.jsx"
Cohesion: 0.07
Nodes (37): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), wordsReady() (+29 more)

### Community 24 - "engine.test.js"
Cohesion: 0.15
Nodes (24): EMPTY_HISTORY, applyAll(), deals(), FIVE, one(), OURS, revealAll(), roleIds() (+16 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "PackEditor.jsx"
Cohesion: 0.29
Nodes (9): cache, files, SHARE_URL, shareLink(), AiPrompt, COUNTS, EMOJI, PackEditor() (+1 more)

### Community 28 - "Word Pack Request Form"
Cohesion: 0.13
Nodes (14): description, label, options, placeholder, body, attributes, id, type (+6 more)

### Community 29 - "Style Checks"
Cohesion: 0.17
Nodes (15): sourceFiles(), classesRendered(), classesStyled(), classPrefixes(), unusedClasses(), braces(), code(), gateAt (+7 more)

### Community 30 - "Project Standards"
Cohesion: 0.17
Nodes (15): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.x screens and endings sweeps, Checks, Code, Rules live in src/core, pure (+7 more)

### Community 31 - "changelog.test.js"
Cohesion: 0.38
Nodes (7): hasNews(), noteKey(), RELEASES, since(), pkg, VERSION, Changelog()

### Community 32 - "Design System Overview"
Cohesion: 0.13
Nodes (15): Colors, Design System: The Long Table, Do's and Don'ts, Elevation & Depth, Hierarchy, Layout, Named Rules, Named Rules (+7 more)

### Community 33 - "Product Context"
Cohesion: 0.10
Nodes (20): 1.18.0 custom word packs and share codes, Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Free and highly customisable, Imposter game, The Long Table (product) (+12 more)

### Community 34 - "Special Roles"
Cohesion: 0.26
Nodes (7): BY_ID, endingFor(), ROLE, ROLES, roleSpec(), SPECIAL_ROLES, winsWithImposters()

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

### Community 39 - "lint.test.js"
Cohesion: 0.38
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 40 - "Content licence"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "Settings.jsx"
Cohesion: 0.10
Nodes (36): Roles(), imposterHint(), HowMany(), WhatTheySee(), WhetherTheyKnow(), ClueTimer(), Rounds(), Presets() (+28 more)

### Community 43 - "layout.mjs"
Cohesion: 0.38
Nodes (6): here, LAYOUTS, measure(), SHOTS, slug(), snapshot()

### Community 45 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (32): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+24 more)

### Community 56 - "Sound Engine Tests"
Cohesion: 0.24
Nodes (5): events, FakeAudio, made, node(), param()

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 63 - "Round Screens and Local Storage"
Cohesion: 0.08
Nodes (74): react, playerById(), PartyHub(), Scoreboard(), WinValues(), useWords(), CallButton(), CallPanel() (+66 more)

### Community 64 - "Verify, Layout and Icon Tools"
Cohesion: 0.09
Nodes (13): args, file, here, { lines, text, hash }, here, ICONS, PUBLIC, canBuild (+5 more)

### Community 65 - "Dealing Roles and Words"
Cohesion: 0.16
Nodes (26): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+18 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icons and Lobby Parts"
Cohesion: 0.07
Nodes (68): IconBoard(), ICONS, hintLine(), PlayerList(), ICONS, PackChip(), RoleCard(), GameOverCard() (+60 more)

### Community 75 - "Error Reporting"
Cohesion: 0.15
Nodes (22): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), described(), facts, failures (+14 more)

### Community 88 - "Game Reducer and Strict Mode"
Cohesion: 0.12
Nodes (26): createGame(), reduce(), clueRound(), cluesThisRound(), currentTurn(), publicState(), deepFreeze(), guard() (+18 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 445 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Project Standards` to `custom.js`, `Dealing Roles and Words`, `Product Context`, `Tavern Redesign`, `Security Policy`, `Game Reducer and Strict Mode`, `Release History`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Release History` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Round Screens and Local Storage` to `Local Storage and Room Client`, `String Board`, `Icons and Lobby Parts`, `Build Dependencies`, `Settings.jsx`, `Error Reporting`, `strings/index.js`, `Themes and String Checks`, `PackLibrary.jsx`, `PackEditor.jsx`, `changelog.test.js`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.06416275430359937 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `custom.js` to `Dealing Roles and Words`, `Local Storage and Room Client`, `Project Standards`, `PackLibrary.jsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Local Storage and Room Client` be split into smaller, more focused modules?**
  _Cohesion score 0.05562579013906448 - nodes in this community are weakly interconnected._