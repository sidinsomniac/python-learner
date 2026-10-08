# Stacks

- A list is a stack: `append` to push, `pop()` to take the top, `[-1]` to peek. Never `pop(0)`.
- Wrap it in a class for clear errors (`raise IndexError(...)`) and `__len__`.
- Store extra facts per level (like "lowest so far") to answer questions in O(1).
- **Monotonic stack:** keep positions still waiting; each new item pops the ones it resolves. Each item is pushed and popped once: O(n).
- **Reverse-Polish:** numbers push; an operator pops b then a and pushes `a op b`.
