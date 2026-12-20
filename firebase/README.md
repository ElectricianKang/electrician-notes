# Electrician Notes Calendar setup

The calendar page is at /calendar/. It uses FullCalendar, Firebase Authentication (email/password), and Cloud Firestore. It is not operational until you complete the following setup.

1. Create a Firebase project at https://console.firebase.google.com/ and register a Web app.
2. Enable Authentication > Sign-in method > Email/Password. Create your single administrator account in Authentication > Users.
3. Copy that user's UID from Authentication > Users.
4. Create a Cloud Firestore database in production mode, choosing an appropriate location (prefer an Australian region where available).
5. Edit `assets/js/calendar-config.js` with the Web app's Firebase configuration and your administrator UID.
6. Edit `firebase/firestore.rules`, replacing `REPLACE_WITH_ADMIN_UID` with that same UID. Publish the rules in Firestore > Rules. **GitHub does not deploy these rules automatically.**
7. In Authentication > Settings > Authorized domains, add `electriciankang.github.io` if not already present.
8. Verify while logged out: public events load, private events cannot be read, edit controls are absent. Verify with administrator login: private events load and event create/edit/delete work.
9. Test on a phone and verify the calendar URL under the site's base path.

Security: never commit an admin password, Firebase service account JSON or other private credentials. Firebase Web API keys are public identifiers, not authorization. Firestore rules are the actual access boundary. A public GitHub repository must not contain private calendar entries.

Notes:
- All date/time inputs are interpreted in Perth (UTC+08:00).
- This first version supports timed events. Recurring and all-day event editors can be added later.
- Switching visibility writes the new document then deletes the old one; if the second step fails, remove the duplicate manually.
- Admin login is email/password; the UID check in Firestore rules protects writes and private reads.
