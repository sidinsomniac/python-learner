OPERATORS = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: int(a / b),
}


def evaluate(tokens):
    stack = []
    for token in tokens:
        if token in OPERATORS:
            if len(stack) < 2:
                raise ValueError(f"{token} needs two numbers")
            right = stack.pop()
            left = stack.pop()
            if token == "/" and right == 0:
                raise ZeroDivisionError("division by zero")
            stack.append(OPERATORS[token](left, right))
        else:
            stack.append(int(token))
    if len(stack) != 1:
        raise ValueError("a formula must leave exactly one number")
    return stack[0]
