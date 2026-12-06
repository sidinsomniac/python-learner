# Designing a small service

- One job per piece: data layer (store), client (talks out), service (validates and decides).
- Hide the store's internals (`_items`); offer methods that answer questions.
- **Pass the client in** (`Service(client)`); any object with the right method works - fakes in tests.
- Validate once, at the edge; skip and log bad entries; inside, trust typed records.
- Compare two systems by key: `for k in sorted(a.keys() | b.keys())`, and a key on one side only is a disagreement.
