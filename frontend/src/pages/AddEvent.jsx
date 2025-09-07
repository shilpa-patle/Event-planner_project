  import React, { useState } from "react";
  import { api } from "../api";

  const AddEvent = () => {
    const [form, setForm] = useState({ title: "", date: "", location: "", description: "" });

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = e => {
      e.preventDefault();
      api.post("/api/events", form)   // ✅ /api added
        .then(() => alert("Event Added!"))
        .catch(err => alert(err.response?.data?.message || "Error adding event"));
    };

    return (
      <div className="container">
        <h2>Add New Event</h2>
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" onChange={handleChange} required />
          <input name="date" placeholder="Date" onChange={handleChange} required />
          <input name="location" placeholder="Location" onChange={handleChange} required />
          <textarea name="description" placeholder="Description" onChange={handleChange} required />
          <button type="submit">Add Event</button>
        </form>
      </div>
    );
  };

  export default AddEvent;
    