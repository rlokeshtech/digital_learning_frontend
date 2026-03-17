import { useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-xl font-bold">MyProject</div>

        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-blue-400 transition">Home</Link>
          <Link to="/courses" className="hover:text-blue-400 transition">Courses</Link>
        </div>

        <Link to="/auth">
          <button className="border-2 border-sky-500 px-4 py-1 rounded-xl hover:bg-indigo-500 transition">
            Login
          </button>
        </Link>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-3">
          <Link to="/" className="block hover:text-blue-400">Home</Link>
          <Link to="/courses" className="block hover:text-blue-400">Courses</Link>
        </div>
      )}
    </nav>
  );
}