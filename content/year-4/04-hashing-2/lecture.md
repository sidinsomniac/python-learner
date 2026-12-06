# Lesson 3, Part 2: Counting

Half of all hashing questions are counting in disguise: the most common item,
the first unique one, whether two things have the same counts. `Counter`
makes the counting one line. The interview is about what you do *after*.

## `Counter`

```python
from collections import Counter

votes = Counter(["Krum", "Cedric", "Krum", "Fleur", "Krum"])
print(votes)
print(votes["Krum"], votes["Harry"])
print(votes.most_common(2))
```

- `Counter(items)` counts in one pass. Missing items count as `0`, never a `KeyError`.
- `.most_common(n)` gives the `n` biggest counts as `(item, count)` pairs.
- Counters can be added, subtracted and compared: `Counter("abc") == Counter("cab")`.

```checkpoint
q: "`c = Counter(\"hello\")`. What is `c[\"z\"]`?"
options: ["KeyError", "None", "0"]
answer: 2
why: A Counter returns 0 for anything it hasn't counted.
```

## The trap: ties

`most_common` breaks ties by **which item it met first**, which is rarely what
a spec asks for. When the spec says "ties alphabetically", sort it yourself,
with a key that puts the biggest count first and then the name:

```python
from collections import Counter

counts = Counter(["nox", "lumos", "nox", "accio", "lumos"])
print(counts.most_common())
ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
print(ranked)
```

The minus sign turns "biggest count first" into an ordinary ascending sort,
so the name can be sorted ascending too.

```checkpoint
q: "Why `-pair[1]` in the key?"
options: ["To skip zero counts", "So higher counts sort first while names still sort A to Z", "Counter stores negative counts"]
answer: 1
why: Sorting is ascending; negating the count puts the biggest counts first without reversing the names.
```

## Sets answer "is it there?" in one step

`x in some_set` takes about the same time however big the set is. Lists have to
look through every item. That turns some O(n²) ideas into O(n):

```python
present = set([4, 1, 7, 3])
for seat in [1, 2, 3]:
    print(seat, seat in present)
```

A useful trick with a set of numbers: you can tell whether a number is the
**start** of a run of neighbours by asking whether `n - 1` is missing.

```python
seats = {10, 11, 12, 20}
starts = [n for n in seats if n - 1 not in seats]
print(sorted(starts))
```
