
import { Link, NavLink } from "react-router-dom";
import { Navlinks } from "../Constants/Navlinks.js";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative flex justify-between items-center border-b border-gray-300 p-3 bg-white">

      {/* Logo and Name */}
      <NavLink
        to="/"
        onClick={() => setOpen(false)}
        className="flex items-center gap-2"
      >
        <img
          src="/image.png"
          alt="Bunny's Electrical Services Logo"
          className="h-12 w-12 rounded-xl object-cover"
        />

        <h1 className="font-bold text-slate-800 text-xl sm:text-2xl">
          Bunny's{" "}
          <span className="text-green-600">
            Electrical Services
          </span>
        </h1>
      </NavLink>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(!open)}
        className="sm:hidden text-2xl text-gray-600 p-2"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? <HiOutlineX /> : <HiOutlineMenu />}
      </button>

      {/* Desktop Navigation */}
      <nav>
        <ul className="hidden sm:flex items-center gap-6 font-semibold text-slate-700 text-lg">
          {Navlinks.map((link, index) => (
            <li key={index}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors duration-200 ${
                    isActive
                      ? "text-green-600"
                      : "hover:text-green-500"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <nav className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 sm:hidden z-50">
          <ul className="flex flex-col gap-1 p-4 font-semibold text-slate-700">
            {Navlinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 transition-colors ${
                      isActive
                        ? "bg-green-50 text-green-600"
                        : "hover:bg-green-50 hover:text-green-600"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}

    </header>
  );
}

export default Navbar;
