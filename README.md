# wire-harness-lead-store-app

Trolley completeness check for a wire-harness lead store: scan a trolley, scan each batch ticket, see what is still missing. English and Egyptian Arabic.

**Open the app:** https://wire-harness-lead-store.onrender.com/

- `index.html` is the whole app: no build step. It makes no external requests unless a device is linked to the online database.
- Data stays in the browser that imported it until the device is linked, in Setup, to the **online database** (a secret link, any device) or a **shared folder** (computer Chrome or Edge). Linked devices share data, users and scans. The secret link is never stored here.
- The developer account adds the other users. Linked devices share the accounts.
- **Edit layout** (Layout screen, engineer role and up): drag, copy, space and resize trolleys; shared with linked devices.
- **Layout 1 / Layout 2**: the actual floor (areas 1 and 2) and the standby floor (areas 3 and 4). "Add new trolleys" fills free places top to bottom, left to right, moves on to the next area when one is full, and recommends a smaller spacing when nothing fits. Sizes are defaults until typed in.
- **Trolley database** decides which codes each trolley carries (shift leader and up). On the floor, operators only scan the trolley and then the tickets.
- **Select or hold any text** to copy it.
- **Circuits are fixed:** an import adds codes; it asks before changing the circuits of a saved code.
- The layout map and VSM numbers come from the layout workbook you import; no factory data is in this repository.
- `kitting_list_sample.xlsx` and `mls_report_sample.xlsx` are made-up files for trying the two imports.
- Do not commit real factory exports here: this repository is public.
