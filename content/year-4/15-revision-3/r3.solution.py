import heapq


def top_marks(head, k):
    marks = []
    node = head
    while node is not None:
        marks.append(node.value)
        node = node.next
    best = heapq.nsmallest(k, marks, key=lambda mark: (-mark[0], mark[1]))
    return [champion for score, champion in best]
