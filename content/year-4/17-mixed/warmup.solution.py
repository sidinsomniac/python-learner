def overlap(claimed, logged):
    logged_set = set(logged)
    kept = set()
    found = []
    for hour in claimed:
        if hour in logged_set and hour not in kept:
            kept.add(hour)
            found.append(hour)
    return found
