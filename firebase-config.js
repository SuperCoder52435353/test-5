// Firebase Configuration and Initialization
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoqmMk6OMma0qAFQ5ZBWSlWkjoRMtFJ3A",
  authDomain: "messnger-1bd7c.firebaseapp.com",
  databaseURL: "https://messnger-1bd7c-default-rtdb.firebaseio.com",
  projectId: "messnger-1bd7c",
  storageBucket: "messnger-1bd7c.appspot.com",
  messagingSenderId: "835742186578",
  appId: "1:835742186578:web:5b8dc659032bdf3817b38b",
  measurementId: "G-MQWBJ9X3Z8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// Google Provider Configuration
const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Supabase removed — using Firebase only for auth and realtime database

// Admin credentials
const ADMIN_USERNAME = 'agent';
const ADMIN_PASSWORD = 'PASSWORDABDURAXMON';

// Global state
window.appState = {
  currentUser: null,
  currentChat: null,
  isAdmin: false,
  users: new Map(),
  messages: new Map(),
  privateChats: new Map(),
  blockedUsers: new Set()
};

// Export configurations
export { 
  app, 
  auth, 
  database, 
  googleProvider,
  ADMIN_USERNAME,
  ADMIN_PASSWORD
};
