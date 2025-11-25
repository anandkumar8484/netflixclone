import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// restore theme saved by user (dark | light)
const savedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

import AppShell from "./AppShell";
import Home from "./components/Home";
import MovieDetail from "./components/MovieDetail";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

import { AuthProvider } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext";

import "./index.css";
import { initFirebase } from "./firebase";

// init firebase (safe even if env vars not set)
initFirebase();

// (theme already restored above before imports)

// Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Home /> },
      { path: "movies/:id", element: <MovieDetail /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
    ],
  },
]);

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <MovieProvider>
        <RouterProvider router={router} />
        <Toaster position="top-right" />
      </MovieProvider>
    </AuthProvider>
  </React.StrictMode>
);
