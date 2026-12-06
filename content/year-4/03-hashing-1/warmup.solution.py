def same_shape(a, b):
    if len(a) != len(b):
        return False
    forwards = {}
    backwards = {}
    for x, y in zip(a, b):
        if forwards.setdefault(x, y) != y or backwards.setdefault(y, x) != x:
            return False
    return True
