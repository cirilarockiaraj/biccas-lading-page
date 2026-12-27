import React, { useState, useEffect, useRef } from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [isEnabled, setEnable] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const links = [
    {
      name: "Home",
      path: "",
    },
    {
      name: "Product",
      path: "/product",
    },
    {
      name: "FAQ",
      path: "/faq",
    },
    {
      name: "Blog",
      path: "/blog",
    },
    {
      name: "About Us",
      path: "/about",
    },
  ];

  useEffect(() => {
    if (!isEnabled) return;

    const handleClickOutside = (e) => {
      const insideMenu = menuRef.current?.contains(e.target);
      const onButton = buttonRef.current?.contains(e.target);

      if (!insideMenu && !onButton) {
        setEnable(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () =>
      document.removeEventListener("pointerdown", handleClickOutside);
  }, [isEnabled]);

  return (
    <nav className="header">
      <h1>Biccas</h1>
      <ul
        ref={menuRef}
        className={isEnabled ? "show" : ""}
        onClick={() => setEnable(false)}
      >
        {links.map((link) => (
          <li key={link.path}>
            <NavLink to={link.path} end={link.path === "/"}>
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="buttons">
        <Link className="login" to="/login">
          Login
        </Link>
        <Link className="signup" to="/signup">
          Sign Up
        </Link>
        <button
          ref={buttonRef}
          onClick={() => setEnable((prev) => !prev)}
          className="menu-bar"
        >
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </nav>
  );
};

export default Header;
