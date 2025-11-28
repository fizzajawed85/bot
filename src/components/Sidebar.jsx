// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, BookOpen, Star, Book } from "lucide-react";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/", icon: <Home size={20} /> },
    { name: "Objects", path: "/objects", icon: <BookOpen size={20} /> },
    { name: "Stories", path: "/stories", icon: <Book size={20} /> },
    { name: "Favourites", path: "/favourites", icon: <Star size={20} /> },
  ];

  return (
    <aside
      className="
        hidden md:flex flex-col gap-6 w-64 p-4 
        bg-white dark:bg-gray-900 shadow-lg
        min-h-screen
      "
    >
      {/* Heading */}
      <h2 className="text-3xl pt-4 font-extrabold text-blue-900 dark:text-gray-100">
       MagicSprout
      </h2>
      <hr/>

      {/* Links */}
      <ul className="flex flex-col gap-3 pt-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-lg transition ${
                isActive
                  ? "bg-yellow-400 font-bold text-gray-900"
                  : "text-blue-900 dark:text-gray-300 hover:bg-gray-200/30 dark:hover:bg-gray-700/40"
              }`
            }
          >
            {link.icon} {link.name}
          </NavLink>
        ))}
      </ul>
    </aside>
  );
}
