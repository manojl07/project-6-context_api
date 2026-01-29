import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { toggleTheme } = useTheme();

  return (
<nav className="flex items-center justify-between px-6 py-4 bg-gray-400 dark:bg-gray-800">
  <Link to="/" className="text-3xl font-extrabold ">
    My Blog's
  </Link>

  <div className="flex items-center gap-4">
    {/* Toggle Theme */}
    <button
      onClick={toggleTheme}
      className="
        px-4 py-1.5 rounded-full text-sm font-semibold
        bg-linear-to-r from-indigo-500 to-purple-500 text-white
        shadow-md shadow-indigo-500/30
        transform transition-all duration-200 ease-in-out
        hover:shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-1px
        active:scale-95
      "
    >
      Theme
    </button>

    {isAuthenticated ? (
      <>
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className="
            px-4 py-1.5 rounded-full text-sm font-semibold
            bg-linear-to-r from-emerald-500 to-teal-500 text-white
            shadow-md shadow-emerald-500/30
            transform transition-all duration-200 ease-in-out
            hover:shadow-lg hover:shadow-emerald-500/50 hover:-translate-y-1px
            active:scale-95
          "
        >
          Dashboard
        </Link>

        {/* Logout */}
        <button
          onClick={logout}
          className="
            px-4 py-1.5 rounded-full text-sm font-semibold
            bg-linear-to-r from-red-500 to-pink-500 text-white
            shadow-md shadow-red-500/30
            transform transition-all duration-200 ease-in-out
            hover:shadow-lg hover:shadow-red-500/50 hover:-translate-y-1px
            active:scale-95
          "
        >
          Logout
        </button>
      </>
    ) : (
      <Link
        to="/auth"
        className="
          px-4 py-1.5 rounded-full text-sm font-semibold
          bg-linear-to-r from-blue-500 to-cyan-500 text-white
          shadow-md shadow-blue-500/30
          transform transition-all duration-200 ease-in-out
          hover:shadow-lg hover:shadow-blue-500/50 hover:-translate-y-1px
          active:scale-95
        "
      >
        Login / Register
      </Link>
    )}
  </div>
</nav>

  );
};

export default Navbar;
