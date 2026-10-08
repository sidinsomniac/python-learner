// The grader itself, run in real Python (Pyodide in Node): the desk of files,
// the Pensieve's call stack, and Snape's Year 3 review rules.
import { load as loadYaml } from "js-yaml";
import { loadPyodide, type PyodideInterface } from "pyodide";
import { beforeAll, describe, expect, it } from "vitest";
import chessGridYaml from "../../content/year-1/23-wizard-chess/outstanding.yaml?raw";
import stairsYaml from "../../content/year-1/20-revision-3/r2.yaml?raw";
import tableYaml from "../../content/year-1/17-for-every-student/warmup.yaml?raw";
import { stackFrames } from "../engine/pensieve";
import harnessSource from "./harness.py?raw";
import type { GradeOutcome, RunOutcome, TraceOutcome } from "./types";

let py: PyodideInterface;

beforeAll(async () => {
  py = await loadPyodide();
  py.runPython(harnessSource);
}, 60_000);

const run = (code: string, files = {}): RunOutcome => JSON.parse(py.globals.get("run_json")(code, "[]", JSON.stringify(files)));
const grade = (code: string, tests: string, review: string[] = [], files = {}): GradeOutcome =>
  JSON.parse(py.globals.get("grade_json")(code, tests, "[]", JSON.stringify(review), JSON.stringify(files)));
const trace = (code: string, files = {}): TraceOutcome => JSON.parse(py.globals.get("trace_json")(code, "[]", JSON.stringify(files)));

describe("the desk of files", () => {
  it("lays out the exercise's files before a run", () => {
    const out = run("with open('register.txt') as f:\n    print(len(f.readlines()))\n", { "register.txt": "Harry\nRon\nHermione\n" });
    expect(out.error).toBeNull();
    expect(out.stdout).toBe("3\n");
  });

  it("starts every run from a clean desk", () => {
    run("with open('note.txt', 'w') as f:\n    f.write('mischief')\n");
    const out = run("import os\nprint(sorted(os.listdir('.')))\n", { "a.txt": "1" });
    expect(out.stdout).toBe("['a.txt']\n");
  });

  it("reports a missing file as FileNotFoundError", () => {
    expect(run("open('nowhere.txt')\n").error?.type).toBe("FileNotFoundError");
  });

  it("lets tests swap the files and read what the spell wrote", () => {
    const code = [
      "def copy_upper(src, dst):",
      "    with open(src) as f:",
      "        text = f.read()",
      "    with open(dst, 'w') as f:",
      "        f.write(text.upper())",
      "",
    ].join("\n");
    const tests = [
      "def test_default():",
      "    fn = student_function('copy_upper')",
      "    call(fn, 'in.txt', 'out.txt')",
      "    check(read_file('out.txt') == 'LUMOS', 'upper?')",
      "",
      "def test_fresh_desk():",
      "    check(read_file('out.txt') is None, 'each test starts from a clean desk')",
      "",
      "def test_swapped():",
      "    write_files({'in.txt': 'nox'})",
      "    call(student_function('copy_upper'), 'in.txt', 'out.txt')",
      "    check(read_file('out.txt') == 'NOX', 'swapped?')",
      "",
    ].join("\n");
    const result = grade(code, tests, [], { "in.txt": "lumos" });
    expect(result.failure).toBeNull();
    expect(result.passed).toBe(3);
  });
});

describe("raised()", () => {
  it("reports the error a spell raises, or None", () => {
    const code = "def check_year(n):\n    if not 1 <= n <= 7:\n        raise ValueError('year must be 1-7')\n    return n\n";
    const tests = [
      "def test_raises():",
      "    fn = student_function('check_year')",
      "    check(raised(fn, 9) == ('ValueError', 'year must be 1-7'), 'raises?')",
      "    check(raised(fn, 3) is None, 'no error for 3')",
      "",
    ].join("\n");
    expect(grade(code, tests).failure).toBeNull();
  });
});

describe("recursive()", () => {
  it("spots a function that calls itself, and not one that is merely called", () => {
    const tests = "def test_r():\n    check(recursive('down'), 'down should recurse')\n    check(not recursive('loop'), 'loop does not')\n";
    const code = "def down(n):\n    return [] if n == 0 else [n] + down(n - 1)\n\ndef loop(n):\n    return list(range(n, 0, -1))\n\nloop(3)\n";
    expect(grade(code, tests).failure).toBeNull();
  });
});

describe("the Pensieve's call stack", () => {
  const countdown = "def countdown(n):\n    if n == 0:\n        return 0\n    return countdown(n - 1)\n\ncountdown(2)\n";

  it("records how deep each step is", () => {
    const t = trace(countdown);
    const deepest = Math.max(...t.steps.map((s) => s.stack.length));
    expect(deepest).toBe(4); // main + countdown(2) + countdown(1) + countdown(0)
    expect(t.steps[0].stack).toEqual(["main"]);
  });

  it("shows every return as a step with the value handed back", () => {
    const returns = trace(countdown).steps.filter((s) => s.event === "return");
    expect(returns).toHaveLength(3);
    expect(returns.every((s) => s.value === "0" && s.scope === "countdown")).toBe(true);
  });

  it("does not invent a return for a function that crashed", () => {
    const t = trace("def boom():\n    return 1 / 0\n\nboom()\n");
    expect(t.error?.type).toBe("ZeroDivisionError");
    expect(t.steps.some((s) => s.event === "return")).toBe(false);
  });

  it("still records the return of a function that caught its own error", () => {
    const t = trace("def safe():\n    try:\n        return 1 / 0\n    except ZeroDivisionError:\n        return None\n\nsafe()\n");
    expect(t.steps.filter((s) => s.event === "return")).toHaveLength(1);
  });

  it("folds a very deep stack in the middle", () => {
    const frames = stackFrames(["main", ...Array(20).fill("dig")]);
    expect(frames).toHaveLength(8);
    expect(frames[0].label).toBe("dig()");
    expect(frames[4].folded).toBe(14);
    expect(frames[7].label).toBe("main spell");
  });
});

describe("Snape's Year 3 rules", () => {
  const review = (code: string, rule: string) => grade(code, "def test_ok():\n    pass\n", [rule]).review.map((r) => r.id);

  it("bare-except", () => {
    expect(review("try:\n    x = 1\nexcept:\n    x = 2\nprint(x)\n", "bare-except")).toEqual(["bare-except"]);
    expect(review("try:\n    x = 1\nexcept Exception:\n    pass\n", "bare-except")).toEqual(["bare-except"]);
    expect(review("try:\n    x = int('3')\nexcept ValueError:\n    x = 0\nprint(x)\n", "bare-except")).toEqual([]);
  });

  it("open-without-with", () => {
    expect(review("f = open('a.txt', 'w')\nf.write('x')\nf.close()\n", "open-without-with")).toEqual(["open-without-with"]);
    expect(review("with open('a.txt', 'w') as f:\n    f.write('x')\n", "open-without-with")).toEqual([]);
  });

  it("lambda-assign", () => {
    expect(review("double = lambda x: x * 2\nprint(double(2))\n", "lambda-assign")).toEqual(["lambda-assign"]);
    expect(review("print(sorted([3, 1], key=lambda x: -x))\n", "lambda-assign")).toEqual([]);
  });

  it("needless-lambda", () => {
    expect(review("print(sorted(['bb', 'a'], key=lambda w: len(w)))\n", "needless-lambda")).toEqual(["needless-lambda"]);
    expect(review("print(sorted(['bb', 'a'], key=len))\n", "needless-lambda")).toEqual([]);
    expect(review("print(sorted(['bb', 'a'], key=lambda w: (len(w), w)))\n", "needless-lambda")).toEqual([]);
  });
});

// The tests grade what a spell DOES, not how it words its question. input() echoes the prompt and the
// answer into the output, so a test that assumes a particular prompt wrongly fails correct spells.
describe("exercise tests don't depend on the prompt wording", () => {
  const testsOf = (yaml: string) => (loadYaml(yaml) as { tests: string }).tests;
  const gradeWith = (code: string, tests: string, inputs: string[]): GradeOutcome =>
    JSON.parse(py.globals.get("grade_json")(code, tests, JSON.stringify(inputs), "[]", "{}"));
  const passes = (code: string, yaml: string, inputs: string[]) => {
    const result = gradeWith(code, testsOf(yaml), inputs);
    expect(result.failure).toBeNull();
    expect(result.passed).toBe(result.total);
  };

  const grid = (ask: string) =>
    `n = int(input(${ask}))\nfor row in range(1, n + 1):\n    line = ""\n    for col in range(1, n + 1):\n        line += f"{row * col:4}"\n    print(line)\n`;

  it("The Arithmancy Grid accepts any prompt, or none at all", () => {
    passes(grid('"Number: "'), chessGridYaml, ["4"]);
    passes(grid(""), chessGridYaml, ["4"]);
    passes(grid('"Size? "'), chessGridYaml, ["4"]);
    passes(grid('"Number? 4 x 4 grid? "'), chessGridYaml, ["4"]);
  });

  it("The Arithmancy Grid still rejects a wrong grid", () => {
    const narrow = grid('"Number: "').replace(":4}", ":3}");
    expect(gradeWith(narrow, testsOf(chessGridYaml), ["4"]).failure).not.toBeNull();
  });

  it("the stairs repair accepts a reworded question", () => {
    const fixed = (ask: string) => `stairs = int(input(${ask}))\nwhile stairs > 0:\n    print(stairs)\n    stairs -= 1\nprint("Top of the tower!")\n`;
    passes(fixed('"How many stairs? "'), stairsYaml, ["4"]);
    passes(fixed('"Height of the tower: "'), stairsYaml, ["4"]);
    passes(fixed(""), stairsYaml, ["4"]);
    // The original bug (it prints 0 as well) is still caught.
    const prints0 = `stairs = int(input("Height: "))\nwhile stairs >= 0:\n    print(stairs)\n    stairs -= 1\nprint("Top of the tower!")\n`;
    expect(gradeWith(prints0, testsOf(stairsYaml), ["4"]).failure).not.toBeNull();
  });

  it("the times table finds its rows even when the question contains ' x '", () => {
    const table = (ask: string) => `n = int(input(${ask}))\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")\n`;
    passes(table('"Which table? "'), tableYaml, ["7"]);
    passes(table('"Which x table? "'), tableYaml, ["7"]);
    passes(table('"Pick a number x 1: "'), tableYaml, ["7"]);
  });
});

describe("owl_post, the fake Owl Post service", () => {
  const routes = (r: object) => ({ ".owlpost.json": JSON.stringify(r) });

  it("answers routes from the desk, with JSON, status codes and headers", () => {
    const out = run(
      "import owl_post\nr = owl_post.get('/champions/cedric')\nprint(r.status_code, r.json()['school'], r.ok)\nprint(owl_post.get('https://owlpost.ministry/nowhere').status_code)\n",
      routes({ "/champions/cedric": { json: { school: "Hogwarts" } } }),
    );
    expect(out.error).toBeNull();
    expect(out.stdout).toBe("200 Hogwarts True\n404\n");
  });

  it("serves a list of answers in turn, and moves a fake clock instead of sleeping", () => {
    const out = run(
      "import owl_post\nfor _ in range(3):\n    r = owl_post.get('/scores')\n    print(r.status_code, r.headers.get('retry-after'))\n    owl_post.sleep(2)\nprint(owl_post.now())\n",
      routes({ "/scores": [{ status: 429, headers: { "Retry-After": "2" } }, { status: 200, json: [] }] }),
    );
    expect(out.stdout).toBe("429 2\n200 None\n200 None\n6.0\n");
  });

  it("pages through a paged route, and passes query parameters", () => {
    const out = run(
      "import owl_post\nr = owl_post.get('/marks', params={'page': 2})\nprint(r.json())\nprint(owl_post.get('/marks?page=9').status_code)\n",
      routes({ "/marks": { pages: [[1, 2], [3]], key: "marks" } }),
    );
    expect(out.stdout).toBe("{'marks': [3], 'page': 2, 'next': None}\n404\n");
  });

  it("refuses other hosts, and raise_for_status raises OwlPostError", () => {
    expect(run("import owl_post\nowl_post.get('https://example.com/x')\n").error?.type).toBe("OwlPostError");
    expect(run("import owl_post\nowl_post.get('/missing').raise_for_status()\n").error?.type).toBe("OwlPostError");
  });

  it("lets tests swap routes, use functions as routes, and see every request", () => {
    const tests = [
      "def test_post():",
      "    owl_routes({'POST /marks': lambda req: {'status': 201, 'json': {'saved': req.json['score']}}})",
      "    fn = student_function('send')",
      "    check(call(fn, 7) == 7, 'should echo the saved score')",
      "    sent = owl_requests()",
      "    check(sent[0]['headers'].get('X-Judge') == 'Fleur', 'should send the judge header')",
    ].join("\n");
    const ok = grade("import owl_post\n\ndef send(score):\n    r = owl_post.post('/marks', json={'score': score}, headers={'X-Judge': 'Fleur'})\n    return r.json()['saved']\n", tests);
    expect(ok.failure).toBeNull();
  });

  it("starts every run from a fresh service", () => {
    const first = run("import owl_post\nowl_post.sleep(5)\nprint(owl_post.now())\n");
    const second = run("import owl_post\nprint(owl_post.now())\n");
    expect(first.stdout).toBe("5.0\n");
    expect(second.stdout).toBe("0.0\n");
  });
});

describe("Year 4's standard library and Snape rules", () => {
  it("imports dataclasses, enum, heapq, deque and logging in Pyodide", () => {
    const out = run("from dataclasses import dataclass, field\nfrom enum import Enum\nimport heapq, logging\nfrom collections import deque\nprint('ok')\n");
    expect(out.error).toBeNull();
  });

  it("shows log lines in the console, and starts every run with fresh logging", () => {
    const configured = run('import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s", force=True)\nlogging.getLogger("owl").info("sent")\n');
    expect(configured.stdout).toBe("INFO sent\n");
    const plain = run('import logging\nlogging.getLogger("owl").info("hidden")\nlogging.getLogger("owl").warning("shown")\n');
    expect(plain.stdout).toBe("shown\n");
  });

  it("flags a mutable class attribute and print beside a logger", () => {
    const pass = "def test_ok():\n    pass\n";
    const shared = grade("class Champion:\n    scores = []\n    def __init__(self, name):\n        self.name = name\n", pass, ["mutable-class-attribute"]);
    expect(shared.review.map((r) => r.id)).toEqual(["mutable-class-attribute"]);
    const own = grade("class Champion:\n    def __init__(self, name):\n        self.scores = []\n", pass, ["mutable-class-attribute"]);
    expect(own.review).toEqual([]);
    const printer = grade("import logging\nlog = logging.getLogger('owl')\n\ndef fetch():\n    print('fetching')\n", pass, ["print-for-logging"]);
    expect(printer.review.map((r) => r.id)).toEqual(["print-for-logging"]);
    const plain = grade("def fetch():\n    print('fetching')\n", pass, ["print-for-logging"]);
    expect(plain.review).toEqual([]);
  });
});
