# Lesson 10: Linked Lists

A Python list stores its items side by side, so `items[500]` is instant. A
**linked list** is a chain of **nodes**: each holds a value and a pointer to
the **next** node. There's no index and no stored length, just "what comes
next".

## Nodes

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = Node("owl", Node("relay", Node("Ministry")))
node = head
while node is not None:
    print(node.value)
    node = node.next
```

The last node's `next` is `None`. A function that's given the **head** can
reach every node by following `next`.

```checkpoint
q: How do you get to the 500th value in a linked list?
options: ["head[499]", "Follow next 499 times from the head", "head.value[499]"]
answer: 1
why: There's no index - the only way to reach a node is to walk the chain from the start.
```

## Changing the chain means changing pointers

Inserting after a node is two pointer moves, with no shifting:

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def insert_after(node, value):
    node.next = Node(value, node.next)

head = Node("Hogwarts", Node("Ministry"))
insert_after(head, "Leeds")
node = head
while node:
    print(node.value, end=" -> ")
    node = node.next
print("None")
```

Order matters: build the new node pointing at the **old** next before
`node.next` is overwritten, or the rest of the chain is lost.

## Fast and slow pointers

Two walkers on the same chain, one moving **two** steps for every one step of
the other, answer questions in one pass. If the fast one reaches the end, the
chain has an end. Here's whether a chain has an even number of nodes:

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def has_even_length(head):
    fast = head
    while fast is not None and fast.next is not None:
        fast = fast.next.next
    return fast is None

print(has_even_length(Node(1, Node(2))), has_even_length(Node(1, Node(2, Node(3)))))
```

## Cycles

If some node's `next` points back to an **earlier** node, walking the chain
never ends. A fast and a slow pointer will then **meet** inside the loop,
like runners on a track. That's Floyd's cycle detection: it needs no extra
memory at all.

```checkpoint
q: In a chain with a loop, why must the fast and slow pointers eventually meet?
options: ["They start in the same place", "Inside the loop, the fast one gains one node per step, so it must land on the slow one", "Python stops them after 1000 steps"]
answer: 1
why: Once both are in the loop, the gap between them shrinks by one each step, so it reaches zero.
```

There's a lovely second half to Floyd's trick: after they meet, put one
pointer back at the head and move **both** one step at a time. They meet
again exactly where the loop **begins**. (Draw it: the distance from the head
to the loop's start equals the distance from the meeting point onwards to it,
going round.)
