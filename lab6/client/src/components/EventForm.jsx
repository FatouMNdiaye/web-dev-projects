
import { useState } from "react";
import { api } from "../api.js";

function EventForm({ onCreated, onUnauthorized }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const newEvent = await api("/api/events", {
        method: "POST",
        body: { title, date, place }
      });

      onCreated(newEvent);
      setTitle("");
      setDate("");
      setPlace("");
    } catch (err) {
      if (err.status === 401) {
        onUnauthorized();
      }
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add an event</h2>

      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>
        Date
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <label>
        Place
        <input
          value={place}
          onChange={(e) => setPlace(e.target.value)}
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit">Add event</button>
    </form>
  );
}

export default EventForm;
