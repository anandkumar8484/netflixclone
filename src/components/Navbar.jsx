import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MovieSearch from "./MovieSearch";
import { useMovies } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { getAuth, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { IoSunny } from "react-icons/io5";
import { IoMdMoon } from "react-icons/io";

function Navbar() {
  const { allMovies, setSearchTerm } = useMovies();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.getAttribute("data-theme") || "dark");
  
  const handleLogout = async () => {
    try {
      await signOut(getAuth());
      toast.success("Signed out");
      // Router will handle redirect for protected routes
    } catch (err) {
      toast.error(err.message || "Logout failed");
    }
  };

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  // allow vertical scrolling when mobile menu is open (don't block scrolling completely)
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflowX = "hidden";
    } else {
      document.body.style.overflowX = "";
    }
    return () => {
      document.body.style.overflowX = "";
    };
  }, [mobileOpen]);

  return (
  <header className="bg-nav backdrop-blur sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-xl md:text-xl font-bold text-text">
          🎬 <span className="hidden sm:inline">Movie Explorer</span>
        </Link>

        <div className="flex-1">
          <MovieSearch movies={allMovies} onSearch={(q) => setSearchTerm(q)} />
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <div className="text-sm text-text">{user.email}</div>
              <button onClick={handleLogout} className="px-3 py-2 rounded bg-primary text-white">Logout</button>
            </>
          ) : ( 
            <>
              <Link to="/login" className="px-3 py-2 rounded bg-primary text-white">Login</Link>
              <Link to="/signup" className="px-3 py-2 rounded bg-primary text-white">SignUp</Link>
            </>
          )}
           <div className="">
              <button className="px-3 py-2 rounded bg-card text-text text-xl" onClick={handleToggleTheme}>
                {theme === 'dark' ? <IoSunny /> : <IoMdMoon />}
              </button>
            </div>
        </div>

        <p onClick={() => setMobileOpen((s) => !s)} className="md:hidden text-xl text-text">
          {mobileOpen ? <i className="fa-solid fa-xmark"></i> : <i className="fa-solid fa-bars"></i>}
        </p>
      </div>

      {mobileOpen && (
        <div className="md:hidden navbar-custom border-t border-gray-700 px-4 py-3">
          <div className="flex flex-col gap-2">
            {user ? (
              <>
                <div className="text-sm text-text">{user.email}</div>
                <button onClick={handleLogout} className="px-3 py-2 rounded bg-primary text-white">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 rounded bg-primary text-white">Login</Link>
                <Link to="/signup" className="px-3 py-2 rounded bg-primary text-white">SignUp</Link>
              </>
            )}
            <div className="mt-2">
              <button className="px-3 py-2 rounded bg-card text-text text-xl" onClick={handleToggleTheme}>
                {theme === 'dark' ? <IoSunny /> : <IoMdMoon />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default React.memo(Navbar);
