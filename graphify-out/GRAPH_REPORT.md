# Graph Report - The-Long-Table  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1591 nodes · 4507 edges · 68 communities (65 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e630008c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Release History
- Room and Ending Browser Sweeps
- Room Server
- Room Client and Session Store
- Pack Lint
- Pack Store and Library
- Style Checks
- Custom Pack Codes
- Build Dependencies
- Continuous Integration
- Community Pack Tool
- Game Screens and Table Scene
- Every-Screen Browser Sweep
- Pages Deployment
- Icon and Stylesheet Checks
- Share-a-Pack Issue Form
- Strict Mode Checks
- Motion
- Coverage Reporting
- Randomised Game Fuzzing
- Engine Tests and Game Helpers
- Dependency Review Workflow
- Word Pools and Fingerprint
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
- Role Cards and Role Library
- String Board
- Votes, Outcomes and Scoring
- attributes
- Standards and Changelog
- Code of Conduct
- Pack Library Screens
- Roadmap
- Source Checks
- Sound Tests
- Pack Sharing and Icons
- Pack Search
- Design Components
- Layout Snapshots
- Motion Timing
- Feature Request Form
- roles/community/README.md
- Dependabot Config
- Translation
- Imposter Count and Role Rules
- Issue Template Links
- Icon Set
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

## Communities (68 total, 3 thin omitted)

### Community -1 - "Release History"
Cohesion: 0.15
Nodes (17): CHANGELOG, Legal lobby could deal a lost game, Broadcast seed leak bug, 1.0.0 first working game, 1.13.0 light/dark and themes, 1.15.0 optional roles and scoring, 1.16.0 win payouts and clean sweep, 1.1.0 three languages and hold-to-reveal (+9 more)

### Community 0 - "Room and Ending Browser Sweeps"
Cohesion: 0.07
Nodes (31): choose(), dealAndReveal(), declare(), dist, here, newest(), openGame(), PLANS (+23 more)

### Community 1 - "Room Server"
Cohesion: 0.07
Nodes (52): aRoom(), same(), callerOf(), Limit, LIMITS, _resetLimits(), sweepLimits(), withServer() (+44 more)

### Community 2 - "Room Client and Session Store"
Cohesion: 0.05
Nodes (50): flush(), fromRecord(), here, load(), save(), saveNow(), STORE_PATH, toRecord() (+42 more)

### Community 3 - "Pack Lint"
Cohesion: 0.52
Nodes (6): foldLatinAccents(), INFLECTIONS, lintPack(), lintPacks(), normalise(), sameWordDifferentEnding()

### Community 4 - "Pack Store and Library"
Cohesion: 0.36
Nodes (8): LIB_LANG_KEY, read(), write(), PACK_VERSION, Library(), loadPacks(), savePacks(), unwrap()

### Community 5 - "Style Checks"
Cohesion: 0.20
Nodes (10): braces(), code(), gateAt, here, index, motion, parts, projectRoot (+2 more)

### Community 7 - "Custom Pack Codes"
Cohesion: 0.21
Nodes (17): buildPack(), clean(), CODE_VERSION, decodePack(), encodePack(), fromBase64(), hasAWord(), isCustomPackId() (+9 more)

### Community 8 - "Build Dependencies"
Cohesion: 0.06
Nodes (34): author, dependencies, react@^19.2.0, react-dom@^19.2.0, description, devDependencies, vite@^8.4.0, @vitejs/plugin-react@^6.3.0 (+26 more)

### Community 9 - "Continuous Integration"
Cohesion: 0.08
Nodes (27): name, runs-on, steps, jobs, browser, tests, node, name (+19 more)

### Community 10 - "Community Pack Tool"
Cohesion: 0.16
Nodes (16): clean(), CREDIT_MAX, readCommunityPack(), slugFor(), KEYS, root, PACK_LIMITS, WORD_LANGUAGES (+8 more)

### Community 11 - "Game Screens and Table Scene"
Cohesion: 0.06
Nodes (100): react, packById(), playerById(), PartyHub(), EndGameButton(), hintLine(), PlayerList(), Scoreboard() (+92 more)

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

### Community 16 - "Strict Mode Checks"
Cohesion: 0.33
Nodes (6): deepFreeze(), guard(), isStrict(), setStrict(), strict, table()

### Community 17 - "Motion"
Cohesion: 0.50
Nodes (4): Motion, The plan (owner, 2026-11-26, issue #103), Vocabulary (tokens in `tokens.css`), Where it is used

### Community 18 - "Coverage Reporting"
Cohesion: 0.10
Nodes (15): all, floors, floorsFile, isHarness(), isTest(), measured, MODULES, order (+7 more)

### Community 19 - "Randomised Game Fuzzing"
Cohesion: 0.13
Nodes (20): chaosAction(), FIRST, NAMES, PHASES, ROLE_IDS, RUNS, sensibleAction(), someAction() (+12 more)

### Community 20 - "Engine Tests and Game Helpers"
Cohesion: 0.13
Nodes (24): createGame(), EMPTY_HISTORY, applyAll(), reduce(), clueRound(), deals(), FIVE, one() (+16 more)

### Community 21 - "Dependency Review Workflow"
Cohesion: 0.07
Nodes (30): if, name, runs-on, steps, jobs, audit, review, name (+22 more)

### Community 22 - "Word Pools and Fingerprint"
Cohesion: 0.18
Nodes (16): wordsReady(), DEFAULT_WORD_LANG, packsFor(), pairCount(), poolFor(), buildPublicState(), cluesThisRound(), currentTurn() (+8 more)

### Community 23 - "Word Loading"
Cohesion: 0.13
Nodes (15): BUILTIN_LANGUAGES, _forgetWords(), inFlight, loadAllWords(), loaded, LOADERS, loadWords(), _forgetWords() (+7 more)

### Community 24 - "ref_node_assert"
Cohesion: 0.10
Nodes (15): roleFileFor(), KEYS, root, files(), src, PRESET_KEYS, TABLE, here (+7 more)

### Community 25 - "Room Hosting Configuration"
Cohesion: 0.17
Nodes (11): key, value, services, buildCommand, envVars, healthCheckPath, name, plan (+3 more)

### Community 26 - "Bug Report Form"
Cohesion: 0.13
Nodes (14): description, label, options, render, body, attributes, id, type (+6 more)

### Community 27 - "README"
Cohesion: 0.13
Nodes (16): 1.24.0 rooms survive restart, rate limits, Code of Conduct, Contributor Covenant, Contributing, Report a problem, Send a change, Playtest guide, One site, shared table, many games (+8 more)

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
Cohesion: 0.20
Nodes (19): dealRoles(), decoyFor(), hintFor(), makePlayerId(), nextHistory(), pickImposters(), pickWord(), recentWordWindow() (+11 more)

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

### Community 38 - "Content licence"
Cohesion: 0.25
Nodes (8): Community pack intake, Word packs under CC BY-NC-SA 4.0, Content licence, Code under MIT, What this licence does not cover, npm run community add, Community packs, Community pack JSON format

### Community 39 - "Saved Games and Names"
Cohesion: 0.12
Nodes (35): MAX_PLAYERS, nameProblem(), LocalGame(), Resume(), clearGame(), CLUE_TIMER_KEY, CONFIG_KEY, GAME_KEY (+27 more)

### Community 40 - "CodeQL Workflow"
Cohesion: 0.08
Nodes (26): name, permissions, runs-on, steps, strategy, jobs, analyze, language (+18 more)

### Community 41 - "Security Policy"
Cohesion: 0.25
Nodes (7): Secrets never leave the server, Private vulnerability reporting, Reporting a vulnerability, Secrecy at the table is the vulnerability, Security policy, Supported versions, publicState strips secrets

### Community 42 - "Role Cards and Role Library"
Cohesion: 0.08
Nodes (44): files, loadCommunityRoles(), clean(), communityRoleId(), CREDIT_MAX, readCommunityRole(), SHARE_ROLE_URL, shareRoleLink() (+36 more)

### Community 43 - "String Board"
Cohesion: 0.31
Nodes (10): FILTERS, StringBoard(), StringRow(), compareAll(), compareKey(), hasTrouble(), placeholdersIn(), placeholderTrouble() (+2 more)

### Community 44 - "Votes, Outcomes and Scoring"
Cohesion: 0.25
Nodes (18): advanceAfterVerdict(), finish(), resolveOutcome(), resolveVote(), tally(), endingFor(), roleSpec(), winsWithImposters() (+10 more)

### Community 45 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, render, value, body, attributes, id (+9 more)

### Community 46 - "Standards and Changelog"
Cohesion: 0.15
Nodes (16): Pull request template, PR checklist, Keep a Changelog / semver, 1.20.0 six-folder refactor, 1.21.0 error screen and safe reports, Checks, Code, Rules live in src/core, pure (+8 more)

### Community 47 - "Code of Conduct"
Cohesion: 0.17
Nodes (12): 1. Correction, 2. Warning, 3. Temporary Ban, 4. Permanent Ban, Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Guidelines (+4 more)

### Community 48 - "Pack Library Screens"
Cohesion: 0.32
Nodes (14): loadCommunity(), Packs(), WordLanguage(), WordLanguageList(), AdultBadge(), PackFace(), Marked(), PackLibrary() (+6 more)

### Community 49 - "Roadmap"
Cohesion: 0.21
Nodes (14): Site-wide customization promise, ROADMAP, Candidate games, Decisions to settle before broad extraction, Delivery plan, Direction, Later, Now (+6 more)

### Community 50 - "Source Checks"
Cohesion: 0.13
Nodes (23): PRESETS, builtAtRuntime(), errorCodesInSource(), root, AMBIENT, bindings(), NOT_SOURCE, sourceFiles() (+15 more)

### Community 51 - "Sound Tests"
Cohesion: 0.24
Nodes (5): events, FakeAudio, made, node(), param()

### Community 52 - "Pack Sharing and Icons"
Cohesion: 0.31
Nodes (6): cache, files, SHARE_URL, shareLink(), EMOJI, PACK_ICONS

### Community 53 - "Pack Search"
Cohesion: 0.42
Nodes (6): filterPack(), matchAt(), shelfFor(), en, food, th

### Community 54 - "Design Components"
Cohesion: 0.08
Nodes (31): Reduced motion single media block, Unreleased: sound, community packs, settings sheet, Accent follows the wood rule, Banners and Dialogs, Buttons, Choices, Components, Twelve player emblems (+23 more)

### Community 55 - "Layout Snapshots"
Cohesion: 0.38
Nodes (6): here, LAYOUTS, measure(), SHOTS, slug(), snapshot()

### Community 56 - "Motion Timing"
Cohesion: 0.60
Nodes (3): motionMs(), toMs(), exitMs()

### Community 59 - "Feature Request Form"
Cohesion: 0.15
Nodes (12): description, label, body, attributes, id, type, validations, description (+4 more)

### Community 62 - "Dependabot Config"
Cohesion: 0.13
Nodes (14): patterns, actions, minor-and-patch, vite, update-types, interval, updates, directory (+6 more)

### Community 64 - "Translation"
Cohesion: 0.14
Nodes (11): translator(), FALLBACK_LANG, inFlight, LANGUAGES, LOADERS, STRINGS, localeNumber(), numbers (+3 more)

### Community 65 - "Imposter Count and Role Rules"
Cohesion: 0.15
Nodes (26): ownRoleCards(), everWithImposters(), loner, lookout, autoImposterCount(), DECOY, DEFAULT_CONFIG, IMPOSTERS_AUTO (+18 more)

### Community 66 - "Issue Template Links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 67 - "Icon Set"
Cohesion: 0.05
Nodes (80): Icons, IconBoard(), ICONS, closestPreset(), presetFor(), same(), ClueTimer(), Rounds() (+72 more)

### Community 69 - "Themes"
Cohesion: 0.14
Nodes (19): read(), systemMode(), ThemeContext, ThemeProvider(), ALL, contrast(), css, here (+11 more)

### Community 75 - "Error Reporting"
Cohesion: 0.11
Nodes (33): ErrorBoundary, ErrorScreen(), FailureNotice(), breadcrumbs, currentSecrets(), describe(), described(), facts (+25 more)

## Knowledge Gaps
- **27 isolated node(s):** `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal`, `1.25.0 languages fetched on demand`, `1.5.0 rounds and clue grid` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 528 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Invariants` connect `Standards and Changelog` to `Imposter Count and Role Rules`, `Product Context`, `Custom Pack Codes`, `Security Policy`, `Word Pools and Fingerprint`, `Agent Instructions`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **What connects `1.0.0 first working game`, `1.13.0 light/dark and themes`, `1.1.0 three languages and hold-to-reveal` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Room and Ending Browser Sweeps` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Game Screens and Table Scene` to `Imposter Count and Role Rules`, `Room Client and Session Store`, `Icon Set`, `Pack Store and Library`, `Themes`, `Saved Games and Names`, `Build Dependencies`, `Role Cards and Role Library`, `Error Reporting`, `String Board`, `Pack Library Screens`, `Pack Sharing and Icons`, `Motion Timing`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Room Server` be split into smaller, more focused modules?**
  _Cohesion score 0.0684811237928007 - nodes in this community are weakly interconnected._
- **Why does `validatePack()` connect `Custom Pack Codes` to `Standards and Changelog`, `Pack Store and Library`, `Word Pools and Fingerprint`, `Dealing`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Room Client and Session Store` be split into smaller, more focused modules?**
  _Cohesion score 0.05246913580246913 - nodes in this community are weakly interconnected._