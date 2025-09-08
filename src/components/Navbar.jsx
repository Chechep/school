import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex space-x-6 ">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/Academics">Academics</Link>
      <Link to="/Gallery">Gallery</Link>
      <Link to="/Updates">Updates</Link>
      <Link to="/contact">Contact Us</Link>
    </nav>
  );
}

export default Navbar;
