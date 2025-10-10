import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icon library (install: npm i lucide-react)

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / School Name */}
        <Link to="/" className="text-2xl font-bold">
          Greenfield Academy
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="hover:text-gray-200 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-gray-200 transition">
            About
          </Link>
          <Link to="/academics" className="hover:text-gray-200 transition">
            Academics
          </Link>
          <Link to="/news" className="hover:text-gray-200 transition">
            News
          </Link>
          <Link to="/contact" className="hover:text-gray-200 transition">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-green-700 px-6 py-4 space-y-4 text-center">
          <Link
            to="/"
            className="block hover:text-gray-200 transition"
            onClick={toggleMenu}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block hover:text-gray-200 transition"
            onClick={toggleMenu}
          >
            About
          </Link>
          <Link
            to="/academics"
            className="block hover:text-gray-200 transition"
            onClick={toggleMenu}
          >
            Academics
          </Link>
          <Link
            to="/news"
            className="block hover:text-gray-200 transition"
            onClick={toggleMenu}
          >
            News
          </Link>
          <Link
            to="/contact"
            className="block hover:text-gray-200 transition"
            onClick={toggleMenu}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
