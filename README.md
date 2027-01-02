# Attendance System v2 — Damanhour National University

QR attendance web app for lectures. Plain HTML, CSS and JavaScript with Firebase Auth + Firestore as the backend.

- **Admin** (`public/admin.html`): approves/rejects new doctor accounts, removes doctors, downloads backups, checks system health and browser errors.
- **Doctor** (`public/professor.html`): signs in with an approved account, imports the student roster, opens a session and shows a QR code that rotates every 60 seconds (the previous code is accepted for 15 more seconds). GPS hall check is optional and off by default (200 m radius when enabled).
- **Student** (`public/student.html`): first time enters the university ID to bind it to that phone; later lectures are QR scan only. One phone = one student ID; the doctor can unlink from the live session.
- Reports: print/PDF in a separate tab and CSV (current and past lectures), Arabic/English interface.

## Structure

- `public/` — the site (`index.html`, `student.html`, `professor.html`, `admin.html`, `common.js`, `lang.js`, `style.css`, `firebase-config.js`, `firestore.rules`)
- `firebase.json` — Firestore rules config (Firebase Hosting is disabled; do not use the old web.app link)

Live site (GitHub Pages): https://aaboashraf2007-lgtm.github.io/attendance-system-v2/

The Firebase web config in `public/firebase-config.js` is a public client config. Access is controlled by `public/firestore.rules`, which must be published in the Firebase Console after every change.

## Data model (Firestore)

`doctorRequests` → `doctors` · `courseStudents` (roster per doctor and course) · `enrollments` + `uids` (student ID ↔ phone) · `sessions/{id}/attendance` and `sessions/{id}/live` · `stats` (percentage per course, minimum 75%)

## Setup

1. Create a Firebase project; enable Email/Password and Anonymous sign-in, and Firestore.
2. Put the web config in `public/firebase-config.js` and publish `public/firestore.rules`.
3. Create the first `admins/{email}` document in the console. Admin-by-email only works after that email is verified in Firebase Auth — verify the current admin email BEFORE publishing rules that require `email_verified`, or the admin is locked out.
4. `sijil` data is admin-only in the rules. Do not publish that until the Sijil site has a real verified admin account, or its anonymous saving stops.
4. Serve the folder over HTTPS (e.g. GitHub Pages).

## Known limitations

- A QR photo can still be forwarded within about 75 seconds (60 s rotation + 15 s grace for the previous code). GPS is optional and can be spoofed.
- The first phone to enter an ID is bound to it. New bindings are flagged so the doctor can check them.
- A signed-in user who knows the roster document ID can read that student's name.
