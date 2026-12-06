# Lesson 5: Stacks

A **stack** is last in, first out: you only touch the top. A Python list is
already a perfect stack, because adding and removing at the **end** is O(1):

```python
grudges = []
grudges.append("Krum's fan club")
grudges.append("Diggory's hair")
grudges.append("not being picked")
print(grudges[-1])        # peek at the top
print(grudges.pop())      # take it off
print(grudges)
```

(Never use `pop(0)` for a stack: removing from the *front* moves every other item.)

## A stack class

Wrapping the list in a class gives it a clear interface, and better errors
than "pop from empty list":

```python
class Pile:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("the pile is empty")
        return self._items.pop()

    def __len__(self):
        return len(self._items)

p = Pile()
p.push("book")
p.push("quill")
print(p.pop(), len(p))
```

`__len__` lets `len(p)` work, another magic method.

## Remembering extra information per item

A stack can keep **more than the item** on each level. Here each level also
remembers how tall the pile was at that moment, so asking for the tallest
book so far never needs a search:

```python
class BookPile:
    def __init__(self):
        self._levels = []          # (book, tallest so far)

    def push(self, book, height):
        tallest = height
        if self._levels:
            tallest = max(height, self._levels[-1][1])
        self._levels.append((book, tallest))

    def tallest_so_far(self):
        return self._levels[-1][1]

pile = BookPile()
pile.push("Hogwarts: A History", 30)
pile.push("Quidditch Through the Ages", 18)
print(pile.tallest_so_far())
```

When you pop, the answer for the level below is already stored, so it's
O(1) both ways.

```checkpoint
q: "After pushing heights 30 then 18 and popping once, what does `tallest_so_far()` give?"
options: ["18", "30", "It must search the pile again"]
answer: 1
why: The level below stored its own 'tallest so far' (30) when it was pushed, so nothing needs recomputing.
```

## The monotonic stack

"For each item, find the next bigger one" sounds like a loop inside a loop.
A stack makes it one pass: keep the positions that are **still waiting** for
a bigger item, and every new item resolves the smaller ones on top.

```python
heights = [3, 1, 4, 1, 5]
waiting = []                  # positions still looking for something taller
taller_next = [None] * len(heights)
for i, h in enumerate(heights):
    while waiting and heights[waiting[-1]] < h:
        taller_next[waiting.pop()] = h
    waiting.append(i)
print(taller_next)
```

The values on the stack only ever go down from bottom to top (that's the
"monotonic" part), and each position is pushed and popped at most once, so the
whole thing is O(n).

```checkpoint
q: "Why is the monotonic stack O(n) even though it has a while loop inside a for loop?"
options: ["The while loop runs at most once per item", "Every position is pushed once and popped at most once in total", "It isn't - it's O(n²)"]
answer: 1
why: "Count the pops across the whole run, not per item: there can never be more pops than pushes."
```

## Reverse-Polish notation

Instead of `(3 + 4) * 2`, write the operator **after** its operands:
`3 4 + 2 *`. No brackets are needed, and a stack evaluates it: numbers are
pushed, and an operator pops two numbers and pushes the result.

```python
tokens = ["3", "4", "+", "2", "*"]
stack = []
for t in tokens:
    if t == "+":
        b, a = stack.pop(), stack.pop()
        stack.append(a + b)
    elif t == "*":
        b, a = stack.pop(), stack.pop()
        stack.append(a * b)
    else:
        stack.append(int(t))
print(stack)
```

Note the order: the **first** number popped is the right-hand operand. That
matters for `-` and `/`.
