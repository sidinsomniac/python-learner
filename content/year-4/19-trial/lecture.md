# The Trial: The Triwizard Tournament

Four stages, one for each part of the Tournament, then the report that
matters. Each stage uses tools from this year.

| Stage | Task | Tools |
|---|---|---|
| 1 | **The Dragon:** replay the first task's event feed honestly | a stack and a queue |
| 2 | **The Lake:** rescue the hostages within the time limit | breadth-first search on a grid |
| 3 | **The Maze:** read the maze through the service, politely | `owl_post`, pagination, retries |
| 4 | **The report:** rank the champions and say where the Cup leads | BFS, a heap, HTTP |

```checkpoint
q: "In the Dragon's feed, a 'retract' event undoes the most recent applied score. Which structure holds the applied scores?"
options: ["A queue", "A stack", "A set"]
answer: 1
why: The most recent thing applied is the first to be undone - last in, first out.
```

```checkpoint
q: "And 'held' scores are applied later in the order they were held. Which structure?"
options: ["A queue", "A stack", "A heap"]
answer: 0
why: First held, first released - first in, first out.
```

**Tip:** write each stage so it can be tested on its own. Stage 4 builds on
the BFS from Stage 2 - if you wrote a helper there, reuse it.
