# Attendance System v2 — Damanhour National University

QR attendance web app for lectures. Plain HTML, CSS and JavaScript with Firebase Auth + Firestore as the backend.

- **Admin** (`public/admin.html`): approves/rejects new doctor accounts, removes doctors, downloads backups, checks system health and browser errors.
- **Doctor** (`public/professor.html`): signs in with an approved account, imports the student roster, opens a session and shows a QR code that rotates every 20 seconds. GPS hall check is optional and off by default (200 m radius when enabled).
- **Student** (`public/student.html`): first time enters the university ID to bind it to that phone; later lectures are QR scan only. One phone = one student ID; the doctor can unlink from the live session.
- Reports: print/PDF in a separate tab and CSV (current and past lectures), Arabic/English interface.

## Structure

- `public/` — the site (`index.html`, `student.html`, `professor.html`, `admin.html`, `common.js`, `lang.js`, `style.css`, `firebase-config.js`, `firestore.rules`)
- `firebase.json` — Firestore rules config (Firebase Hosting is disabled; do not use the old web.app link)

Live site (GitHub Pages): https://aaboashraf2007-lgtm.github.io/attendance-system-v2/

The Firebase web config in `public/firebase-config.js` is a public client config. Access is controlled by `public/firestore.rules`, which must be published in the Firebase Console after every change.
