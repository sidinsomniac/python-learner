# Parseltongue Academy: Handoff Guide

This is everything you need to carry on building the game somewhere else: on your own machine, in a new Claude session, or with another tool. Read it alongside the design documents listed in section 10.

> **Keep this guide current.** Whoever works on the project, wherever they work, must update this file **in the same commit** as any change that affects it, and add a line to the change log in §13:
> - what's built, what's next, and counts;
> - formats, rules, commands, and branch names.
>
> That way anyone coming back, including the original Claude session, can `git pull` and read §13 to catch up. If work moves to a new branch, say so in §2 **and** push that note to the old branch too, so the trail isn't lost.

---

## 1. What this is

**Parseltongue Academy** is a Harry Potter–themed game for learning Python, from beginner to expert. It runs entirely in the browser.

**How Professor Ashwood teaches.** She never hands over the answer. She uses:
- guiding questions;
- pseudocode;
- pointers to the flaw in your thinking;
- similar-but-different examples.

**How the game is structured:**
- Seven "Years", each with its own mystery, ending in a Trial.
- Every lesson has a story scene, a lecture with checkpoint questions, and three exercises:
  - 🌱 a warm-up;
  - 🔥 a core challenge that always has a twist;
  - ⭐ an optional Outstanding challenge.
- Every exercise gets an O.W.L. grade.
- After you pass, Professor Snape reviews your code. Acting on his remarks earns an O.

**What the owner asked for, which future work should keep:**

| Request | Detail |
|---|---|
| Difficulty | **Medium**: challenging, never blocking. The owner playtested this and called it "perfect". |
| Pace | Start from zero ("I'm a noob"), then climb steadily to expert. Data structures and algorithms come later, with walkthroughs. |
| Goals (2026-10-02) | The owner is an experienced **front-end (JS/TS) developer**. From Year 4, give **equal weight** to **★ interview prep** (patterns, data structures) and **🛠 practical Python** for **backend APIs** (JSON, HTTP, FastAPI, async) and **AI/LLM apps and agents**. Don't spend lessons on what a TS developer already knows, and don't drop tuples or sets: they're interview-core. See `docs/curriculum.md`, "Who this is for". |
| Story | Harry Potter flavour: an original mystery each year with the canon cast, plenty of easter eggs, and rich immersion. |
| AI professor | Claude **and** DeepSeek API keys, both optional. Keys stay in the browser and are never exported. |
| Background music (2026-10-02) | Music should play **subtly in the background, with no visible player**. Tracks come from the project's `music/` folder. Everything in it except its README is git-ignored, so personal copies stay local. The owner will make original tracks later, and they'll be un-ignored there to ship with the build. **Never extract audio from YouTube or other services into the project.** |
| Living backgrounds | **18 random presets** (10 at first, plus 8 more on 2026-10-02 at the owner's request: richer and higher quality), deliberately **not** tied to particular years. Subtle mouse parallax and a cross-fade between presets. No animation library. |
| Story scenes | A modal you click through or skip, which then stays on the page as a "📜 Story" card. |
| Delivery | One Year at a time: write the year's script in `docs/story.md` first, then its content, then commit and push. |

## 2. Where the code lives

| Item | Value |
|---|---|
| Repository | https://github.com/sidinsomniac/python-learner |
| Working branch | `claude/python-learning-game-design-ofpdni`. All work so far is here, and no pull request has been opened. |
| Main commits | `e5339d5` First Year slice → `af6c995` Year 1 rebuilt → `b93b465` economy and living castle → `efb9c39` Year 2 → `fab1383` Year 3 script → `fd2b732` Year 3 engine → `36a1146`, `5ccdabf`, `5b9a602`, `384408e` Year 3 content (batches A–D) |

To get it on a new machine:
```bash
git clone https://github.com/sidinsomniac/python-learner
cd python-learner
git checkout claude/python-learning-game-design-ofpdni
npm install            # Node 22 was used
npm run dev            # copies Pyodide into public/pyodide, then starts Vite
```

## 3. Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server (Vite). Your save is stored **per address**: `localhost:5173` and `localhost:5174` each keep a separate save. |
| `npm run build` | Typecheck (`tsc -b`) plus a production build into `dist/` |
| `npm run typecheck` | TypeScript only |
| `npm test` | Unit tests (Vitest). **156** pass at the moment, including `src/runtime/harness.test.ts`, which runs the real grader in Pyodide. |
| `npm run validate-content` | Runs every exercise through real Python (Pyodide in Node). **85 lessons, 259 exercises and 32 Auror cases** pass at the moment. `-- auror` checks only the Auror Academy. Add a lesson id prefix to check only part of the content, e.g. `-- y2-l03`. |
| `npm run e2e` | Browser tests (Playwright). Builds, then serves on port 4173. Set `CHROMIUM_PATH=/path/to/chromium` to use a Chromium you already have (on a Mac with Chrome: `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`). **55** pass at the moment, 14 of them screenshot tests. Service workers are blocked in e2e (`playwright.config.ts`) except in the `offline` test, so `page.route` still sees every request. |
| `npm run e2e:update` | Refreshes the screenshot baselines in `e2e/visual.spec.ts-snapshots/` after a **deliberate** visual change. Look at the new PNGs before committing them. Baselines are per platform (`-darwin.png`): on another OS, run this once and commit the new set. The tolerance is tight (100 pixels, colour threshold 0.05), because dark-on-dark changes slip under Playwright's defaults. Backdrops are off through reduced motion; the Python chip and due badge are masked. Shared seeding helpers live in `e2e/helpers.ts`. |

Before every push, run all four: `validate-content`, `test`, `build` and `e2e`.

## 4. Technology

| Area | Tools |
|---|---|
| App | Vite 8, React 19, TypeScript 7 |
| State | zustand 5 with `persist`, saving to localStorage |
| Editor and text | CodeMirror (`@uiw/react-codemirror`), `marked`, `js-yaml` |
| Python | **Pyodide 314**, running in a module web worker (`src/runtime/pyodide.worker.ts`). A spell that hangs is stopped by a timeout that terminates and restarts the worker. Pyodide's files are copied into `public/pyodide` by `scripts/copy-pyodide.mjs`. That folder is gitignored. |
| AI professor | Calls Claude directly from the browser. DeepSeek goes through the Vite dev proxy, so it **only works with `npm run dev`**. Code is in `src/mentor/llm.ts`, `prompt.ts` and `leakGuard.ts`; `leakGuard` stops the AI's replies from revealing solution code. |

## 5. Code map

```
src/engine/
  types.ts      Lesson, Exercise, Year (with theme), ReviewCard, ExerciseRecord, ...
  content.ts    loads content/** with import.meta.glob; exports YEARS, LESSONS, EXERCISES,
                REVIEW_CARDS, CAST
  progress.ts   levels (xpForLevel = 50*(L-1)*L, MAX_LEVEL 20; levelBonus/scaled: +3% Galleons and
                house points per level, XP unscaled), grades, unlocking,
                skip rules and cost, review-rule switch-on points
  perks.ts      what equipped items do: pure functions (exerciseGalleons, duelGalleons, ratSavesStreak...);
                descriptions are the `perk` lines in src/lore/shop.ts
  store.ts      zustand store useGame (the save) and useFx (pop-ups and effects, not saved);
                migrateSave, exportSave
  review.ts     Time-Turner spaced repetition (intervals 1/3/7/16/35 days)
  duel.ts       Dueling Club opponents and scoring (seeded random number generator)
  ambience.ts   the 18 background presets, plus BANNER_PRESETS (4 more, only while that banner is
                equipped); pickPreset never repeats one back to back
  pensieve.ts   stackFrames: how the Pensieve folds a deep call stack
src/lore/       shop.ts (items, learning aids), levels.ts (LEVEL_REWARDS, feature unlocks),
                badges.ts, lore.ts (titles, YEAR_NAMES), easterEggs.ts
src/ui/BackgroundMusic.tsx  quiet background music from music/ (fade in after the first click,
                shuffled loop, fade out when hidden or muted) and the 🎵 header switch
src/engine/music.ts  TRACKS (an import.meta.glob of music/*), trackTitle, shuffleOrder, DEFAULT_MUSIC
music/          drop audio files here (git-ignored except README.md)
src/mentor/cardsmith.ts  writes fresh Time-Turner cards with the AI (consent only): rankWeakest, forgeCards
                (candidates -> gates -> blind check for choice cards -> up to 3, mixed types);
                prompts in cardPrompt.ts; askJson/parseJsonReply in llm.ts
src/mentor/cardCheck.ts  quality gates for AI-written Time-Turner cards: FEATURES (which lesson teaches
                each piece of syntax), forbidden things, parseCard, runCheck (Python decides),
                notUseful, fingerprint
src/ui/editorThemes.ts  the coded editor themes (palette -> CodeMirror theme + HighlightStyle at
                Prec.highest); their moving layers are CSS under .editor-<value>
src/ui/wand/     wand effects while typing (Canvas 2D, no library): effects.ts (the 7 effects:
                spawn/advance are pure and tested, drawFx draws), drawWand.ts (the wand at the
                cursor), WandOverlay.tsx (useWandFx: a CodeMirror updateListener plus an overlay
                canvas; the loop sleeps when idle). Wired into CodeEditor in parts.tsx
src/ui/backdrop/  the living backgrounds, as hand-written Canvas 2D:
                engine.ts (cached glow sprites, additive light, parallax, quality scaling),
                classic.ts (the first 10 presets), magic.ts (8 more), banners.ts (the 4 banner presets),
                sparkles.ts (twinkling sparkles shared with the Elder Wand),
                creatures.ts (the Patronus stag with a jointed gallop, and snowy owls with
                articulated wings and beat-and-glide flight)
src/runtime/
  harness.py    the Python grader (section 7), the desk of files, the Pensieve tracer
  harness.test.ts  runs harness.py in Pyodide: desk files, call stack, Snape's rules
src/ui/Header.tsx  two-tier header: the student's banner (house pennant, name + title, XP potion
                 vial, companions, purse, Python/music/settings) and the nav rail (NAV_GROUPS:
                 Castle / Practice / Your Trunk, aria-current from useRoute). Below 1260px tabs
                 stack icon over a short label; the rail scrolls rather than wraps.
src/ui/         App (routes, year theme variables), MapView (Great Hall), LessonView,
                Cutscene (story pop-ups), Ambience (weather canvas), Shop, TimeTurner,
                DuelingClub, Pensieve (line-by-line replay), Settings, ...
scripts/validate-content.mjs   the content rules (section 8)
e2e/game.spec.ts               browser tests; seed() writes a save straight into localStorage
```

**Routes:**

| Route | Screen |
|---|---|
| `#/` | the Great Hall |
| `#/lesson/<id>` | a lesson |
| `#/casefile` | the Case File |
| `#/spellbook` | the Spellbook |
| `#/shop` | Diagon Alley |
| `#/time-turner` | the Time-Turner |
| `#/dueling-club` | the Dueling Club |
| `#/trophies` | the Trophy Room |
| `#/settings` | Settings |

## 6. Content format: adding a lesson or a year

```
content/
  cast.yaml               speakers: id -> { name, portrait emoji }
  review-rules.yaml       Snape rule -> the lesson id where it switches on
  year-N/year.yaml        year, title, mystery, theme {mood, gold, gold2, bg, bg2, card,
                          card2, line}, intro (the prologue scene)
  year-N/NN-folder/
    lesson.yaml           id, year, order (unique within the year), number (or R1 / Trial),
                          kind (lesson | revision | trial), part {n, of}, title, location,
                          concepts, exercises [warmup, core, outstanding] (or r1-r3 / stage1-4),
                          scene, outro, clue, optional files (for the lecture's "Try it" blocks)
    lecture.md            Markdown. ```python blocks get "Try it" buttons;
                          ```checkpoint blocks (q / options / answer / why) become quiz questions
    spellbook.md          the notes page the student unlocks (ordinary lessons only)
    <slot>.yaml           tier, type (practice | repair | divination | scramble), title, twist,
                          task, starter, tests, hints {nudge, question, pseudocode, flaw,
                          analogous}; divination exercises use `snippet`, scrambles use `lines`;
                          optional `files: {name: text}` are laid on the desk (Year 3 on)
    <slot>.solution.py    reference solution: used by the validator, never sent to the browser
    review.yaml           2-4 cards: choice, predict, bug (spot the faulty line) or complete (pick
                          the missing line). At least one choice. See exercise-design.md §Time-Turner
```

**Lesson ids:**
- `y2-l03a` is Year 2, lesson 3, part a.
- `y2-r1` is a revision lesson; `y2-trial` is the Trial.
- Exercise ids are `<lessonId>.<slot>`, e.g. `y2-l03a.core`.

**Story placeholders:** `{name}` in a scene line is replaced by the player's name.

**Auror Academy cases** (interview problems) live in `content/auror/<NN-pattern>/`:
- `pattern.yaml` holds `title`, `icon`, `order` and `blurb`.
- Each case is `<slug>.yaml` plus `<slug>.solution.py`. The YAML is a function-style exercise (`title`, `task`, `starter`, `tests`, `hints`) plus:
  - `requires`: the lesson that unlocks it, and whose Snape rules apply;
  - `leetcodeLike`: the well-known problem it resembles. The text and tests must be original;
  - `complexity`: `{q?, options, answer, why}`, the question asked after solving;
  - optional `order` and `difficulty`.
- Loaded by `src/engine/auror.ts`, only from lazy screens, into the `auror` chunk. Each case becomes a one-exercise `Lesson` with `rulesFrom: requires`, and its exercise id is `auror-<slug>.case`.
- The validator runs the same coded checks as a core exercise (`checkCoded`).
- `src/engine/auror.test.ts` runs every solution through the `cardCheck` `FEATURES` scope gate. **`requires` must be a lesson that has taught every piece of syntax the solution uses.** For example, `Counter` means `y2-l10` or later.

## 7. Grader helpers for `tests` (from `src/runtime/harness.py`)

| Helper | What it does |
|---|---|
| `run_student(inputs, allow_error=False)` | Runs the student's code. Returns `.stdout`, `.lines` and `.ns` (the variables). |
| `run_with(name=value, ...)` | Runs the code with a starting line like `name = ...` swapped for another value, so the student can't just print a memorised answer. |
| `student_function(name)` | Gets the function the student defined. |
| `call(fn, *args, **kw)` | Calls it safely: a crash counts as the **student's** error and reports their line number, and a runaway loop is stopped. |
| `printed()` | What the last `call` printed. Use it to insist on `return` rather than `print`. |
| `raised(fn, *args)` | Calls the function expecting an error. Returns `(type name, message)`, e.g. `("ValueError", "year must be 1-7")`, or `None` if nothing was raised. |
| `source()`, `tree()` | The student's code, as text or as a parsed tree. |
| `calls(name)`, `uses(ast.X)`, `count_nodes(...)` | Checks on the code's structure. |
| `recursive(name)` | Does the student's function `name` call itself? Pair it with `not uses(ast.For, ast.While, ast.comprehension)` for "no loops". |
| `timed(...)`, or `time.perf_counter()` in a test | Speed tests. |
| `write_files({name: text})` | Replaces every file on the desk, so the spell meets a file it has never seen (the file version of `run_with`). |
| `read_file(name)` | The text of a file on the desk, e.g. one the spell wrote, or `None`. |
| `check(condition, "guiding question")` | Fails the test with your question. **Always phrase failures as questions, never as fixes.** |

Tests run in order and stop at the first failure.

**The desk (Year 3 on).** The spell's working folder is `/tmp/desk` in Pyodide's in-memory filesystem. Every run, every test function and every Pensieve replay starts from a **fresh desk** holding exactly the exercise's `files`. The browser passes `files` through `python.run/grade/trace` to the worker, and then to `run_json`, `grade_json` and `trace_json`. The player sees the files in a "📂 On the desk" panel.

**The Pensieve's call stack (Year 3 on).** Each step of `trace_json` carries `stack` (the learner's frames, outermost first), and every `return` from a learner's function is a step of its own with `event: "return"` and `value`. A function that crashes gets no return step. The default recursion limit of 1000 is kept: it works under the step guard, and the error translator asks about the base case when a `RecursionError` happens.

**From Year 2, Lesson 7 onwards, exercises are function-style:** tests call the student's functions.

**Snape's review rules** live in `REVIEW_RULES` in `harness.py`. Each one switches on at the lesson given in `content/review-rules.yaml`, and reference solutions must pass every rule that is active at that point:
- `enumerate-counter`: from y2-l02
- `dict-keys`: from y2-l03a
- `append-comprehension`: from y2-l06a
- `mutable-default`: from y2-l09
- `bare-except` (a bare `except:`, or `except Exception: pass`): from y3-l01a
- `open-without-with`: from y3-l02
- `lambda-assign` (`f = lambda ...`) and `needless-lambda` (`key=lambda s: len(s)`): from y3-l03
- A new rule goes into `review-rules.yaml` in the same commit as its lesson, because the validator rejects a rule that starts at an unknown lesson.
- plus the Year 1 rules (unused variable, shadowed built-in, `str()` inside an f-string, comparing with `== True`, `range(len(...))`, `x = x + ...`, and others).

**Classes (Year 4 on):** `student_class(name)` returns the learner's class (with a "did you write `class Name:`?" question if it's missing). Make objects and call methods through `call()`, e.g. `c = call(Champion, "Fleur", "Beauxbatons")`, then `call(c.add_score, 7)`, so crashes are reported as the learner's.

**Owl Post, the fake HTTP service (Year 4 on).** `import owl_post` gives:
- `get(url, params=, headers=)` and `post(url, json=, params=, headers=)`, each returning a `Response`. A `Response` has `status_code`, `headers` (lower-cased keys), `.json()`, `.text`, `.ok` and `raise_for_status()`, which raises `OwlPostError`.
- `sleep(s)`, which moves a fake clock forward instantly, and `now()`.
- URLs may be a path (`/champions/cedric`) or `https://owlpost.ministry/...`. Any other host raises.
- **An exercise sets its service** with a hidden desk file, `.owlpost.json`, in `files:`. It maps `"METHOD /path"` (or just `"/path"` for GET) to:
  - a spec `{status, json, text, headers}`;
  - a list of specs, served in turn, with the last one repeating;
  - or `{pages: [[...], ...], key: "items"}` for `?page=N` pagination with a `next` link.
- **Tests can replace the routes** with `owl_routes({...})` (values may also be functions of the `Request`). They inspect calls with `owl_requests()` and the clock with `owl_clock()`.
- The service resets with the desk, before every run, test and Pensieve replay. Dot-files never show in the "On the desk" panel.

## 8. Content rules the validator enforces, and their traps

**The rules:**
- Every reference solution passes its tests **and** gets a clean review from Snape.
- No starter code already passes its tests.
- **No code example in the lecture solves a core or ⭐ challenge.**
- **No hint contains a solution line** of 12 characters or more. Lines the student can already see in the starter are exempt.
- Core challenges have at least 3 tests.
- Every scene speaker exists in `content/cast.yaml`.
- Checkpoints and review cards are well formed.
- Every ordinary lesson has 2–4 review cards.
- `files` is a map of names to text, with no absolute paths and no `..`. A lecture example may not open a file its lesson doesn't put on the desk.

**Traps learned the hard way:**
1. **Colons in YAML.** A plain value containing `: ` breaks the YAML (for example ``q: What does `{"a": 1}` do?``). Quote it, or use `>-`.
2. **`\n` inside `tests: |` blocks.** Write `\n`, not `\\n`: block scalars don't process escapes.
3. **The step limit.** The validator stops any spell after **200,000 executed lines** (`STEP_LIMIT`). Keep scale tests around 20,000–50,000 items.
4. **Hints that leak.** Pseudocode like `found = False` or `random.seed(seed)` counts as a solution line. Describe it in words: "remember that nothing is found yet". This includes **short structural lines in the analogous example**: `except ValueError:`, `except ValueError as err:` and `parts = line.split(",")` all count. Use a different error type or variable name in the example.
5. **Unpredictable output.** Predict cards and divination snippets must print the same thing every time. **Sort sets before printing them**, because string hashing is randomised.
6. **Wide code blocks.** Code in task text is cut off past about 60 characters. Put expected results on their own line, as `# -> result`.
7. **Starters that crash on load.** For repair exercises whose starter crashes at the top level, get the function with `run_student(allow_error=True).ns.get(name)`.
8. **Files are text.** In a `files:` map, give every file a `|` block or quoted text. A bare number, or a value with `: `, isn't text. To end a file without a final newline, use `|-`.
9. **Counting looks.** To insist on binary search, pass a `list` subclass that counts `__getitem__`, and charges `len(self)` for `__iter__`, `__contains__` and `index` (see `content/year-3/10-binary-search-1/core.yaml`). For a yes/no oracle, count the calls inside a closure and raise after the limit.
10. **Slow starters in scale tests.** An O(n²) starter is stopped by the validator's step limit (and by the 10-second timeout in the browser), so it fails as it should. Keep the reference solution's run under about 150,000 traced lines.
11. **A YAML value can't start with a backtick.** `` line: `sorted()` is... `` doesn't parse. Quote the whole value.
12. **Classes from separate runs are different classes.** `student_class("Room")` and `student_function("parse")` each run the learner's code again, so `Room.R9` from one isn't `is` the member the other made. Take related names from one run: `fn.__globals__["Room"]`, or `run_student().ns`. (A dataclass's generated `__init__` has no useful `__globals__`.)
13. **Slow C-level work hides from the step limit.** The validator counts *lines*, so a starter doing `x in a_list` inside a loop over 20,000 items can run for minutes before it's stopped. Use a set in the starter's slow version, so each step is quick and the step limit catches it.
14. **Imports in hints.** `from dataclasses import dataclass` in a hint's example counts as a solution line. Put the imports the solution needs in the **starter** (visible lines are exempt), and leave them out of the examples.
15. **Long linked chains crash Pyodide.** Freeing a chain of a few thousand nodes recurses in C and overflows the browser's stack ("Maximum call stack size exceeded"), which kills the interpreter for the rest of the run. Keep linked-list tests to about 1,000 nodes.
16. **Logging state outlives a run.** The harness resets logging handlers and levels with the desk, and runs capture **stderr** as well as stdout, so log lines show in the console. Tests that check logs attach their own handler to the named logger *after* the reset (see `y4-l11`'s `catching()` helper).
12. **"Write the checks" exercises.** To grade a student's tests, have them write `check_x(candidate)` returning True/False. The tests then pass it a correct version, which it must accept, and several deliberately broken versions, which it must reject (see `content/year-3/16-solving-problems`). Remember that `return False` is 12 characters, so it can't appear in a hint either.

## 9. Saves (localStorage)

- **Key:** `parseltongue-save-v1`.
- **Format:** `{"state": {...}, "version": 3}`. The current version is `SAVE_VERSION = 3`, in `src/engine/store.ts`.
- **How upgrades decide.** zustand only upgrades a stored save when its `version` is a number different from `SAVE_VERSION`. A save with no `version` is loaded as it is. `detectSaveVersion` (in `store.ts`) then judges the real version **from the contents**:
  - has `bestLevel` or `owned` → version 3;
  - has `exercises` → at least version 2;
  - has `completed` → version 1.

  So a mislabelled save can no longer go through the version-1 upgrade and lose its exercises. The version-3 upgrade also keeps owned items, and doesn't pay level rewards twice. Still write `"version": 3` when editing a save by hand.
- **Main fields:**
  - `name`, `house`, `xp`, `bestLevel`, `galleons`, `housePoints`
  - `exercises`: `{ "y1-l01.core": {completedAt, attempts, hintsUsed, xpEarned, grade} }`
  - `clues`: `{lessonId: timestamp}`
  - `scenesSeen`: `{lessonId: true, "<lessonId>:outro": true, "year-N": true}`
  - `skipped`, `owned`, `equipped`, `aids`, `cards`, `duels`, `badges`, `drafts`, `hintsUnlocked`
  - `duelPaidOn`: `{ opponentId: day }`, the day each opponent last paid in full.
  - `perkState`: `{ ratSavedOn, nifflerOn, phoenixYears }`, day-stamps for once-a-day/week/year perks. Filled in by `merge`.
  - `aiCards`: `{ id: ReviewCard }`, AI-written cards that passed every gate (at most 120; the best-known are dropped first). They join the deck and the Leitner schedule.
  - `rejectedCards`: `{ fingerprint: description }`, cards the player flagged; the writer is told to avoid them.
  - `mentor.aiCards`: boolean consent for AI cards (default off).
  - `aurorTimes`: `{ caseId: seconds }`, the best interview-timer finish per Auror case.
  - `activity`: `{ "YYYY-MM-DD": { exercises, cards, correct, duels } }`, a daily practice log for the Ledger, kept for 400 days (`src/engine/stats.ts`).
    - It's updated by `completeExercise` (first completions only), `answerReviewCard` and `recordDuel`.
    - Saves without it, loaded or imported, get it rebuilt from `exercises[*].completedAt`, with no version bump.
  - `castleColours`: a year number or `null` (default, follow the year on screen). A favourite year's palette, used everywhere once that year is reached (`paletteYear` in progress.ts).
  - `wandFx`: boolean, default `true` (wand effects while typing; off under reduced motion anyway). Filled in by `merge`.
  - `music`: `{ enabled, volume }`. Older saves get the defaults through the store's `merge`, so no migration step is needed.
- **Restoring, in Settings:**
  - **Download backup / Restore backup** for a save file.
  - **Paste a save** accepts a downloaded backup, the raw localStorage value (`{"state": ..., "version": n}`), or a bare state object. All three go through `unwrapSave`.
  - After any import, `rebuildDerived` fills in what can be worked out from the finished exercises: clues, seen scenes, `bestLevel` from XP, and level-reward items. **Badges are not rebuilt.**
- **Automatic backups.** Each time the game loads, before any upgrade, `backupRawSave` copies the raw save to `parseltongue-save-backup`. It keeps the **last 3 different copies**, with timestamps. Settings → **Automatic backups** lists them and restores one.

**Console "cheat code".** Paste this in the browser's DevTools console to edit the save directly:
```js
const s = JSON.parse(localStorage.getItem("parseltongue-save-v1"));
Object.assign(s.state, { xp: 5500, bestLevel: 11, galleons: 9999 }); // level 11 = 5500 XP
s.version = 3;
localStorage.setItem("parseltongue-save-v1", JSON.stringify(s));
location.reload();
```

**To mark lessons done**, add a record for each exercise, e.g. `s.state.exercises["y1-l11.core"] = {completedAt: new Date().toISOString(), attempts: 1, hintsUsed: 0, xpEarned: 50, grade: "O"}`, and also `s.state.clues["y1-l11"] = "<date>"`. A lesson counts as done when its required exercises are done: warm-up and core, `r1`–`r3` for revisions, or `stage1`–`stage4` for a Trial.

## 10. Design documents (read these before writing content)

| Document | Contents |
|---|---|
| `docs/GDD.md` | Vision, game systems, economy, levels, the living castle, mentor rules, architecture, roadmap |
| `docs/curriculum.md` | All seven Years, lesson by lesson. Years 1, 2 and 3 are marked ✅ built. |
| `docs/exercise-design.md` | Lesson anatomy, tiers, the catalogue of twists, grades, ★ lessons, review cards, function-style tests |
| `docs/story.md` | The story bible. Year 1 (The Jinxed Ledger), Year 2 (The Hoarder's Cabinet) and Year 3 (The Prisoner of the Loop) are scripted scene by scene; Years 4–7 are outlined. |
| `README.md` | The player's overview and the developer's quick reference |

## 11. Status and what's next

**Built:**
- Year 1, The Philosopher's Syntax: 24 units and 73 exercises.
- Year 2, The Chamber of Collections: 22 units and 67 exercises.
- Year 3, The Prisoner of Recursion: 20 units and 61 exercises, with the Time-Turner dusk theme (silver and indigo). It has its own engine support: the desk of files, the Pensieve's call stack, `raised()` and `recursive()`, and 4 new Snape rules.
- Systems: story pop-ups, year colour themes, 18 random living-background presets (with parallax, cross-fades and quality that scales down on slow machines), Diagon Alley (cosmetics plus Felix Felicis and Time-Turner Sand), Peeves' Bargain (skipping costs Galleons and XP, and rises with each skip; Trials can't be skipped), level rewards up to level 20, the Time-Turner, the Dueling Club, the Pensieve, the Case File, badges.

**Next, in order:**
1. ✅ **Save safety** (done 2026-10-02, see §9). Lessons also gained ← / → arrows to the previous and next lesson; the next arrow shows 🔒 until that lesson is unlocked, and the arrows cross years. *Previously planned, kept for reference:*
   - Make `migrateSave` work out the version from the save's contents: `exercises` present means version 2 or later; `bestLevel` present means version 3.
   - Let `importSave` accept the `{state, version}` form, with a "Paste a save" box in Settings, and rebuild clues and scenes seen after an import.
   - Keep a rolling automatic backup in `parseltongue-save-backup` (last 3 copies), written before any upgrade runs.
2. **Playtest Year 3.** The owner should play it and judge the difficulty against the Year 1 and 2 "perfect" bar. Then adjust the content in place: the validator keeps every change honest.
3. **Curriculum redesign (2026-10-02).** Years 4–7 were re-sequenced for the even split; read `docs/curriculum.md` first. The targeted swaps in the built years are listed there with 🔄:
   - ✅ y3-l08 becomes Two Pointers and Sliding Window;
   - ✅ y3-l02's ⭐ becomes the ledger as JSON;
   - ✅ y2-l03b gains a pointer to `Counter`;
   - ✅ y2-l10 now teaches `Counter`, `defaultdict` and `json`, and its ⭐ is the Owl Post manifest.
   - All the 🔄 swaps are done.
4. ✅ **Story polish for Years 2–3 (2026-10-03).** Richer scenes, character arcs and post-clue `outro` reactions. Same plots and clues. See the "Character arcs" sections of `docs/story.md`.
5a. ✅ **Auror Academy (2026-10-04).** `#/auror`, `src/ui/AurorAcademy.tsx`. It has 24 original interview cases in 8 patterns: hashing, counting, two pointers, sliding window, stacks, binary search, recursion and strings.
   - Each case opens when the lesson it `requires` is done, and has a 15- or 25-minute interview timer (no penalty), a complexity question once solved, and 4 badges.
   - The header link appears after y2-l07, and the Ledger shows solved/total per pattern.
   - **Next:** add patterns as Years 4–7 teach them (linked lists, trees, graphs, DP, heaps). The Year 5 O.W.L.s and the Year 7 Mock Interviews can draw timed mixed sets from here.
5. ✅ **Year 4, The Goblet of Objects: built (2026-10-08).** 19 units and 58 exercises, with the "Goblet blue fire" theme. The story is "The Silent Relay" in `docs/story.md`. It has its own engine support:
   - the `owl_post` fake HTTP service (§7);
   - `student_class()`;
   - stderr captured and logging reset per run;
   - Snape's `mutable-class-attribute` (y4-l01) and `print-for-logging` (y4-l11);
   - the Year 4 `FEATURES` rows;
   - the badges `year-4` and `relay-detective`.
   The Auror Academy gained queues and BFS, heaps, linked lists and matrix, with 2 cases each.
   **Next: Year 5, The Order of Algorithms.** Script it in `docs/story.md` first (the outline is there), then build it in batches as for Year 4. The curriculum lists the `Oracle` mock for its LLM lessons.
6. **Give every other shop item a purpose** (the owner's rule: everything bought in Diagon Alley must *do* something). Wands, familiars, robes and titles are done (2026-10-03). The 8 new editor themes and the banner backgrounds are done: every item in Diagon Alley now does something.
7. **The Marauder's Ledger (`#/progress`, `src/ui/Progress.tsx`)** is built. It shows:
   - a 53-week practice heatmap, streaks, Leitner boxes with the 30-day hit rate, the 5 weakest topics, grades per year and the duel record;
   - all worked out by pure functions in `src/engine/stats.ts` (`rankWeakest` moved there from `cardsmith`).
   - Passing a Trial now queues a "Year N in review" scene (`recap-yN`, from `yearRecap`).
   Still planned, not built: the mastery map, the House Cup ceremony, Chocolate Frog cards, the Golden Snitch, and Draco's times.
8. **Bundle size (done 2026-10-04).**
   - Every screen except the Great Hall, Welcome and Sorting loads lazily in `App.tsx`. The code editor (`parts`, about 500 kB) only loads with a lesson or the shop.
   - `vite.config.ts` `manualChunks` splits out `react` and `content` (lesson, exercise and review YAML plus js-yaml). Lectures and Spellbook pages load on demand, one chunk per year (`lectures-yN`, via `loadLessonText` in `content.ts` and the `useLessonTexts` hook in `src/ui/lessonText.ts`). `Lesson` now has `hasSpellbook` instead of `lecture` and `spellbook` strings.
   - The first load went from 1.8 MB in one chunk to about 1.09 MB. Content (660 kB) is the biggest piece; splitting exercise YAML per year would ripple through the store, review and `cardCheck`, which read `LESSONS` synchronously, so it waits until it's needed.
   - `public/sw.js` (hand-written, registered only in production) caches Python per Pyodide version, hashed assets cache-first and pages network-first. It never touches music or `/llm/`. The game is installable through `public/manifest.webmanifest` and `icon.svg`.
   - The worker prefetches the big Pyodide files to report real progress (the header chip shows "🐍 Waking 40%").

## 12. Commit conventions

- Clear, descriptive commit messages, describing what changed for the player.
- Run all four checks from section 3 before pushing.
- Keep reference solutions out of the browser bundle: they live in `*.solution.py`, which `content.ts` never imports.

## 13. Change log

Newest first. Add one line per session or meaningful change: the date, where the work was done, and what changed (point to the sections you updated).

| Date | Where | What changed |
|---|---|---|
| 2026-10-08 | Claude Code desktop session | Years 3–4 self-review, step 1 (§3): `src/engine/content.test.ts` checks that every reference solution, starter, hint example and lecture example uses only syntax taught by its lesson (via `cardCheck` `FEATURES`). Scope fixes: comments are ignored; f-strings are taught at y1-l05, `split()` at y1-l13a, `join` at y2-l03b; `key=` only counts inside a call. The `yield` came out of the y4-l07 lecture, and `.index()` out of the y1 Trial's solution. Manual review findings are still to apply. Tests: 156 unit. |
| 2026-10-08 | Claude Code desktop session | Predictions (Divination exercises and Time-Turner predict cards) now forgive display details: spaces around `, : ; ( ) [ ] { }` outside quotes, and single vs double quotes. Spaces inside quotes and between words or numbers still count, so `1 23` isn't `12 3` and padded tables keep their alignment. A forgiven answer is marked correct and shows Python's exact output. `compareProphecy` in `progress.ts` returns `exact`. Tests: 153 unit, 55 e2e. |
| 2026-10-08 | Claude Code desktop session | Year 4 batch D, Year 4 complete (§3, §11): y4-l12 Matrix Patterns, y4-l13 Mixed Practice, y4-l14 Designing a Small Service, and the Trial (the Dragon's feed with a stack and queue, the Lake BFS, the paged maze client, the Cup report with a heap). Year 4 badges. 8 new Auror cases in 4 patterns (queues/BFS, heaps, linked lists, matrix); `auror.test.ts` now expects 12 patterns. Counts: 85 lessons, 259 exercises, 32 Auror cases; 151 unit, 54 e2e. |
| 2026-10-08 | Claude Code desktop session | Year 4 batch C (§3, §8 traps 15–16, §11): y4-l08 Heaps (top three, a live k-th-largest leaderboard, merging timelines), y4-l09 Building an API Client (pagination, backoff on the owl clock, a TTL cache), y4-l10 Linked Lists (middle, reverse twice over, Floyd's loop start), y4-l11 Errors and Logging (custom errors, an error-payload edge, chained re-raise with logs), y4-r3. The harness now captures stderr and resets logging per run. Counts: 81 lessons, 246 exercises; 151 unit, 54 e2e. |
| 2026-10-08 | Claude Code desktop session | Year 4 batch B (§3, §11): y4-l04 JSON Payloads, y4-l05 Stacks (min-stack, next warmer day, reverse-Polish), y4-l06 HTTP with Owl Post (404/429/500, POST plus confirm), y4-l07 Queues and BFS (reachability, shortest route, multi-source), y4-r2. Counts: 76 lessons, 231 exercises; 150 unit, 54 e2e (an Owl Post exercise solved in the browser). |
| 2026-10-08 | Claude Code desktop session | Year 4 batch A (§3, §7, §8 traps 12–14, §11): year 4 theme and prologue, 8 new cast, y4-l01 Objects, y4-l02 Dataclasses/Enums/Hints, y4-l03a/b Hashing, y4-r1 (15 exercises). `student_class()` helper; the unused-variable check ignores class-body fields; the validator reports a broken tests block instead of crashing. Counts: 71 lessons, 216 exercises; 150 unit, 53 e2e (Year 4 unlock and a class graded in the browser). |
| 2026-10-08 | Claude Code desktop session | Year 4 engine support (§7, §11): the `owl_post` fake HTTP service in the harness (routes from a hidden `.owlpost.json` desk file, pagination, 404/429/500, a fake clock; the `owl_routes`/`owl_requests`/`owl_clock` test helpers); Year 4 `FEATURES` rows (classes y4-l01, dataclasses/enums/type hints y4-l02, owl_post y4-l06, deque y4-l07, heapq y4-l08, raise-from/logging y4-l11); Snape rules `mutable-class-attribute` and `print-for-logging`. Tests: 150 unit. |
| 2026-10-08 | Claude Code desktop session | Year 4 scripted (§11 item 5): the full scene-by-scene "Silent Relay" story (a real villain, Corvin Sallow, the R9 relay and the Portkey Cup), new cast and arcs in `story.md`. The exact 19-unit lesson table in `curriculum.md` swaps the ★ problems that duplicated Auror cases, and the LeetCode table now points at the Auror cases. No code yet. |
| 2026-10-07 | Claude Code desktop session | Header revamp (§3, §5): two tiers - a student banner (SVG house pennant, XP potion vial, purse capsule, utility icons) and a grouped nav rail with a candle-glow active tab, gold filigree, responsive stacked tabs and a sideways-scrolling rail on phones. Old `.brand/.student/.xpbar/.stat/.nav` styles removed. e2e: 52 (an active-tab/phone test, header screenshots at 1280 and 390 px; all baselines refreshed). |
| 2026-10-04 | Claude Code desktop session | **Auror Academy** (§3, §6, §9, §11 item 5a): 24 original interview cases in 8 patterns (`content/auror/`), validated like core exercises (`checkCoded` is now shared in the validator), scope-checked against `FEATURES` (`auror.test.ts`), with an interview timer, a complexity question, 4 badges and a Ledger section. Save field `aurorTimes`; `Lesson.rulesFrom`. Tests: 141 unit, 49 e2e. |
| 2026-10-04 | Claude Code desktop session | The Marauder's Ledger (§9, §11 item 7): a new `activity` save field (backfilled), `src/engine/stats.ts`, `#/progress` linked from the header and the Great Hall, and a year-in-review scene after each Trial. Tests: 138 unit, 47 e2e (the Ledger, the backfill, and a Ledger screenshot; the existing baselines were refreshed for the new nav link). |
| 2026-10-04 | Claude Code desktop session | Screenshot tests (§3): `e2e/visual.spec.ts` covers the Great Hall in each castle palette, the shop, Settings, the editor in 4 themes and a Time-Turner bug card. They were checked to catch the Year 2 grid leaking onto palette 1. `npm run e2e:update` refreshes the baselines, and `e2e/helpers.ts` is now shared. e2e: 44. |
| 2026-10-04 | Claude Code desktop session | Speed and offline (§3, §11 item 8): lazy screens, `react` and `content` chunks, lectures and Spellbook pages per year on demand (`hasSpellbook` replaces the text fields on `Lesson`), a Pyodide download percentage, a service worker plus manifest and SVG icon. First load went from 1.8 MB to about 1.09 MB. e2e: 34 (an offline test). |
| 2026-10-04 | Claude Code desktop session | Fix: AI Time-Turner cards came back empty on `deepseek-v4-pro`. It thinks by default, and spent the whole 6,000-token budget reasoning (`finish_reason: length`, empty `content`). Card (JSON) requests now send `thinking: {type: "disabled"}`. The tutor sends `reasoning_effort: "low"` with `max_tokens` 4000 (was 800), and no temperature. A 400 retries once without these fields for older models, and a thinking-only reply gets a clear message. The fresh-card timeout went from 25 s to 60 s. Tests: 130 unit (§3). |
| 2026-10-04 | Claude Code desktop session | Fix: each year's background pattern (Year 1's faint stars, Year 2's stone-wall grid) now follows the chosen castle colours. It keys on `data-palette` instead of `data-year`; `data-year` still means the year on screen. |
| 2026-10-04 | Claude Code desktop session | **AI-written Time-Turner cards**, with consent (Settings → AI Professor). `src/mentor/cardsmith.ts` aims at the weakest finished lessons and asks for 7 candidates, then keeps up to 3 that pass every gate in `cardCheck.ts` plus a blind second opinion for choice cards. They're mixed into the session with a ✨ tag, saved to `aiCards` and scheduled like any card. Duels use them too. 🚩 flags a card, which removes it and feeds the writer's avoid list. A failure or timeout (25 s) falls back to the usual cards. Save fields `aiCards`, `rejectedCards`, `mentor.aiCards`. Tests: 127 unit, 33 e2e (the e2e tests fake the Claude API) (§3, §5, §9, §11). |
| 2026-10-04 | Claude Code desktop session | **Card quality gates** (`src/mentor/cardCheck.ts`), ready for AI-written cards: schema, scope (a feature table mapping syntax to the lesson that teaches it; every built-in card passes at its own lesson), forbidden things (input, files, eval, unsafe modules, unseeded random), running the card in Python (predict must be stable, bug fixes must work, exactly one complete option), usefulness and fingerprints. Tests: 122 unit (§3, §5). |
| 2026-10-04 | Claude Code desktop session | **Two new Time-Turner card types**: `bug` (click the faulty line; the validator checks the code goes wrong and the `fix` makes it print `expected`) and `complete` (pick the missing line; exactly one option must print `expected`). Examples: y2-l07 `print-not-return`, y1-l13a `fill-accumulator`. Duels now use every type except `predict`. Tests: 111 unit, 31 e2e (§3, §6). |
| 2026-10-04 | Claude Code desktop session | **Castle colours picker.** Settings has swatches for each year's palette you've reached, plus "Follow the year" (the default). The pick applies on every screen (`paletteYear` in `progress.ts`, used in `App.tsx`). Save field `castleColours`. Tests: 111 unit, 30 e2e (§3, §9). |
| 2026-10-03 | Claude Code desktop session | **Test-bug sweep: tests no longer depend on a prompt's wording.** `input()` echoes the prompt and answer into the output, so a test that filtered on a prompt word failed correct spells. Fixed `y1-l15` outstanding (The Arithmancy Grid took any prompt but `Size`; now the last `n` rows) and the same family: `y1-r3` r2 (reworded repair prompt), `y1-l12` outstanding, `y1-l12` warmup (rows matched by shape, not `" x "`). Also `y2-l02` and `y2-l03b` outstanding: a `"key=" not in source()` check also tripped on names like `monkey=`; it is now an AST check for a real `key=` argument. New tests in `harness.test.ts` run the real exercise files with `input("Number: ")`, plain `input()` and other prompts, and fail on the old files. Counts: 66 lessons, 201 exercises (§3, §8, §13). |
| 2026-10-04 | Claude Code desktop session | **Pop-ups fit the screen.** Every `.modal` is capped at the screen height and scrolls. Story pop-ups scroll their dialogue inside the card (keeping the newest line in view), with Next and Skip pinned at the bottom, so long scenes like the Year 2 opening (9 lines) stay clickable. Tests: 110 unit, 29 e2e (§3). |
| 2026-10-04 | Claude Code desktop session | **Level bonus.** Galleons and house points from exercises, the daily review and duels grow 3% per level above 1 (×1.27 at level 10, ×1.57 at level 20), applied before perks. XP is unscaled, so the levelling curve is unchanged. A repeat duel win still pays 1. The reward pop-up shows the bonus. Tests: 110 unit, 28 e2e (§3, §5). |
| 2026-10-03 | Claude Code desktop session | **Banners do something.** Each adds its own living background to the random pool while equipped (`src/ui/backdrop/banners.ts`, `BANNER_PRESETS`): House Colours, Constellations, the Quidditch Pitch and the Four Houses. The Snitch banner also sends the Snitch darting across the header now and then. Midnight and silver robes show on the header too. Every Diagon Alley item now has a purpose. Tests: 107 unit, 28 e2e (§3, §5, §11). |
| 2026-10-03 | Claude Code desktop session | **8 new editor themes** (12 in all): Marauder's Map, the Pensieve, the Black Lake, Forbidden Forest, House Pride (follows your house), Weasleys' Wizard Wheezes, Ministry of Magic, and Honeydukes (a level 8 gift). Each has its own syntax colours (`src/ui/editorThemes.ts`) and a gentle CSS layer that stops under reduced motion. The shop has a sample page to preview any theme. Level-reward items added later now reach players already past that level (`withLevelGifts` in the store's `merge`). Added `@codemirror/language` and `@lezer/highlight` to package.json (they were already installed). Tests: 102 unit, 27 e2e (§3, §5, §11). |
| 2026-10-03 | Claude Code desktop session | **Diagon Alley economy.** Prices raised into tiers (starter 60–150, mid 200–500, high stakes 800–1,200, premium 1,500–2,000; a full Year 1 buys under 30%). Duels pay in full once per opponent per day, then 1 Galleon. Familiars, robes and titles now have perks (`src/engine/perks.ts`, shown as "Does:" on each card), including the Kneazle's failed-line marker, the owl's recap letter and the midnight robes' duel shield. Each familiar cheers in its own voice. Save fields `duelPaidOn` and `perkState`. Tests: 102 unit, 25 e2e (§3, §5, §9, §11). |
| 2026-10-03 | Claude Code desktop session | **Wands now do something.** While you type, the equipped wand hovers at the cursor, points at each new letter and casts its own effect there: holly, golden sparks; oak, silver seed-motes; willow, raindrops and ripples; vine, curling tendrils; ebony, ink splashes; yew, phoenix embers; Elder, Patronus sparkles with lightning every 5th key. Deleting makes a small puff. The wand fades after 2 s idle. Ollivanders shows what each wand casts, and has a test parchment for trying any wand before buying. New save field `wandFx` (Settings toggle; also off under reduced motion). Patronus sparkles moved to `backdrop/sparkles.ts`, shared with the Elder Wand. The music e2e test was made to match the `music/` folder earlier. Tests: 94 unit, 25 e2e (§3, §5, §9, §11). |
| 2026-10-03 | Claude Code desktop session | **Story polish, Years 2–3.** Every Year 2 and 3 scene was rewritten for depth: 3–7 lines, stage directions, characters talking to each other, an `outro` reaction after each clue, and callbacks (Grimwald in the Pensieve). The arcs are in `story.md` under *Character arcs*: Ginny finds her voice, Lockhart's fear of being a fraud, Myrtle's loneliness, Filch and Mrs Norris, Draco's family shame, Ron learning to check before he accuses; Lupin's hidden illness, Hermione's Time-Turner overload mirroring Tobias, Tobias's line changing as he's freed, Trelawney's one true prophecy, Neville facing fear. New writing rules for Year 2 on are in `story.md`. Plots, clues and ids are unchanged, so saves are unaffected (§11). |
| 2026-10-03 | Claude Code desktop session | **Interview coverage.** `curriculum.md` gains a *recursion thread* table and a *LeetCode Easy coverage* table, mapping each classic Easy problem to its lesson. The gaps (buy and sell stock, Kadane, majority element, roman to integer, move zeroes, merge sorted array, invert, same and symmetric trees, missing number, happy number) were slotted into the unbuilt Years 4, 5 and 7. The O.W.L.s gained a timed Easy set (§11). |
| 2026-10-02 | Claude Code desktop session | **Background music**, with no visible player. Files in `music/` (git-ignored apart from its README) are found at build time. They play quietly, shuffled and looping, fading in after the first click and fading out when the tab is hidden or the music is switched off. 🎵 in the header switches it on and off; Settings has the volume. Save field `music: { enabled, volume }` (default on, 25), filled in by `merge` for older saves. The owner's style change was also kept (dimmed tier dots). Tests: 89 unit, 23 e2e (§1, §3, §5, §9). |
| 2026-10-02 | Claude Code desktop session | Patronus: the smoke trail was removed at the owner's request, and replaced with a denser **sparkle trail**. Twinkling sparks stream from the antler tips, back, rump and belly; they drift, slow, settle and fade, and the larger ones flash four-pointed glints. The hoofprints are bursts of the same sparkles (`stepSparkles` in `magic.ts`). The motion blur stays. |
| 2026-10-02 | Claude Code desktop session | Patronus: a slimmer rump and hind thighs; motion blur (blurred smears of the silhouette); a wispy smoke trail. The smoke is ribbons from the back, rump and belly that drift, curl, spread and fade in, drawn at half resolution and blurred once per frame. Glittering sparks fall from the antler tips. `drawStag` now returns `{ hooves, emitters }`. |
| 2026-10-02 | Claude Code desktop session | **Patronus and owls rebuilt** (`src/ui/backdrop/creatures.ts`).
- **Stag:** anatomically jointed legs (three-part hind legs with hocks, folding front knees); a rotary gallop with stance and swing phases, and stride tied to ground speed; a rocking spine, nodding neck and flicking tail; a light sweep; hoofprints of light. It enters from either side.
- **Owls:** solid Hedwig-style snowy owls (tawny on the light theme) with articulated wings (primaries, secondaries, coverts), beat-then-glide flight, a steady head, depth and both directions. `makeOwl`/`stepOwl`/`drawOwl` replace the old drawing. |
| 2026-10-02 | Claude Code desktop session | **Living backgrounds rebuilt** (no library: hand-written Canvas 2D in `src/ui/backdrop/`):
- cached glow sprites, additive light, depth layers, gentle mouse parallax, a cross-fade between presets, and particle counts that scale down automatically on slow machines;
- the 10 presets redrawn;
- 8 new ones: Patronus, Golden Snitch, Floo fire, Fawkes, the Black Lake, the Hogwarts Express, the Pensieve and the Time-Turner;
- a detailed stag silhouette and proper owls.

The outgoing canvas uses `data-testid="ambience-leaving"`. Tests: 85 unit, 22 e2e (§1, §5, §11). |
| 2026-10-02 | Claude Code desktop session | Year 2 swaps from the redesign. y2-l10 (Modules) teaches `collections.Counter`, `defaultdict` and `json`, and its ⭐ "The Farthest Vanishings" was replaced by **The Owl Post Manifest** (JSON in, group and count, JSON out). y2-l03b's lecture points ahead to `Counter`. The swap went in Lesson 10, not 3b as planned, because `import` is taught there. Counts unchanged: 66 lessons, 201 exercises (§11). |
| 2026-10-02 | Claude Code desktop session | Year 3 swaps from the redesign. y3-l08 is now **Two Pointers and Sliding Window** (folder `13-two-pointers`; same id, order and clue, so saves are safe). y3-l02 gained a JSON section, and its ⭐ is now **The Ledger as JSON**. Revision III and the story table were updated to match. Counts unchanged: 66 lessons, 201 exercises (§11). |
| 2026-10-02 | Claude Code desktop session | **Curriculum redesign** for the owner's goals: an even split between interviews and practical Python (backend APIs, LLM apps). Rewrote the Year 4–7 plan in `curriculum.md`, adding a practical ladder and the planned swaps in Years 2–3. Re-aimed the Year 4–7 outlines in `story.md`. Added the audience, goals and in-browser mocks (`owl_post`, `Oracle`) to the GDD roadmap. Added the owner's goals to §1 and the plan to §11. |
| 2026-10-02 | Claude Code desktop session | Merged the web session's save safety and lesson arrows (`c076186`) with Year 3 (`207ec70`). Kept both sides' e2e tests and `.gitignore` lines. Counts after the merge: 66 lessons, 201 exercises, 85 unit, 22 e2e (§3, §13). |
| 2026-10-02 | Claude Code web session `session_01QRDafNtZXxe5n2GotwYapD` | **Save safety**: version judged from contents, Paste a save, rebuild after import, 3 automatic backups (§9). **Lesson arrows** ←/→ in the lesson header (`LessonArrow` in `LessonView.tsx`). Corrected §9: a save with no version is loaded as it is, not wiped. Tests: 69 unit, 20 browser (§3). |
| 2026-10-01 | Claude Code desktop session | **Year 3 complete.** Batch D: y3-l12 (string spells: RLE, longest palindrome), y3-l13 (Game of Life and the copying trap) and the Trial (a maze of hours: `load_maze`, `find`, `reachable`, `escape_report`). e2e test that Year 3 opens after the Year 2 Trial. Counts: 66 lessons, 201 exercises, 79 unit, 20 e2e. Docs: README, GDD, curriculum (§2, §3, §10, §11). |
| 2026-10-01 | Claude Code desktop session | Year 3 batch C: y3-l08 (sorting by hand), y3-l09 (sorting smart), y3-l10 (grids and flood fill), y3-l11 (testing: students write checkers that must catch broken spells) and y3-r3. Counts: 63 lessons, 191 exercises, 79 unit, 19 e2e (§3, §8, §11). |
| 2026-10-01 | Claude Code desktop session | Year 3 batch B: y3-l04 (`*args`/`**kwargs`), y3-l05a and y3-l05b (recursion), y3-l06 (Big-O), y3-l07a and y3-l07b (binary search) and y3-r2. `recursive()` test helper. The binary-search tests count looks with a `Shelf(list)` subclass. Counts: 58 lessons, 176 exercises, 79 unit, 19 e2e (§3, §7, §8, §11). |
| 2026-10-01 | Claude Code desktop session | Year 3 batch A: `year.yaml` plus y3-l01a, y3-l01b, y3-l02, y3-l03 and y3-r1 (15 exercises). `raised()` test helper. Snape's 4 Year 3 rules switched on. e2e test for Year 3 files and the call stack. Counts: 51 lessons, 155 exercises, 78 unit, 19 e2e (§3, §7, §8, §11). |
| 2026-10-01 | Claude Code desktop session | Year 3 engine support: the desk of files (`files:` in content, `write_files` and `read_file`), the Pensieve's call stack, `RecursionError` and file-error questions, 4 Snape rules (not switched on yet), Year 3 badges and cast, and harness tests in Pyodide. Tests: 77 unit, 18 e2e (§3, §5–§8, §11). Docs: README, GDD, exercise-design §7c. |
| 2026-10-01 | Claude Code desktop session | Year 3 planned and scripted: the full scene-by-scene story in `story.md`, and the exact lesson table in `curriculum.md`. The build waits for the owner's review of the script (§10, §11). |
| 2026-10-01 | Claude Code web session `session_01QRDafNtZXxe5n2GotwYapD` | Handoff guide and CLAUDE.md created. State: Years 1–2 built; the save-safety fix (§11.1) planned but not built. |
