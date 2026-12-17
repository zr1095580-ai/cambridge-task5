# Task 4 verification checklist
Status: manual browser tests and Angular production build NOT RUN; Angular dependencies were unavailable in the preparation environment. The following are expected outcomes, not observed results.

| Test | Procedure and expected result |
|---|---|
| 1 | Open /center directly; selector and dashboard appear. |
| 2 | Navigate Students, Courses, Trainers and Dashboard; no full reload. |
| 3 | Select center 1 then 2; selection persists across routes. |
| 4 | Dashboard shows selected center details; no selection shows message. |
| 5 | Add, edit, remove student; confirm removal and verify list. |
| 6 | Submit blank fields and malformed email; validation blocks save. |
| 7 | Add, edit, remove course with same-center trainer. |
| 8 | Submit zero hours or reversed dates; save is blocked. |
| 9 | Verify dropdown excludes other-center trainers; service rejects mismatched IDs. |
| 10 | Switch centers while editing; form resets and records are scoped. |
| 11 | Check counts before and after adding/removing records. |
| 12 | Associated Trainers shows inactive trainers too (center 4); no editing actions. |
| 13 | Check public routes and case-insensitive search; inactive records hidden. |
| 14 | Check Admin routes, statistics, forms and withdrawal; moving a trainer with courses is blocked. |
| 15 | Test desktop and narrow mobile widths; tables scroll horizontally. |
| 16 | Run npm install and npm run build; verify successful exit. |
