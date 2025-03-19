import { Link } from "react-scroll";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeSwitcher from "./ThemeSwitcher";

const Header = ({ menuItems, logoDetails }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollThreshold = 50;

  useEffect(() => {
    let timeout;

    const handleScroll = () => {
      if (timeout) return;
      timeout = setTimeout(() => {
        if (window.scrollY > lastScrollY && window.scrollY > scrollThreshold) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
        timeout = null;
      }, 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
  className={`rounded-4xl  border-1 border-black 
  font-medium dark:border-gray-100/50 dark:text-white text-gray-900 fixed top-5 left-1/2 transform -translate-x-1/2 
  transition-opacity duration-300 w-[85%] flex justify-center items-center flex-col  overflow-hidden md:p-2 bg-white/10 dark:bg-black/50 backdrop-blur-lg  before:absolute before:inset-0 before:-z-10 before:blur-3xl before:bg-blue-500/20 shadow-2xl shadow-blue-500/50 z-80 
  ${isVisible ? "opacity-100" : "opacity-0"}`}
>

      <div className="md:px-6 px-3 py-3 flex items-center flex-row justify-between w-full backdrop-filter: none">
        <Link
          to={logoDetails.to}
          className="inline-flex items-center space-x-2 whitespace-nowrap backdrop-filter: none"
        >
          <img
            src={logoDetails.logoIcon}
            alt="Logo"
            className="h-8 w-8 rounded-full cursor-pointer"
          />

          <h1 className="text-1xl text-blue-400">{logoDetails.logoName}</h1>
        </Link>
        <nav className="hidden md:flex space-x-6">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              smooth={true}
              offset={-80}
              duration={500}
              className="hover:text-blue-400 transition duration-300 cursor-pointer"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end items-center w-full md:w-auto">
          <ThemeSwitcher />
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden ml-2 text-xl sm:text-lg"
        >
          {isOpen ? (
            <FaTimes className="sm:w-5 sm:h-5 w-5 h-5" />
          ) : (
            <FaBars className="sm:w-5 sm:h-5 w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`md:hidden text-center transition-all duration-500 z-80 ${
          isOpen
            ? "max-h-screen opacity-100 py-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            smooth={true}
            offset={-80}
            duration={500}
            onClick={() => setIsOpen(false)}
            className="block py-2 hover:text-blue-400 transition duration-300 cursor-pointer z-50"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
