# wire-harness-lead-store-app

Trolley completeness check for a wire-harness lead store: scan a trolley, scan each batch ticket, see what is still missing. The interface is Egyptian Arabic.

**Open the app:** https://wire-harness-lead-store.onrender.com/

- `index.html` is the whole app: no build step, no server, no external requests.
- Data stays in the browser that imported it. Two devices do not see each other's scans.
- `kitting_list_sample.xlsx` and `mls_report_sample.xlsx` are made-up files for trying the two imports.
- Do not commit real factory exports here: this repository is public.
