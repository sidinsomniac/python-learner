def days_until_warmer(temps):
    waits = [0] * len(temps)
    waiting = []
    for i, t in enumerate(temps):
        while waiting and temps[waiting[-1]] < t:
            day = waiting.pop()
            waits[day] = i - day
        waiting.append(i)
    return waits
