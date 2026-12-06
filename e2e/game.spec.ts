import { readdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

import { completed, seed, setCode, waitForPython, YEAR1, YEAR2, YEAR2_TO_L06, YEAR3, SAVE_KEY } from "./helpers";

test("a new student hears the story, answers a checkpoint, and gets questions (not answers)", async ({ page }) => {
  await page.goto("./");
  await page.getByPlaceholder("Sign your name to accept...").fill("Neville");
  await page.getByRole("button", { name: /Accept my place/ }).click();
  for (let i = 0; i < 4; i++) await page.locator(".btn.answer").first().click();
  await page.getByRole("button", { name: /Take my seat/ }).click();

  // The year's prologue pops up on the Great Hall, one line at a time.
  const prologue = page.getByTestId("cutscene");
  await expect(prologue).toContainText("The Welcome Feast");
  await prologue.getByTestId("scene-next").click();
  await expect(prologue).toContainText("Parseltongue");
  await prologue.getByTestId("scene-skip").click();
  await expect(prologue).toHaveCount(0);
  await expect(page.getByText("This year's mystery: The Jinxed Ledger")).toBeVisible();
  await expect(page.getByTestId("lesson-y1-l02")).toBeDisabled();
  await page.getByTestId("lesson-y1-l01").click();

  // The lesson's story beat pops up too, and can't be missed.
  const scene = page.getByTestId("cutscene");
  await expect(scene).toContainText("Every witch and wizard begins");
  await scene.getByTestId("scene-next").click();
  await expect(scene).toContainText("olleH");
  await scene.getByTestId("scene-next").click();
  await scene.getByTestId("scene-next").click();
  await expect(scene).toHaveCount(0);
  // Afterwards it stays on the page as a story card that can be read again.
  await expect(page.getByTestId("story-card").first()).toContainText("Story");

  // An inline checkpoint in the lecture.
  const checkpoint = page.getByTestId("checkpoint").first();
  await checkpoint.getByRole("button", { name: "print(Nox)" }).click();
  await expect(checkpoint).toContainText("Not quite");
  await checkpoint.getByRole("button", { name: 'print("Nox")', exact: true }).click();
  await expect(checkpoint).toContainText("Correct");

  // Exercises unlock in order.
  await expect(page.getByTestId("tab-core")).toBeDisabled();
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);

  await setCode(page, 'print("hello hogwarts")');
  await page.getByTestId("cast").click();
  const feedback = page.getByTestId("feedback");
  await expect(feedback).toContainText("?");
  await expect(feedback).not.toContainText('print("Hello, Hogwarts!")');

  await page.getByTestId("unlock-hint").click();
  await expect(page.getByTestId("hint-1")).toBeVisible();
  await expect(page.getByTestId("hint-2")).toHaveCount(0);

  await setCode(page, 'print("Hello, Hogwarts!")\nprint("I am ready to learn magic.")');
  await page.getByTestId("cast").click();
  const reward = page.getByTestId("reward");
  await expect(reward).toContainText("Spell mastered");
  await expect(reward).toContainText("Exceeds Expectations"); // one hint used
  await expect(reward).toContainText("Dobby's Sock");
  await reward.getByRole("button", { name: /Next: 🔥/ }).click();
  await expect(page.getByTestId("tab-core")).toHaveAttribute("aria-selected", "true");
});

test("finishing a lesson's required exercises reveals the clue and opens the next lesson", async ({ page }) => {
  await seed(page, { exercises: { "y1-l01.warmup": { completedAt: "x", attempts: 1, hintsUsed: 0, xpEarned: 1, grade: "E" } } });
  await page.goto("./#/lesson/y1-l01");
  await waitForPython(page);
  await page.getByTestId("tab-core").click();
  await setCode(page, `print('Hagrid said "Yer a wizard!"')\nprint()\nprint("Then he sat on the cake.")`);
  await page.getByTestId("cast").click();
  const reward = page.getByTestId("reward");
  await expect(reward).toContainText("Clue discovered");
  await expect(reward).toContainText("page 1 of the Spell Ledger");
  await reward.getByRole("button", { name: /Next: ⭐/ }).click();
  await page.goto("./#/");
  await expect(page.getByTestId("lesson-y1-l02")).toBeEnabled();
  await page.goto("./#/casefile");
  await expect(page.getByText("Clues found: 1 of")).toBeVisible();
});

test("Snape reviews a passing spell, and fixing his remark earns an O", async ({ page }) => {
  await seed(page, { exercises: completed(["y1-l01", "y1-l02", "y1-l03", "y1-r1", "y1-l04a", "y1-l04b", "y1-l05"]) });
  await page.goto("./#/lesson/y1-l06");
  await waitForPython(page);
  await page.getByTestId("tab-warmup").click();
  const solution = 'price = float(input("Price? "))\nqty = int(input("How many? "))\nprint(f"Total: {price * qty:.2f} Galleons")';
  await setCode(page, `spare = 1\n${solution}`);
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("snape-review")).toContainText("never used again");
  await expect(page.getByTestId("reward")).toContainText("Exceeds Expectations");
  await page.getByRole("button", { name: "Stay here" }).click();

  await setCode(page, solution);
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("reward")).toContainText("Grade improved to Outstanding");
  await expect(page.getByTestId("snape-review")).toHaveCount(0);
});

test("the Pensieve replays a spell line by line", async ({ page }) => {
  await seed(page);
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);
  await setCode(page, 'x = 1\nx = x + 2\nprint(x)');
  await page.getByTestId("pensieve-open").click();
  const pensieve = page.getByTestId("pensieve");
  await expect(pensieve).toContainText("about to run line 1");
  await pensieve.getByRole("button", { name: "Next step" }).click();
  await expect(pensieve.locator(".vars")).toContainText("1");
  await pensieve.getByRole("button", { name: "Next step" }).click();
  await pensieve.getByRole("button", { name: "Next step" }).click();
  await expect(pensieve).toContainText("The spell has finished");
  await expect(pensieve.locator(".console")).toContainText("3");
});

test("an infinite loop is stopped instead of freezing the castle", async ({ page }) => {
  await seed(page);
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);
  await setCode(page, "while True:\n    pass\n");
  await page.getByTestId("run").click();
  await expect(page.getByTestId("console")).toContainText("ran for too long", { timeout: 20_000 });
  await setCode(page, 'print("still alive")');
  await page.getByTestId("run").click();
  await expect(page.getByTestId("console")).toContainText("still alive", { timeout: 60_000 });
});

test("printing Lumos brightens the castle", async ({ page }) => {
  await seed(page);
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);
  await setCode(page, 'print("Lumos")');
  await page.getByTestId("run").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("divination and scramble exercises work", async ({ page }) => {
  await seed(page, { exercises: completed(["y1-l01", "y1-l02", "y1-l03", "y1-r1"]) });
  await page.goto("./#/lesson/y1-l04a");
  await waitForPython(page);
  await page.getByTestId("tab-warmup").click();
  await page.getByTestId("prophecy").fill("10\n21\n3.5\n3\n0\n23");
  await page.getByTestId("reveal").click();
  await expect(page.getByTestId("feedback")).toContainText("Line 5");
  await page.getByTestId("prophecy").fill("10\n21\n3.5\n3\n1\n23");
  await page.getByTestId("reveal").click();
  await expect(page.getByTestId("reward")).toContainText("Spell mastered");

  await page.goto("./#/lesson/y1-l03");
  await page.getByTestId("tab-warmup").click();
  // Start: [*2, print, =10, +5] -> target: [=10, +5, *2, print]
  await page.getByLabel("Move line 3 up").click();
  await page.getByLabel("Move line 2 up").click();
  await page.getByLabel("Move line 4 up").click();
  await page.getByLabel("Move line 3 up").click();
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("reward")).toContainText("Spell mastered");
});

test("a save from the first slice is carried over to the new lessons", async ({ page }) => {
  await seed(
    page,
    {
      xp: 180,
      completed: {
        "y1-q1-first-incantation": { completedAt: "x", attempts: 1, hintsUsed: 0, xpEarned: 63 },
        "y1-q2-naming-yourself": { completedAt: "x", attempts: 1, hintsUsed: 0, xpEarned: 75 },
      },
    },
    1,
  );
  await page.goto("./#/lesson/y1-l01");
  await expect(page.getByTestId("tab-warmup")).toContainText("E");
  await expect(page.getByRole("progressbar", { name: "Experience" })).toHaveAttribute("title", /180 XP in all/);
});

test("Peeves' Bargain skips a lesson for Galleons and XP", async ({ page }) => {
  await seed(page, { galleons: 200, xp: 150, bestLevel: 2 });
  await page.goto("./");
  await page.getByTestId("skip-y1-l01").click();
  const dialog = page.getByTestId("skip-dialog");
  await expect(dialog).toContainText("75 Galleons");
  await expect(dialog).toContainText("60 XP");
  await dialog.getByTestId("skip-confirm").click();
  await expect(page).toHaveURL(/lesson\/y1-l02/);
  await expect(page.getByTestId("galleons")).toContainText("125");
  await page.goto("./");
  await expect(page.getByTestId("lesson-y1-l01")).toContainText("skipped");
  await expect(page.getByTestId("lesson-y1-l02")).toBeEnabled();
});

test("the Trial can never be skipped", async ({ page }) => {
  await seed(page, { galleons: 999, exercises: completed(YEAR1) });
  await page.goto("./#/lesson/y1-trial");
  await expect(page.getByRole("heading", { name: "Trial Sorting Hat Reforged", exact: true })).toBeVisible();
  await expect(page.getByTestId("skip-lesson")).toHaveCount(0);
});

test("Diagon Alley sells a familiar that appears in the header", async ({ page }) => {
  await seed(page, { galleons: 100 });
  await page.goto("./#/shop");
  await expect(page.getByTestId("purse")).toContainText("100");
  await expect(page.getByTestId("perk-fam-toad")).toContainText("Does:");
  await page.getByTestId("buy-fam-toad").click();
  await expect(page.getByTestId("purse")).toContainText("40");
  await expect(page.locator(".header")).toContainText("🐸");
});

test("the Time-Turner reviews cards from finished lessons", async ({ page }) => {
  await seed(page, { bestLevel: 2, exercises: completed(["y1-l01"]) });
  await page.goto("./#/time-turner");
  await waitForPython(page);
  await page.getByTestId("review-start").click();
  for (let i = 0; i < 3; i++) {
    const card = page.getByTestId("review-card");
    const answers = card.locator(".btn.answer");
    if (await answers.count()) await answers.first().click();
    else {
      await card.getByLabel("Your prediction").fill("x");
      await card.getByRole("button", { name: "Check" }).click();
    }
    await page.getByTestId("review-next").click();
  }
  await expect(page.getByTestId("review-summary")).toContainText("Session complete");
});

test("a duel in the Dueling Club runs to a result", async ({ page }) => {
  await seed(page, { bestLevel: 3, exercises: completed(["y1-l01", "y1-l02", "y1-l03"]) });
  await page.goto("./#/dueling-club");
  await page.getByTestId("duel-neville").click();
  for (let i = 0; i < 5; i++) {
    await page.getByTestId("duel-round").locator(".btn.answer").first().click();
    await page.getByTestId("duel-next").click();
  }
  await expect(page.getByTestId("duel-result")).toContainText(/Victory|Defeated|draw/);
});

test("the living background changes weather between screens, and can be turned off", async ({ page }) => {
  await seed(page, { exercises: completed(["y1-l01"]) });
  await page.goto("./#/lesson/y1-l01");
  const first = await page.getByTestId("ambience").getAttribute("data-preset");
  await page.goto("./#/lesson/y1-l02");
  await expect(page.getByTestId("ambience")).not.toHaveAttribute("data-preset", first!);
  await page.goto("./#/settings");
  await page.getByTestId("ambience-toggle").uncheck();
  await expect(page.getByTestId("ambience")).toHaveCount(0);
});

test("reduced motion turns the living background off", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await seed(page);
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "The Great Hall" })).toBeVisible();
  await expect(page.getByTestId("ambience")).toHaveCount(0);
  await context.close();
});

test("each year has its own colours, and Year 2 opens after the Trial", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial"]) });
  await page.goto("./#/lesson/y1-l01");
  await expect(page.locator("html")).toHaveAttribute("data-year", "1");
  const year1Bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
  await page.goto("./#/lesson/y2-l01a");
  await expect(page.locator("html")).toHaveAttribute("data-year", "2");
  await expect(page.getByRole("heading", { name: /List Power/ }).first()).toBeVisible();
  const year2Bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
  expect(year2Bg).not.toBe(year1Bg);
  await page.goto("./");
  await expect(page.getByTestId("lesson-y2-l01a")).toBeEnabled();
  await expect(page.getByTestId("lesson-y2-l01b")).toBeDisabled();
});

test("Year 2 grades functions by calling them, and asks about print versus return", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial", ...YEAR2_TO_L06]) });
  await page.goto("./#/lesson/y2-l07");
  await waitForPython(page);
  await page.getByTestId("tab-warmup").click();
  const best = [
    "def best_letter(letters):",
    "    best_name, best_hearts = letters[0]",
    "    for name, hearts in letters:",
    "        if hearts > best_hearts:",
    "            best_name, best_hearts = name, hearts",
    '    return f"{best_name} ({best_hearts} hearts)"',
  ].join("\n");
  await setCode(page, `def count_admirers(letters):\n    print(len(letters))\n\n${best}`);
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("feedback")).toContainText("Did it RETURN the number");
  await setCode(page, `def count_admirers(letters):\n    return len(letters)\n\n${best}`);
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("reward")).toBeVisible();
});

test("a lesson's story pops up even when the lesson reopens on an exercise", async ({ page }) => {
  // No auto-dismiss here: the pop-up itself is what's being checked.
  await page.addInitScript((key) => {
    const warmup = { completedAt: "x", attempts: 1, hintsUsed: 0, xpEarned: 1, grade: "E" };
    localStorage.setItem(key, JSON.stringify({ state: { name: "Tester", house: "ravenclaw", exercises: { "y1-l01.warmup": warmup } }, version: 3 }));
  }, SAVE_KEY);
  await page.goto("./#/lesson/y1-l01");
  await expect(page.getByTestId("tab-core")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("cutscene")).toContainText("Every witch and wizard begins");
});

test("Year 3 opens after the Second Year Trial", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial", ...YEAR2, "y2-trial"]) });
  await page.goto("./");
  await expect(page.getByTestId("lesson-y3-l01a")).toBeEnabled();
  await expect(page.getByTestId("lesson-y3-l01b")).toBeDisabled();
  await expect(page.getByTestId("lesson-y3-trial")).toBeDisabled();
});

test("Year 3 lays files on the desk, and the Pensieve shows a spell calling itself", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial", ...YEAR2, "y2-trial", "y3-l01a", "y3-l01b"]) });
  await page.goto("./#/lesson/y3-l02");
  await expect(page.locator("html")).toHaveAttribute("data-year", "3");
  await waitForPython(page);
  await page.getByTestId("tab-warmup").click();
  await expect(page.getByTestId("desk-files")).toContainText("register.txt");

  // The spell reads the file on the desk; the examiners also hand it files of their own.
  await setCode(page, ["def count_names(path):", "    with open(path) as register:", "        return sum(1 for line in register if line.strip())"].join("\n"));
  await page.getByTestId("cast").click();
  await page.getByTestId("reward").getByRole("button", { name: "Stay here" }).click();

  // A recursive spell, replayed: the call stack grows one frame per call.
  await setCode(page, ["def countdown(n):", "    if n == 0:", "        return 0", "    return countdown(n - 1)", "", "countdown(2)"].join("\n"));
  await page.getByTestId("pensieve-open").click();
  const pensieve = page.getByTestId("pensieve");
  await expect(pensieve).toContainText("about to run line 1");
  const next = pensieve.getByRole("button", { name: "Next step" });
  await next.click();
  await next.click();
  await expect(pensieve.getByTestId("call-stack")).toContainText("countdown()");
  await expect(pensieve).toContainText("1 spell deep");
  for (let i = 0; i < 4; i++) await next.click();
  await expect(pensieve).toContainText("3 spells deep");
  await next.click(); // line 3, at the bottom of the stack
  await next.click(); // ...which hands its answer back
  await expect(pensieve).toContainText("countdown() hands back 0");
});

/** Whether the local, git-ignored music/ folder has any tracks in it (it's empty on a fresh clone). */
const hasTracks = readdirSync("music").some((f) => /\.(mp3|m4a|ogg|opus|wav|aac|flac)$/i.test(f));

test("the music settings match what's in music/: a switch and volume with tracks, an explanation without", async ({ page }) => {
  await seed(page);
  await page.goto("./#/settings");
  if (hasTracks) {
    await expect(page.getByTestId("music-setting")).toBeVisible();
    await expect(page.getByTestId("music-toggle")).toHaveCount(1);
  } else {
    await expect(page.getByTestId("music-none")).toContainText("music/");
    await expect(page.getByTestId("music-toggle")).toHaveCount(0);
  }
});

test("arrows move between unlocked lessons, and stop at a locked one", async ({ page }) => {
  await seed(page, { exercises: completed(["y1-l01"]) });
  await page.goto("./#/lesson/y1-l02");
  await expect(page.getByTestId("lesson-next")).toBeDisabled();
  await page.getByTestId("lesson-prev").click();
  await expect(page).toHaveURL(/lesson\/y1-l01/);
  await expect(page.getByTestId("lesson-prev")).toBeDisabled();
  await page.getByTestId("lesson-next").click();
  await expect(page).toHaveURL(/lesson\/y1-l02/);
});

test("a save pasted in Settings brings the progress back", async ({ page }) => {
  await seed(page);
  await page.goto("./#/settings");
  const lost = { state: { name: "Siddhartha", house: "ravenclaw", xp: 1959, bestLevel: 6, galleons: 370, exercises: completed(["y1-l01", "y1-l02"]) } };
  await page.getByTestId("paste-save").fill(JSON.stringify(lost));
  await page.getByTestId("paste-save-restore").click();
  await expect(page.getByTestId("restore-msg")).toContainText("1959 XP, 370 Galleons");
  await expect(page.getByTestId("galleons")).toContainText("370");
  await page.goto("./");
  await expect(page.getByTestId("lesson-y1-l03")).toBeEnabled();
  await page.goto("./#/settings");
  await expect(page.getByTestId("backups")).toBeVisible();
});

test("the equipped wand casts its effect while you type, and Settings can switch it off", async ({ page }) => {
  await seed(page, { owned: { "wand-holly": "start", "wand-yew": "x" }, equipped: { wand: "wand-yew" } });
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  const editor = page.getByLabel("Quest code editor").locator(".cm-content");
  await editor.click();
  await page.keyboard.type("Lumos", { delay: 40 });
  const overlay = page.getByTestId("wand-overlay");
  await expect(overlay).toHaveCount(1);
  // Something has been drawn: the canvas holds non-transparent pixels.
  const painted = await overlay.evaluate((c: HTMLCanvasElement) => {
    const d = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true;
    return false;
  });
  expect(painted).toBe(true);

  await page.goto("./#/settings");
  await page.getByTestId("wandfx-toggle").uncheck();
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  await expect(page.getByLabel("Quest code editor")).toBeVisible();
  await expect(page.getByTestId("wand-overlay")).toHaveCount(0);
});

test("Ollivanders shows what each wand casts, and lets you try one before buying", async ({ page }) => {
  await seed(page);
  await page.goto("./#/shop");
  await expect(page.getByTestId("casts-wand-elder")).toContainText("Patronus sparkles");
  await page.getByTestId("casts-wand-vine").hover();
  await expect(page.getByTestId("trying")).toHaveText("Vine & dragon heartstring");
  await expect(page.getByLabel("Ollivanders test parchment").locator("..").getByTestId("wand-overlay")).toHaveCount(1);
});

test("Flourish & Blotts previews a theme on a sample page, and an equipped theme colours the quest editor", async ({ page }) => {
  await seed(page, { owned: { "wand-holly": "start", "ed-lake": "x" }, equipped: { wand: "wand-holly", editor: "ed-lake" } });
  await page.goto("./#/shop");
  await page.locator(".shop-item strong", { hasText: "The Pensieve" }).click();
  await expect(page.getByTestId("trying-theme")).toHaveText("The Pensieve");
  await expect(page.getByLabel("Flourish & Blotts sample page")).toHaveAttribute("data-editor-theme", "pensieve");
  await page.goto("./#/lesson/y1-l01");
  await page.getByTestId("tab-warmup").click();
  await expect(page.getByLabel("Quest code editor")).toHaveAttribute("data-editor-theme", "lake");
});

test("the half-Kneazle sits on the line where a run failed", async ({ page }) => {
  await seed(page, { owned: { "wand-holly": "start", "fam-cat": "x" }, equipped: { wand: "wand-holly", familiar: "fam-cat" } });
  await page.goto("./#/lesson/y1-l01");
  await waitForPython(page);
  await page.getByTestId("tab-warmup").click();
  await setCode(page, 'print("fine")\nprint(undefined_name)');
  await page.getByTestId("run").click();
  await expect(page.locator(".cm-kneazle-line")).toHaveCount(1);
  await expect(page.locator(".cm-kneazle-line")).toContainText("undefined_name");
});

test("the Snitch banner sends the Snitch across the header, and banner cards say what they add", async ({ page }) => {
  await seed(page, { owned: { "wand-holly": "start", "banner-snitch": "x" }, equipped: { wand: "wand-holly", banner: "banner-snitch" } });
  await page.goto("./#/shop");
  await expect(page.getByTestId("header-snitch")).toHaveCount(1);
  await expect(page.getByTestId("perk-banner-snitch")).toContainText("Quidditch Pitch");
});

test("a long story pop-up scrolls inside the screen, keeping Next reachable", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 500 });
  // No auto-dismiss here: this test reads the pop-up itself.
  await page.addInitScript(
    ([key, s]) => localStorage.setItem(key, JSON.stringify({ state: { name: "Tester", house: "ravenclaw", ...s }, version: 3 })),
    [SAVE_KEY, { exercises: completed([...YEAR1, "y1-trial"]) }] as const,
  );
  await page.goto("./#/");
  const next = page.getByTestId("scene-next");
  await expect(page.getByTestId("cutscene")).toBeVisible();
  // Reveal every line of the Year 2 opening (9 lines); the pop-up must stay on screen throughout.
  for (let i = 0; i < 8; i++) {
    const box = (await page.getByTestId("cutscene").boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(500 + 1);
    await expect(next).toBeInViewport();
    await next.click();
  }
  await expect(next).toBeInViewport();
});

test("Settings lets you keep a favourite year's castle colours", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial"]) });
  await page.goto("./#/settings");
  await expect(page.getByTestId("colours-3")).toBeDisabled();
  const bg = () => page.evaluate(() => document.documentElement.style.getPropertyValue("--bg").trim());
  const year2 = await bg();
  await page.getByTestId("colours-1").click();
  await expect.poll(bg).not.toBe(year2);
  // The background pattern follows the palette, not the year on screen.
  await expect(page.locator("html")).toHaveAttribute("data-palette", "1");
  await page.getByTestId("colours-follow").click();
  await expect.poll(bg).toBe(year2);
  await expect(page.locator("html")).toHaveAttribute("data-palette", "2");
});

test("the Time-Turner asks you to spot the bug in a spell", async ({ page }) => {
  const later = { box: 2, due: "2999-01-01", misses: 0 };
  await seed(page, {
    bestLevel: 2,
    exercises: completed(["y2-l07"]),
    cards: { "y2-l07#print-none": later, "y2-l07#print-vs-return": later, "y2-l07#early-return": later },
  });
  await page.goto("./#/time-turner");
  await page.getByTestId("review-start").click();
  const lines = page.getByTestId("bug-lines");
  await expect(lines).toContainText("print(total)");
  await lines.getByRole("button").nth(4).click();
  await expect(page.getByTestId("review-card")).toContainText("Remembered");
  await expect(page.getByTestId("review-card")).toContainText("return total");
});

/** Answers the Anthropic API like Claude would, with the given JSON as the reply text. */
async function fakeClaude(page: Page, reply: (body: string) => object, calls: string[] = []) {
  await page.route("**/v1/messages**", async (route) => {
    const body = route.request().postData() ?? "";
    calls.push(body);
    await route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        id: "msg_test",
        type: "message",
        role: "assistant",
        model: "claude-test",
        content: [{ type: "text", text: JSON.stringify(reply(body)) }],
        stop_reason: "end_turn",
        stop_sequence: null,
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
    });
  });
  return calls;
}

const FRESH_CARDS = {
  cards: [
    { type: "complete", lesson: "y1-l12", code: "count = 0\nfor i in range(3):\n    ____\nprint(count)", options: ["count += 3", "count += i", "count = 3"], answer: 0, expected: "9", why: "Adding 3 on each of the 3 passes gives 9." },
    { type: "bug", lesson: "y1-l13a", code: "total = 0\nfor n in [2, 4, 6]:\n    total = n\nprint(total)", buggyLine: 3, fix: "total += n", expected: "12", why: "= throws the old total away each time; += keeps adding." },
  ],
};

test("with consent, the Time-Turner mixes in fresh cards from the Professor, and a flagged one disappears", async ({ page }) => {
  const calls = await fakeClaude(page, () => FRESH_CARDS);
  await seed(page, {
    bestLevel: 2,
    exercises: completed(["y1-l12", "y1-l13a"]),
    mentor: { provider: "anthropic", anthropicKey: "sk-ant-test", anthropicModel: "claude-test", deepseekKey: "", deepseekModel: "deepseek-chat", aiCards: true },
  });
  await page.goto("./#/time-turner");
  await expect(page.getByTestId("fresh-ready")).toContainText("2 fresh", { timeout: 60_000 });
  expect(calls.length).toBe(1); // no choice cards, so no blind check
  await page.getByTestId("review-start").click();
  // Walk through the session until a fresh card shows up, then flag it.
  for (let i = 0; i < 8; i++) {
    if (await page.getByTestId("fresh-tag").count()) break;
    const card = page.getByTestId("review-card");
    const choice = card.locator(".answers button").first();
    if (await choice.count()) await choice.click();
    else if (await card.locator(".bug-line").count()) await card.locator(".bug-line").first().click();
    else {
      await card.getByLabel("Your prediction").fill("?");
      await card.getByRole("button", { name: "Check" }).click();
    }
    await page.getByTestId("review-next").click();
  }
  await expect(page.getByTestId("fresh-tag")).toBeVisible();
  const card = page.getByTestId("review-card");
  if (await card.locator(".bug-line").count()) await card.locator(".bug-line").nth(2).click();
  else await card.locator(".answers button").first().click();
  const before = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("parseltongue-save-v1")!).state.aiCards).length);
  await page.getByTestId("flag-card").click();
  await expect.poll(() => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("parseltongue-save-v1")!).state.aiCards).length)).toBe(before - 1);
});

test("without consent, the Time-Turner never calls the AI", async ({ page }) => {
  const calls = await fakeClaude(page, () => FRESH_CARDS);
  await seed(page, {
    bestLevel: 2,
    exercises: completed(["y1-l12"]),
    mentor: { provider: "anthropic", anthropicKey: "sk-ant-test", anthropicModel: "claude-test", deepseekKey: "", deepseekModel: "deepseek-chat", aiCards: false },
  });
  await page.goto("./#/time-turner");
  await page.getByTestId("review-start").click();
  await expect(page.getByTestId("review-card")).toBeVisible();
  expect(calls).toEqual([]);
  await expect(page.getByTestId("fresh-tag")).toHaveCount(0);
});

test.describe("offline", () => {
  test.use({ serviceWorkers: "allow" });

  test("once visited, the castle and Python work with no network", async ({ page, context }) => {
    await seed(page);
    await page.goto("./#/lesson/y1-l01");
    await page.getByTestId("tab-warmup").click();
    await waitForPython(page);
    // Let the service worker take control, then load the lesson once more so its code is cached too.
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await page.reload();
    await page.getByTestId("tab-warmup").click();
    await waitForPython(page);

    await context.setOffline(true);
    await page.reload();
    await page.getByTestId("tab-warmup").click();
    await waitForPython(page);
    await setCode(page, 'print("Lumos")');
    await page.getByTestId("run").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

test("the Ledger shows practice days, streaks, weak spots and the duelling record", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-10-04T12:00:00"));
  await seed(page, {
    bestLevel: 6,
    exercises: completed(YEAR1),
    activity: {
      "2026-10-02": { exercises: 2, cards: 0, correct: 0, duels: 0 },
      "2026-10-03": { exercises: 0, cards: 4, correct: 3, duels: 1 },
      "2026-10-04": { exercises: 1, cards: 0, correct: 0, duels: 0 },
    },
    duels: { draco: { wins: 2, losses: 1, draws: 0 } },
  });
  await page.goto("./#/");
  await page.getByTestId("nav-progress").click();
  await expect(page.getByTestId("ledger-streak")).toHaveText("3");
  await expect(page.getByTestId("ledger-days")).toHaveText("3");
  await expect(page.getByTestId("ledger-hit-rate")).toHaveText("75%");
  await expect(page.getByTestId("heatmap").locator('rect[data-count="5"]')).toHaveCount(1);
  await expect(page.getByTestId("weak-spots").locator("li")).toHaveCount(5);
  await expect(page.getByText("Draco Malfoy")).toBeVisible();
});

test("an old save without a practice log gets one rebuilt from its finished exercises", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-10-04T12:00:00"));
  const rec = { completedAt: "2026-09-15T10:00:00.000Z", attempts: 1, hintsUsed: 0, xpEarned: 1, grade: "E" };
  await seed(page, { exercises: { "y1-l01.warmup": rec, "y1-l01.core": rec } });
  await page.goto("./#/progress");
  await expect(page.getByTestId("ledger-days")).toHaveText("1");
  await expect(page.getByTestId("heatmap").locator('rect[data-count="2"]')).toHaveCount(1);
});

test("the Auror Academy opens cases by lesson, and closing one asks about complexity", async ({ page }) => {
  await seed(page, { bestLevel: 6, exercises: completed(["y2-l07"]) });
  await page.goto("./#/");
  await page.getByTestId("nav-auror").click();
  await expect(page.getByTestId("pattern-count-01-hashing")).toHaveText("0 / 3");
  // Counter isn't taught until Modules, so that case is still sealed.
  await expect(page.getByTestId("case-auror-portkey-anagram")).toHaveCount(0);
  await page.getByTestId("case-auror-owl-pair").click();

  await page.getByTestId("timer-15").click();
  await expect(page.getByTestId("timer")).toContainText("left");
  await waitForPython(page);
  await setCode(
    page,
    "def owl_pair(strengths, weight):\n    seen = {}\n    for i, strength in enumerate(strengths):\n        if weight - strength in seen:\n            return (seen[weight - strength], i)\n        seen[strength] = i\n    return None\n",
  );
  await page.getByTestId("cast").click();
  const closed = page.getByTestId("case-closed");
  await expect(closed).toBeVisible();
  await expect(closed).toContainText("inside the time");
  await closed.getByTestId("complexity").getByRole("button", { name: "O(n)", exact: true }).click();
  await expect(page.getByTestId("complexity-why")).toContainText("Exactly");

  await page.goto("./#/auror");
  await expect(page.getByTestId("pattern-count-01-hashing")).toHaveText("1 / 3");
  await page.goto("./#/progress");
  await expect(page.getByTestId("ledger-auror")).toContainText("1/3");
});

test("the header marks the current page, and on a phone its tabs scroll instead of wrapping", async ({ page }) => {
  await seed(page, { bestLevel: 9, marauderMap: true, exercises: completed([...YEAR1, "y1-trial", ...YEAR2_TO_L06, "y2-l07"]) });
  await page.goto("./#/time-turner");
  await expect(page.getByTestId("nav-time-turner")).toHaveAttribute("aria-current", "page");
  await expect(page.getByTestId("nav-hall")).not.toHaveAttribute("aria-current", "page");
  await page.getByTestId("nav-auror").click();
  await expect(page.getByTestId("nav-auror")).toHaveAttribute("aria-current", "page");

  await page.setViewportSize({ width: 390, height: 800 });
  const header = await page.locator("header").boundingBox();
  expect(header!.height).toBeLessThan(150);
  const tabs = page.locator(".hdr-tab");
  const tops = await tabs.evaluateAll((els) => [...new Set(els.map((e) => Math.round(e.getBoundingClientRect().top)))]);
  expect(tops).toHaveLength(1);
});

test("Year 4 opens after the Third Year Trial, and grades a class", async ({ page }) => {
  await seed(page, { exercises: completed([...YEAR1, "y1-trial", ...YEAR2, "y2-trial", ...YEAR3, "y3-trial"]) });
  await page.goto("./");
  await expect(page.getByTestId("lesson-y4-l01")).toBeEnabled();
  await expect(page.getByTestId("lesson-y4-l02")).toBeDisabled();
  await page.goto("./#/lesson/y4-l01");
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);
  await setCode(
    page,
    "class Champion:\n    def __init__(self, name, school):\n        self.name = name\n        self.school = school\n        self.scores = []\n\n    def add_score(self, points):\n        self.scores.append(points)\n\n    def total(self):\n        return sum(self.scores)\n",
  );
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("reward")).toBeVisible();
});

test("an Owl Post exercise talks to the fake service in the browser", async ({ page }) => {
  const before = ["y4-l01", "y4-l02", "y4-l03a", "y4-l03b", "y4-r1", "y4-l04", "y4-l05"];
  await seed(page, { bestLevel: 12, exercises: completed([...YEAR1, "y1-trial", ...YEAR2, "y2-trial", ...YEAR3, "y3-trial", ...before]) });
  await page.goto("./#/lesson/y4-l06");
  await page.getByTestId("tab-warmup").click();
  await waitForPython(page);
  // The service's routes file is machinery: it isn't shown on the desk.
  await expect(page.getByTestId("desk-files")).toHaveCount(0);
  await setCode(page, 'import owl_post\n\nprint(owl_post.get("/champions/krum").json()["school"])\n');
  await page.getByTestId("run").click();
  await expect(page.getByTestId("console")).toContainText("Durmstrang");
  await setCode(
    page,
    'import owl_post\n\n\ndef fetch_record(name):\n    r = owl_post.get("/champions/" + name.lower())\n    if r.status_code == 200:\n        return r.json()\n    return None\n',
  );
  await page.getByTestId("cast").click();
  await expect(page.getByTestId("reward")).toBeVisible();
});

test("a prediction with different spacing or quotes still counts, and shows Python's exact output", async ({ page }) => {
  const later = { box: 2, due: "2999-01-01", misses: 0 };
  await seed(page, {
    bestLevel: 12,
    exercises: completed(["y4-l03b"]),
    cards: { "y4-l03b#tie-key": later, "y4-l03b#set-in-speed": later },
  });
  await page.goto("./#/time-turner");
  await page.getByTestId("review-start").click();
  await waitForPython(page);
  await page.getByLabel("Your prediction").fill('3 0\n[("a",3)]');
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByTestId("review-card")).toContainText("Remembered");
  await expect(page.getByTestId("exact-output")).toContainText("[('a', 3)]");
});
