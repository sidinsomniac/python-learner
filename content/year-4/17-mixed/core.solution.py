def final_marks(actions):
    board = []
    undone = []
    for action in actions:
        if action.startswith("add "):
            board.append(action[4:])
            undone.clear()
        elif action == "undo" and board:
            undone.append(board.pop())
        elif action == "redo" and undone:
            board.append(undone.pop())
    return board
