# JSON

- `json.loads(text)` → dicts, lists, str, int/float, True/False, None. Bad JSON raises `json.JSONDecodeError` (a ValueError).
- `json.dumps(data, sort_keys=True, indent=2)` → text. Python's True/None become true/null.
- JSON needs double quotes and no trailing commas.
- Validate before you trust: missing keys (`"x" in d`), wrong types (`isinstance`). **`isinstance(True, int)` is True**: check bool first.
- To typed objects: `Owl(**entry)`; back again: `dataclasses.asdict(obj)`.
