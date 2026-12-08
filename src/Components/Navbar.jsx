import {Link, NavLink } from "react-router-dom";
import { Navlinks } from "../Constants/Navlinks.js";
import{useState} from 'react';
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {
    const [open, setOpen] = useState(false);
  return (
    <header className="flex justify-between items-center border-b border-b-gray-300 p-3">
      <NavLink to="/" className="flex sm:flex-row items-center gap-2">
        <img src="image.png" alt="Logo" className="h-12 w-12 rounded-xl " />
        <h1 className="font-bold text-slate-800 text-2xl">Bunny's <span className="text-green-600">Electrical Services</span> </h1>
      </NavLink>

      <button onClick={() => setOpen(!open)} className="sm:hidden relative left-25 font-bold text-xl text-gray-600 p-2">
        {open ? <HiOutlineX /> : <HiOutlineMenu />}
      </button>

      <nav>
        <ul className="gap-6 relative right-20 hidden sm:flex  font-semibold text-slate-700 text-lg ">
          {Navlinks.map((link, index) => (
            <li key={index}>
              <Link className="hover:text-green-500" to={link.path}>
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