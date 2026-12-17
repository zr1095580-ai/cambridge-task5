# Task 3 acceptance testing

Status: implementation prepared; runtime checks below are pending. The packaging environment has Node.js but npm installation failed with EAI_AGAIN (registry DNS unavailable). Angular compilation and browser behavior have not been verified. Run `npm install`, `npm start`, then execute the following checks. Use `npm run build` for the final production build.

| # | Test | Expected result |
|---|---|---|
| 1 | Open all six public/admin routes directly and via links | Correct pages render |
| 2 | Open `/invalid` and `/admin/invalid` | Not Found page |
| 3 | Open dashboard after fresh load | Centers 6 total, 4 active, 2 inactive; trainers 6 total, 5 active, 1 inactive |
| 4 | Add an active center with all required fields | New unique ID and admin row |
| 5 | Navigate to public centers without refresh | New center appears |
| 6 | Edit the new center name and location | Changes appear in both views |
| 7 | Withdraw the center, confirm | Inactive admin row; absent publicly |
| 8 | Add trainer linked to an active center, then edit specialization | New unique ID and updated row |
| 9 | Navigate to public trainers | New active trainer appears with center name |
| 10 | Withdraw trainer, confirm | Inactive admin row; absent publicly |
| 11 | Withdraw an active center with active trainers | Center and associated trainers disappear publicly; trainer records retained |
| 12 | Inspect both management tables | Inactive records remain visible |
| 13 | Submit empty/whitespace forms and unselected center | Validation prevents save; invalid center IDs also rejected by service |
| 14 | Search mixed-case names and nonexistent names | Case-insensitive results; empty-state messages |
| 15 | Navigate between public/admin pages after editing | Data retained without full reload |
| 16 | Test desktop and narrow mobile viewport | Navigation wraps, forms fit, tables scroll horizontally |
| 17 | Run `npm run build` | Successful Angular production build |

Additional checks: cancel withdrawal and verify no change; edit an inactive record to Active; verify dashboard counts change; refresh and verify seed data resets. Initial public counts: 4 centers and 4 trainers. Maya Saleem is active but excluded publicly because her center is inactive.
