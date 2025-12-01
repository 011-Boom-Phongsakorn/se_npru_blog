import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white">
      <div className="text-xl font-bold">
        <a href="/">SE NPRU BLOG</a>
      </div>

      <ul className="flex space-x-6">
        <li className="cursor-pointer hover:text-gray-300">
          <a href="/create-post">Create Post</a>
        </li>
        <li className="cursor-pointer hover:text-gray-300">
          <a href="/login">Login</a>
        </li>
        <li className="cursor-pointer hover:text-gray-300">
          <a href="/register">Register</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
