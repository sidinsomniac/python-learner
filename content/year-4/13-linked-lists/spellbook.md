# Linked lists

- A `Node` has `value` and `next`; the last `next` is None. Walk with `while node: ...; node = node.next`.
- No indexing: reaching item k takes k steps. Inserting after a node is O(1): `node.next = Node(v, node.next)`.
- **Fast/slow pointers:** fast moves 2, slow moves 1. When fast ends, slow is at the middle.
- **Reverse in place:** walk with `prev`, `current`; save `current.next` before pointing it back at `prev`.
- **Floyd:** fast and slow meet inside a loop; then one from the head and one from the meeting point, both at speed 1, meet at the loop's start. O(1) memory.
