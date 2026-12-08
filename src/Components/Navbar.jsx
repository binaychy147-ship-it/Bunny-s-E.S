import {Link, NavLink } from "react-router-dom";
import { Navlinks } from "../Constants/Navlinks.js";
import{useState} from 'react';
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {
    const [open, setOpen] = useState(false);
  return (
    <header className="flex justify-between items-center border-b border-b-gray-300 p-1">
      <NavLink to="/" className="flex sm:flex-row items-center gap-2">
        <img src="image.png" alt="Logo" className="h-12 w-12 rounded-xl " />
        <h1 className="font-bold text-gray-600 text-xl">Bunny's Electrical Services</h1>
      </NavLink>

      <button onClick={() => setOpen(!open)} className="sm:hidden relative left-25 font-bold text-xl text-gray-600 p-2">
        {open ? <HiOutlineX /> : <HiOutlineMenu />}
      </button>

      <nav>
        <ul className="gap-6 relative right-20 hidden sm:flex  font-semibold text-blue-600">
          {Navlinks.map((link, index) => (
            <li key={index}>
              <Link to={link.path}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;