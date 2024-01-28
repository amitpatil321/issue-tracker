import Link from "next/link";
import React from "react";
import { FaBug } from "react-icons/fa";

const Header = () => {
  return (
    <nav className="flex space-x-4 h-16 border-b mb-5 px-5 items-center">
      <Link href="/">
        <FaBug size="24" />
      </Link>
      <ul className="flex space-x-4">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/issues">Issues</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
