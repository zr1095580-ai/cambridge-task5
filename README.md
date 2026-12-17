# Cambridge Accreditation System — Task 5

Continues the Task 4 Angular 19 standalone application. Public pages, Admin, Training Center and Trainer portals share in-memory services. No backend or real authentication.

## Run
Use Node.js 22 LTS. From this directory: `npm install`, `npm start`, then open http://localhost:4200. Run `npm run build` for production compilation.

## Demonstration accounts
| Username | Password | Role |
|---|---|---|
| admin | Admin123! | Admin |
| center | Center123! | TrainingCenter |
| trainer | Trainer123! | Trainer |

The center account is linked to center 1; the trainer account is linked to trainer 101, who teaches course 1 at that center. Use students 1 and 2 for a multi-student certificate request. Log out and switch accounts without refreshing to retain shared in-memory data. The predefined session ID is restored on refresh, but data and newly registered accounts reset. Passwords are not stored in sessionStorage. These credentials and frontend guards are strictly for demonstration, not security.

## Routes
Public: `/`, `/training-centers`, `/trainers`, `/login`, `/register`.
Admin: `/admin`, `/admin/centers`, `/admin/trainers`, `/admin/certificates`, `/admin/points`.
Center: `/center`, `/center/students`, `/center/courses`, `/center/trainers`, `/center/certificates`.
Trainer: `/trainer`, `/trainer/courses`, `/trainer/students`, `/trainer/certificates`.
Unknown routes display Not Found. Protected portals use role guards.

Certificate requests validate all relationships before committing one request and individual certificates. Each certificate advances independently, with chronological history. To preserve references, students and courses with certificates cannot be removed, and linked courses cannot change trainers. Points default to weights of 1 each. See TASK5-TESTING.md for manual verification.

## Verification status
TypeScript syntax transpilation was checked. Angular dependency installation failed because npm registry DNS was unavailable in the authoring environment. Production build and browser tests remain unverified.
