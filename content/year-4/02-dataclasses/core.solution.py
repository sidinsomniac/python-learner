from dataclasses import dataclass
from enum import Enum
from typing import Optional


class Room(Enum):
    OWLERY = "owlery"
    SORTING = "sorting"
    KITCHENS = "kitchens"
    R9 = "r9"


@dataclass
class Shift:
    elf: str
    room: Room
    hours: int = 8
    key_holder: Optional[str] = None


def parse_rota(lines: list[str]) -> list[Shift]:
    shifts = []
    for line in lines:
        if not line.strip():
            continue
        parts = [part.strip() for part in line.split(",")]
        holder = parts[3] if len(parts) > 3 else None
        shifts.append(Shift(parts[0], Room(parts[1]), int(parts[2]), holder))
    return shifts


def key_holders(shifts: list[Shift], room: Room) -> list[str]:
    return sorted({shift.key_holder for shift in shifts if shift.room is room and shift.key_holder})
