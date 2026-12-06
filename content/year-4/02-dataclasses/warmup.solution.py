from dataclasses import dataclass


@dataclass
class Shift:
    elf: str
    room: str
    hours: int = 8


def long_shifts(shifts):
    return [shift.elf for shift in shifts if shift.hours > 8]
