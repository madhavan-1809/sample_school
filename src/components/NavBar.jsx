import { useState } from "react";
import menuIcon from "../assets/icon_menu.png";
import closeIcon from "../assets/icon_close_white.png";

export function NavBar() {
  const [isOpen, setOpen] = useState(false);
  return (
    <nav className="nav-bar">
      <h1 className="logo">
        Bright Future
        <span className="logo-style"></span>
      </h1>
      <img src={menuIcon} onClick={() => setOpen(true)} />
      {isOpen && (
        <ul className="mobile-menu">
          <img src={closeIcon} onClick={() => setOpen(false)} />
          <li>Home</li>
          <li>About</li>
          <li>Our Students</li>
          <li>News & Events</li>
          <li>Contact</li>
          <button>Admissions</button>
        </ul>
      )}
    </nav>
  );
}
