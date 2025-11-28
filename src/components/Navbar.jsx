// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { ref, get, set } from "firebase/database";
import { auth, db } from "../firebase/config.js";
import {
  Sun,
  Moon,
  LogOut,
  Bell,
  Menu,
  X,
  Home,
  BookOpen,
  Star,
  Book
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { NavLink } from "react-router-dom";

export default function Navbar({ user }) {
  const { darkMode, toggleTheme } = useTheme();
  const [dailyMagic, setDailyMagic] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const links = [
    { name: "Dashboard", path: "/", icon: <Home size={18} /> },
    { name: "Objects", path: "/objects", icon: <BookOpen size={18} /> },
    { name: "Stories", path: "/stories", icon: <Book size={18} /> },
    { name: "Favourites", path: "/favourites", icon: <Star size={18} /> },
  ];

  // Fetch random daily MagicCard every hour
  useEffect(() => {
    if (!user) return;
    const fetchDailyMagic = async () => {
      const snapshot = await get(ref(db, "objects"));
      if (snapshot.exists()) {
        const objects = Object.values(snapshot.val());
        const randomObj = objects[Math.floor(Math.random() * objects.length)];
        setDailyMagic(randomObj);
      }
    };
    fetchDailyMagic();
    const interval = setInterval(fetchDailyMagic, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [user]);

  const addMagicToFavourites = async () => {
    if (!dailyMagic || !user) return;
    await set(
      ref(db, `users/${user.uid}/favourites/objects/${dailyMagic.name}`),
      dailyMagic
    );
    alert(`${dailyMagic.name} added to your Magic Cards!`);
    setDailyMagic(null);
  };

  return (
    <nav className="w-full flex justify-between items-center px-4 md:px-6 py-3 bg-gradient-to-r from-cyan-400 via-pink-400 to-gray-400 dark:from-gray-900 dark:to-gray-700 shadow-lg relative">

      {/* Left: Logo + Description */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 flex items-center justify-center">
          <img src="/img/logo.png" alt="Logo" className="w-16 h-15" />
        </div>
        <span className="text-sm md:text-base text-gray-900 dark:text-gray-300">
          Explore magical learning adventures!
        </span>
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/20">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Bell Icon Desktop */}
        <div className="relative">
          <button
            className="p-2 rounded-full hover:bg-white/20"
            onClick={() => setNotifOpen(!notifOpen)}
          >
            <Bell size={22} className="text-gray-800 dark:text-gray-300" />
          </button>
          {dailyMagic && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center animate-pulse">
              !
            </span>
          )}
        </div>

        <button
          onClick={() => signOut(auth)}
          className="px-3 py-2 rounded-lg flex items-center gap-2 text-blue-950 dark:text-white hover:brightness-110"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Mobile Right (Theme + Bell + Menu) */}
      <div className="flex md:hidden items-center gap-2">
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/20">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Mobile Bell Icon */}
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="p-2 rounded-full hover:bg-white/20"
        >
          <Bell size={22} className="text-gray-900 dark:text-gray-300" />
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md hover:bg-white/20"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full right-4 w-56 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 flex flex-col gap-3 md:hidden z-50">

          {/* Sidebar Navlinks */}
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <NavLink
                key={l.name}
                to={l.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                {l.icon} {l.name}
              </NavLink>
            ))}
          </div>

          {/* Daily Magic */}
          {dailyMagic && (
            <button
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
              onClick={addMagicToFavourites}
            >
              <Bell size={20} className="text-yellow-400" /> Daily Magic
            </button>
          )}

          {/* Logout */}
          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-2 p-2 rounded hover:bg-red-500 hover:text-white"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      )}

      {/* Notification Panel */}
      {notifOpen && (
        <div className="absolute top-full right-4 w-80 bg-white dark:bg-gray-700 shadow-lg rounded-lg p-4 flex flex-col gap-3 z-50">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100">Notifications</h3>
          <div className="text-gray-600 dark:text-gray-300">No new notifications yet!</div>
        </div>
      )}
    </nav>
  );
}
