import { useState, useEffect } from "react";
import { FaDesktop, FaSun, FaMoon } from "react-icons/fa";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "system");

  useEffect(() => {
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else if (theme === "light") {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      localStorage.removeItem("theme");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }
    }
  }, [theme]);

  return (
    <div className="flex dark:bg-gray-800  p-1 transition-all duration-500 rounded-full text-gray-950 bg-gray-300 dark:text-white border dark:border-gray-500">
      <button
        onClick={() => setTheme("system")}
        className={`cursor-pointer p-2 rounded-full md:text-sm text-xs ${theme === "system" ? "bg-white dark:bg-gray-700" : ""}`}
      >
        <FaDesktop className="dark:text-white md:text-sm text-xs" />
      </button>
      <button
        onClick={() => setTheme("light")}
        className={`cursor-pointer p-2 rounded-full ${theme === "light" ? "bg-gray-50" : " "}`}
      >
        <FaSun className="dark:text-white md:text-sm text-xs" />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`cursor-pointer p-2 rounded-full ${theme === "dark" ? "bg-gray-700" : ""}`}
      >
        <FaMoon className="dark:text-white text-sm" />
      </button>
    </div>
  );
};

export default ThemeSwitcher;
