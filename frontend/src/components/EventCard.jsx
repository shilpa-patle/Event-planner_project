import React from "react";

const EventCard = ({ event }) => (
  <div className="card">
    <h3>{event.title}</h3>
    <p><b>Date:</b> {event.date}</p>
    <p><b>Location:</b> {event.location}</p>
    <p>{event.description}</p>
  </div>
);

export default EventCard;
