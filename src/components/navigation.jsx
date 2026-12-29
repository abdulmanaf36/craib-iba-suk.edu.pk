import React, { useState } from "react";
import "./header.css";
import "./navigation.css";

export const Navigation = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="modern-navbar">
      <div className="modern-navbar-container">
        <div className="modern-navbar-logo">CRAIB</div>
        <button className="modern-navbar-toggle" onClick={() => setOpen(!open)}>
          <span className="modern-navbar-toggle-icon">&#9776;</span>
        </button>
        <ul className={`modern-navbar-links${open ? " open" : ""}`}>
          <li>
            <a href="/#features">Features</a>
          </li>
          <li>
            <a href="/#about">About</a>
          </li>
          <li>
            <a href="/#services">Services</a>
          </li>
          <li>
            <a href="/stem">STEM</a>
          </li>
          <li>
            <a href="/events">Events</a>
          </li>
          <li>
            <a href="/robots">Robots</a>
          </li>
          <li>
            <a href="/gallery">Gallery</a>
          </li>
          <li>
            <a href="/projects">Projects</a>
          </li>
          <li>
            <a href="/research">Research</a>
          </li>
          <li>
            <a href="/#team">Team</a>
          </li>
          <li>
            <a href="/gpu-setup">Setup GPU</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
