import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", date: "", location: "", description: "" });

  useEffect(() => {
    api.get(`/api/events`)
      .then(res => {
        const event = res.data.find(e => e._id === id);
        if (event) setForm(event);
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    api.put(`/api/events/${id}`, form)
      .then(() => {
        alert("Event updated!");
        navigate("/events");
      })
      .catch(() => alert("Error updating event"));
  };

  return (
    <div className="container">
      <h2>Edit Event</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} placeholder="Title" onChange={handleChange} required />
        <input name="date" value={form.date} placeholder="Date" onChange={handleChange} required />
        <input name="location" value={form.location} placeholder="Location" onChange={handleChange} required />
        <textarea name="description" value={form.description} placeholder="Description" onChange={handleChange} required />
        <button type="submit">Update Event</button>
      </form>
    </div>
  );
};

export default EditEvent;
    