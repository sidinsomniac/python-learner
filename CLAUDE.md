# Parseltongue Academy: notes for Claude

A Harry Potter–themed Python learning game: Vite, React, TypeScript, zustand, with Python running in the browser through Pyodide. **The full handoff is in `docs/HANDOFF.md`. Read it first.** The design documents are `docs/GDD.md`, `docs/curriculum.md`, `docs/exercise-design.md` and `docs/story.md`.

## Keep the handoff current (required)
Whoever works on this project, in any tool or session, must update `docs/HANDOFF.md` in the **same commit** as any change that affects it, and add a line to its change log (§13). That covers:
- **status (§11):** what's built, what's next;
- **counts (§3):** lessons, exercises, tests;
- **formats (§6, §9):** content, saves, or the save version;
- **rules (§7, §8):** grader helpers, review rules, validator traps;
- **commands and setup (§2–§4)**, including branch names.

Update this file too when a standing rule changes.

Before starting work, `git pull` the branch and read the change log (§13) to see what happened since you last looked.

## Rules that always apply
- **The mentor never gives answers.** Feedback, hints and AI replies are guiding questions, pseudocode, flaw pointers or similar-but-different examples.
- **Who it's for:** an experienced front-end (JS/TS) developer. From Year 4, give equal weight to ★ interview prep and 🛠 practical Python (backend APIs, AI/LLM apps). In-browser HTTP and LLM lessons use deterministic mocks (`owl_post`, `Oracle`); real calls happen only in 🖥 local lessons. See `docs/curriculum.md`.
- **Difficulty is medium.** The owner playtested it and called it "perfect". Beginner-friendly at the start, climbing steadily.
- **Story depth grows from Year 2:** 3–7 line scenes with subtext, a post-clue `outro`, and every named character following the arc set in `docs/story.md` (*Character arcs*). Plots and clues stay fixed once built.
- **Build one Year at a time:** script the year in `docs/story.md` first, then write its content, then validate, test, commit and push.
- **API keys** (Claude, DeepSeek) stay in localStorage and are never exported.
- **AI-written Time-Turner cards** run only with the player's consent (`mentor.aiCards`). Every one must pass the gates in `src/mentor/cardCheck.ts`: taught syntax only (the `FEATURES` table; a new lesson that teaches new syntax must add a row), safe and repeatable code, and **Python's real output as the only source of truth**. Never show an AI card that skipped a gate.
- **Auror Academy cases** (`content/auror/`) are original interview problems. `leetcodeLike` only names the classic problem; never copy its text. A case's `requires` lesson must have taught every piece of syntax its solution uses (`src/engine/auror.test.ts` checks this).
- **Background music** comes only from the `music/` folder, which is git-ignored apart from its README. It plays quietly with no visible player. Never extract or bundle audio from YouTube or other services.
- **Every Diagon Alley item must visibly do something**, not just sit in a list. Wands cast typing effects in the editor (`src/ui/wand/`). Familiars, robes and titles have perks (`src/engine/perks.ts`); editor themes have their own syntax colours (`src/ui/editorThemes.ts`); banners add their own living background (`BANNER_PRESETS`). Perks are small and **never reveal answers**. Prices follow the tiers in `docs/GDD.md` (a full Year 1 must not buy more than about 30% of the shop).
- The living backgrounds are 18 presets (plus 4 banner-only ones) picked at random, **not** tied to years. They're hand-drawn Canvas 2D with no library (see `src/ui/backdrop/`); keep it that way, because the bundle is already large.

## Before every push
```bash
npm run validate-content && npm test && npm run build && CHROMIUM_PATH=/path/to/chromium npm run e2e
```

## Content traps
- Quote any YAML value that contains `: `.
- Inside `tests: |` blocks, write `\n`, not `\\n`.
- The validator stops a spell after 200,000 executed lines, so keep scale tests to 20,000–50,000 items.
- Hints must not contain solution lines of 12 characters or more. Describe them in words instead.
- Sort sets before printing them in predict cards or divination snippets.
- Review cards come in four types: `choice`, `predict`, `bug` and `complete` (formats in `docs/exercise-design.md`). The validator runs bug and complete cards to prove the answer.
- Class exercises (Year 4 on) fetch the class with `student_class()` and call methods through `call()`. Take related classes from one run (`fn.__globals__`), since every `student_*` call runs the code again.
- Function-style tests use `student_function` with `call()` and `printed()`, `raised()` for spells that should raise, and `recursive()` for spells that must call themselves.
- File exercises (Year 3 on) put files in `files:` (name → text, as `|` blocks). Every run and test starts from a fresh desk. Tests swap files with `write_files()` and check output with `read_file()`.
- HTTP exercises (Year 4 on) use `import owl_post`. The service's routes go in a hidden `.owlpost.json` desk file; tests swap them with `owl_routes()` and check the calls with `owl_requests()`. Backoff uses `owl_post.sleep()`, a fake clock (HANDOFF §7).
- A new Snape rule goes into `review-rules.yaml` in the same commit as the lesson it starts at, or the validator fails.
- Reference solutions must pass Snape's review rules active at that lesson (`content/review-rules.yaml`).

## Saves
localStorage key `parseltongue-save-v1`, stored as `{state, version: 3}`. Any new save field needs a default in `initialData`, and a step in `migrateSave` if old saves need converting. Bump `SAVE_VERSION` only together with a migration step.

`detectSaveVersion` judges a save's version from its contents, so a mislabelled save is never wiped. Settings can paste a save in any form, and keeps 3 automatic backups. Details are in HANDOFF §9.
