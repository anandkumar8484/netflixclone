import { initializeApp } from "firebase/app";

export function initFirebase() {
    try {
        const firebaseConfig = {
            apiKey: "AIzaSyCvrQjBoEROehz81wNyW4tMHrQlo_YXjGQ",
            authDomain: "react-auth-project-67038.firebaseapp.com",
            projectId: "react-auth-project-67038",
            storageBucket: "react-auth-project-67038.firebasestorage.app",
            messagingSenderId: "1090372106353",
            appId: "1:1090372106353:web:cf1b59313a8466a3da43d0",
            measurementId: "G-QEDVVN8ZLG"
        };
        initializeApp(firebaseConfig);
    } catch (e) {
        // silent - initialization may fail if env vars missing in dev
        // console.warn("Firebase init failed:", e);
    }
}


