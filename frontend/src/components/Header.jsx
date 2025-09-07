import React from "react";
import { Link } from "react-router-dom";

const Header = () => (
  <header>
    <h1>Event Planner</h1>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/events">Events</Link>
      <Link to="/add-event">Add Event</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>

    </nav>
  </header>
);

export default Header;
    