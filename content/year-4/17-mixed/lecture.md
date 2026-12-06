# Lesson 13: Mixed Practice - choosing the structure

In an interview nobody tells you "this is a heap problem". The skill is
recognising the **shape** of the question in the first minute. Here's a map:

| The question sounds like... | Reach for | Why |
|---|---|---|
| "Have I seen this before?" "How many of each?" | `dict` / `set` / `Counter` | O(1) look-ups |
| "Undo the last thing" "Match the most recent" | **stack** (list) | last in, first out |
| "Fewest steps" "In the order they arrived" | **queue** (`deque`) + BFS | first in, first out |
| "Always the smallest / largest next" "Top k" | **heap** (`heapq`) | O(log n) min |
| "Is there a pair / window with..." on sorted data | **two pointers** | one pass |

```checkpoint
q: "Tasks arrive with priorities, and you must always run the most urgent next. Which structure?"
options: ["A queue", "A heap", "A stack"]
answer: 1
why: '"Always the most urgent next" is exactly what a heap is for: O(log n) to add, O(log n) to take the top.'
```

## Two stacks: undo and redo

An editor's history is two stacks. Undo takes from the **done** stack and
pushes onto the **undone** stack; redo moves it back. Any brand-new action
makes the undone stack meaningless, so it's cleared:

```python
done, undone = ["write title"], []
undone.append(done.pop())            # undo
print(done, undone)
done.append(undone.pop())            # redo
print(done, undone)
```

## A heap of things that finish

When many things overlap in time, sort them by **start**, and keep a min-heap
of when the current ones **end**. The heap's top is whatever finishes
soonest:

```python
import heapq

ends = []
for start, end in sorted([(9, 12), (10, 11), (11, 13)]):
    while ends and ends[0] <= start:
        heapq.heappop(ends)          # that one has finished
    heapq.heappush(ends, end)
    print("at", start, "running:", len(ends))
```

```checkpoint
q: "Why `ends[0] <= start` rather than `<`?"
options: ["It's a typo", "Something that ends at 11 has finished by the time something starting at 11 begins", "Heaps need <="]
answer: 1
why: These are half-open times - an end at 11 frees the space for a start at 11.
```
