# Attendance System v2

QR attendance web app for lectures. Plain HTML, CSS and JavaScript on Firebase (Auth + Firestore + Hosting).

- Professor: signs in (doctor account approved by admin), opens a session, shows a QR with a rotating code.
- Student: scans the QR, enters the university ID, attendance is registered. Each phone is bound to one student.
- Attendance percentages, export (CSV / print), student import and phone unbinding are in `professor.html`.

## Structure

- `firebase.json` : Firebase Hosting + Firestore rules config
- `public/` : the site (`index.html`, `student.html`, `professor.html`, `common.js`, `style.css`, `firebase-config.js`, `firestore.rules`)

Live test site: https://attendance-test-d1df0.web.app

The Firebase web config in `public/firebase-config.js` is a public client config. Access is controlled by `firestore.rules`.

The older version is in the `attendance-system` repo.
