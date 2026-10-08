import heapq


def nearest(owls, k):
    return heapq.nsmallest(k, owls, key=lambda owl: (owl[0] * owl[0] + owl[1] * owl[1], owl[0], owl[1]))
