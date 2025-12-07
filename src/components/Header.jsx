import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-container">
        <div className="logo">
          <span className="logo-main">Mohsiu Hossain</span>
          <span className="logo-sub">Manager, BEETLSL</span>
        </div>
        <nav>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#expertise">Expertise</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
