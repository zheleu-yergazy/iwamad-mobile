import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyAN•••••••••••••••••••••••••••••••',
  authDomain: 'iwamad-chat-78cc3.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-78cc3-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-78cc3',
  storageBucket: 'iwamad-chat-78cc3.firebasestorage.app',
  messagingSenderId: '1043269354704',
  appId: '1:1043269354704:web:d0e31660460feddee88ad5',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
