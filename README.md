# wire-harness-lead-store-app

Trolley completeness check for a wire-harness lead store: scan a trolley, scan each batch ticket, see what is still missing. English and Egyptian Arabic.

**Open the app:** https://wire-harness-lead-store.onrender.com/

- `index.html` is the whole app: no build step, no server, no external requests.
- Data stays in the browser that imported it. Two devices do not see each other's scans.
- The first person to open it on a device signs in with `admin` / `123` (and must change it) or taps New user, then adds the other users. Accounts are saved on that device only.
- **Edit layout** (Layout screen, engineer role and up): drag, copy, space and resize trolleys; saved on that device only.
- **Layout 1 / Layout 2**: the actual floor (areas 1 and 2) and the standby floor (areas 3 and 4). "Add new trolleys" fills free places top to bottom, left to right, moves on to the next area when one is full, and recommends a smaller spacing when nothing fits. Sizes are defaults until typed in.
- **Trolley database** decides which codes each trolley carries (shift leader and up). On the floor, operators only scan the trolley and then the tickets.
- **Select or hold any text** to copy it.
- **Circuits are fixed:** an import adds codes; it asks before changing the circuits of a saved code.
- The layout map and VSM numbers come from the layout workbook you import; no factory data is in this repository.
- `kitting_list_sample.xlsx` and `mls_report_sample.xlsx` are made-up files for trying the two imports.
- Do not commit real factory exports here: this repository is public.
