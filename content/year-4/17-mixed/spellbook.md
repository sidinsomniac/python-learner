# Choosing the structure

- Seen it before / how many → dict, set, Counter.
- Undo / most recent / matching → stack. Undo + redo → two stacks; a new action clears redo.
- Fewest steps / arrival order → queue (deque), BFS.
- Always the smallest next / top k → heap.
- Overlapping intervals → sort by start, min-heap of end times.
- Say the shape out loud before coding.
