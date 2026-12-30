# wire-harness-lead-store-app

Trolley completeness check for a wire-harness lead store: scan a trolley, scan each batch ticket, see what is still missing. English and Egyptian Arabic.

**Open the app:** https://wire-harness-lead-store.onrender.com/

**On phones:** https://yaminakkady.github.io/wire-harness-lead-store-app/ (the same app and database; some mobile networks do not reach the first address)

- `index.html` is the whole app: no build step. From an https:// address it talks only to the one online database; from a file, localhost or a plain http:// server it makes no external requests unless a device is linked.
- `dist/sw.js` is optional (Render publishes `dist`, and copies `index.html` into it): put it beside `index.html` and, over HTTPS, a device that opened the app once can open it again on a weak or missing network. New versions still come first when the network answers within 3 seconds.
- **One database for everyone:** on the website, signing in with a username and password opens the shared data on any phone or computer. Records already saved on that device are added to it and never overwrite a shared record. A secret link or a **shared folder** (computer Chrome or Edge) still work as options. No password or link is stored here.
- The developer account adds the other users. Linked devices share the accounts.
- **Permissions**: for every role and every user, each page is No access, View only or Full access, and each part of a page is Active or Inactive. Open them from Users or from the Permissions button on the page itself. A user's own switches win over the role. This organises work in the app; it is not server security.
- **Edit layout** (Layout screen, engineer role and up): drag, copy, space and resize trolleys; shared with linked devices.
- **Layout 1 / Layout 2**: the actual floor (areas 1 and 2) and the standby floor (areas 3 and 4). "Add new trolleys" fills free places top to bottom, left to right, moves on to the next area when one is full, and recommends a smaller spacing when nothing fits. Sizes are defaults until typed in.
- **Areas** (Edit layout): add, resize, hide, show or delete an area; set its size, rows, walkways (80 cm at least) and direction. Every save keeps the version before it.
- **Receive and issue**: scan tickets into the store, then issue one ticket or a whole trolley to a line. The **movement log** shows when and who for every ticket, by hour, shift or day. Cancelled movements stay in the log.
- **Week and batch dashboard** under the layout, read from the MLS `Job_Mark` (for example `CPS WK51.P2`): filled, issued, missing, trend and codes that will miss their time.
- **Issue permit** (Home): scan the trolley, then its kitting list. The trolley is issued and its place on the layout is empty again. An incomplete trolley asks first.
- **Build plan**: upload each week's workbook as it is. Filter by line, search a code to see its day, and see what the next shift needs that is not closed yet.
- **All databases in one Excel file** (Databases): download, edit, upload. It shows what will change and asks before saving; empty cells never clear a value.
- **Screen options** (Setup): each changed screen can be switched back to how it was.
- **VSM** is worked out from the log, the MLS times and the layout; only what the data cannot know is typed in.
- **Trolley database** decides which codes each trolley carries (shift leader and up). On the floor, operators only scan the trolley and then the tickets.
- **Tabs**: every page, table and record has its own address and tab. Ctrl-click or middle-click opens it in a new browser tab.
- **Connected databases**: tap a trolley, code or job in any table to see everything linked to it.
- **Empty Excel files**: each import has a "Download empty Excel" button. The filled file goes back in at the same place, headers unchanged.
- **Team list**: upload people by ID. New people wait for approval; people no longer on the list are switched off, never deleted.
- **Camera** needs HTTPS. Browsers with no barcode reader of their own (Safari on iPhone) use the ZXing library (MIT) at the end of `index.html`.
- **Select or hold any text** to copy it.
- **Circuits are fixed:** an import adds codes; it asks before changing the circuits of a saved code.
- The layout map and VSM numbers come from the layout workbook you import; no factory data is in this repository.
- `kitting_list_sample.xlsx` and `mls_report_sample.xlsx` are made-up files for trying the two imports.
- Do not commit real factory exports here: this repository is public.
