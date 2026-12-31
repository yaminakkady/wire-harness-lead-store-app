# wire-harness-lead-store-app

Read `README.md` first. The app is one file, `index.html`, with no build step for the user.

## Working preferences

- Reply to the owner in Egyptian Arabic, short, without explaining code.
- When an option is asked to change, add the new choice to a list next to the old one so either can be switched back on. Do not remove the old behaviour.
- Never delete data, areas or settings without a confirmation, and offer hide or restore instead where possible.
- Never fix a count, size or number of areas in code. Sizes, walkways, rows, spacing and areas must be editable in the app, with sensible defaults.
- Give every data screen the usual website basics without being asked: copy, cut, paste, undo, redo, select one, several, a row or all, search, keyboard shortcuts, add, edit, hide, restore.
- Apply a repeated correction to every screen it fits, not only the one it was said about.
- Layout: a trolley is 70 x 120 cm, 30 cm apart by default. Rows that face each other need a walkway of at least 80 cm; the default pattern is row, walkway, two rows, walkway, row.
- Layout: areas of one floor stand side by side; the new floor is drawn below the present one (a Setup option puts it on the right). The shift leader office comes first, then trolley 1. Zone names are shown in full, and every trolley shows its code and percent.
- The operator's scan screen shows only the trolley, the code and the scan box.
- This repository is public: no factory data, names, passwords, server paths or secret links.

## Pages and scan flow
- The app looks and moves like a normal website: a menu bar of pages on top (never at the side), no tabs inside the page. The earlier look and the earlier scan screen stay under Setup > screen options.
- The layout page keeps the distribution of the layout file exactly: same areas side by side, same rows and order, office and walkways. Only the look may change.
- The layout page is one screen: a summary, then the floor in the drawing's own look. A short project name stands once over trolleys that stand together; each trolley shows only its number, percent, state, late mark and new or old CPS. Everything else opens on a press.
- A trolley can hold several derivatives. Each has its own quantity and tickets; the trolley is complete only when all of them are.
- The build plan sets the codes of the week by shift, the kitting list is the fixed database of circuits, and the CPS (MLS report) is the daily work. Loading a CPS never changes the kitting lists and keeps the jobs of the earlier CPS. A code without a kitting list is shown as such, never filled in.
- Scan order: trolley, project (filled from the trolley database when known), derivative, quantity, tickets. A circuit is complete only when its tickets add up to the quantity typed for the trolley; the trolley is complete only when every circuit is.
- Ticket code: 9 characters of the MLS job, a letter if the job was split, then 3 digits for the ticket number. The same ticket is never accepted twice, on any trolley.
- Nothing goes to `main` before the owner has seen it: every push to `main` publishes.
- A ticket serial is 12 or 13 characters: the job (first 9), sometimes a letter, then the 3-digit ticket number. The job is looked up by its first 9 characters only, on the ticket and in the CPS alike; a repeat is judged by the whole serial. A serial without its ticket number is refused.
- A scan is read and confirmed by itself, with or without an Enter from the scanner. The button beside the box is OK; a finger on the box opens the keyboard.
- Scan database and history: two server tables of their own (`ls_log_put`, `ls_log_get`), filled through a small queue on the device that never stops the work. Without the tables the app works as before and the pages show what the device has.
- On the scan page every done step can be pressed to go back to it, and the arrow goes back one step at a time (the browser's own back leaves the page). Going back clears that step and the ones after it on the screen only; the trolley keeps what is saved until the new choice is confirmed, and scanned tickets always stay.
- Once one ticket is scanned on a trolley load, the scan steps are locked: only an admin or a developer goes back, and that returns all tickets of that load (`res: 'returned'`, with `rb` who and `rt` when; the row is never erased, and the ticket may be scanned again). The server drops returned scans sent by any other role (`ls_put`, `ls_log_put`).
- Databases page (section 9s), admin and developer only: tick rows to delete, stop, activate, edit or export; import adds only new rows, replaces the part in the file, or replaces all. Rows that leave a table move to `meta` records `bin:<database>:<id>` (`st` del or off) and can come back. Go through `mgSave` for any such change, never delete a row directly, and keep export and import lossless (every column in `DBM`, the rest in `other`).
- A ticket number above the job's own count (planned or cut quantity, whichever is more, by its bundle) or 000 is refused; unknown quantity = no check; 100 on top of a real number (13 tickets, printed 113) is taken, since such tickets exist. Choosing a row in the unmatched list is for admin and developer only and goes to the history as `pick`. A ticket of an older CPS than its trolley is asked about once for a trolley load and CPS. Closed, locked or deleted jobs stay accepted: his choice.
- After a dialog closes, the scan box must get its caret back (blur and focus), or it looks active and takes no characters.
- A bare number read while a trolley is not complete asks before moving to that trolley (a cut read once moved the scan to an empty trolley and every ticket after it was refused).
- Same circuit rule: a ticket of another derivative is taken when wire, length, both terminals and both seals equal exactly one row whose seals are known. Side codes alone never count: other projects use the same ones for other leads. No twists.
- Every scan check has its own on/off box in Settings (`CHK`, one shared setting `chk:<key>` each, all on by default, admin or developer only, each change in the history). A new check goes into `CHK` too, with a line on what a scan does without it. What cannot be off: open trolley, open code, known quantity, one row on the list.
