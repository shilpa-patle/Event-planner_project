import React, { useEffect, useState } from "react";
import { api } from "../api";
import EventCard from "../components/EventCard";
import { Link } from "react-router-dom";

const Events = () => {
  const [events, setEvents] = useState([]);

  const fetchEvents = () => {
    api.get("/api/events")
      .then(res => setEvents(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      api.delete(`/api/events/${id}`)
        .then(() => {
          alert("Event deleted!");
          fetchEvents();
        })
        .catch(err => alert("Error deleting event"));
    }
  };

  return (
    <div className="container">
      <h2>All Events</h2>
      {events.map(event => (
        <div key={event._id} className="card">
          <EventCard event={event} />
          <Link to={`/edit-event/${event._id}`}>
            <button>Edit</button>
          </Link>
          <button onClick={() => handleDelete(event._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Events;
