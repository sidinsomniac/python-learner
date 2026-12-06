def longest_row(seats):
    taken = set(seats)
    best = 0
    for seat in taken:
        if seat - 1 in taken:
            continue
        length = 1
        while seat + length in taken:
            length += 1
        best = max(best, length)
    return best
