import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// TODO: replace every value with the firebaseConfig from your own Firebase project
// (Project settings → General → Your apps → iwamad-mobile).
const firebaseConfig = {
  apiKey: 'REPLACE_ME',
  authDomain: 'REPLACE_ME.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-xxxxx-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'REPLACE_ME',
  storageBucket: 'REPLACE_ME.firebasestorage.app',
  messagingSenderId: 'REPLACE_ME',
  appId: 'REPLACE_ME',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
