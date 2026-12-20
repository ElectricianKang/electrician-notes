// Firebase web configuration is public by design; NEVER put admin passwords,
// service account credentials or private keys here.
// Replace these placeholders after creating your Firebase project.
export const firebaseConfig = {
  apiKey: "REPLACE_WITH_FIREBASE_API_KEY",
  authDomain: "REPLACE_WITH_PROJECT_ID.firebaseapp.com",
  projectId: "REPLACE_WITH_PROJECT_ID",
  appId: "REPLACE_WITH_FIREBASE_APP_ID"
};
// Set to the UID of the ONE Firebase Authentication user who may administer events.
// This is only a UI hint; Firestore security rules independently enforce the UID.
export const adminUid = "REPLACE_WITH_ADMIN_UID";
