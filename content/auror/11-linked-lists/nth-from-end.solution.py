class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next


def cut_from_end(head, n):
    dummy = Node(None, head)
    front = back = dummy
    for _ in range(n):
        front = front.next
    while front.next is not None:
        front = front.next
        back = back.next
    back.next = back.next.next
    return dummy.next
