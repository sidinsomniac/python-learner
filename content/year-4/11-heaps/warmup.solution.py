import heapq


def fastest_three(laps):
    return [broom for seconds, broom in heapq.nsmallest(3, [(seconds, broom) for broom, seconds in laps])]
