import { useState } from "react";
const EMPTY = { title: "", course: "", dueDate: "" };
export default function AssignmentForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  function change(e) { setForm((p) => ({ ...p, [e.target.name]: e.target.value })); }
  function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.course.trim() || !form.dueDate) {
      setError("Title, course, and due date are required.");
      return;
    }
    onAdd({ id: crypto.randomUUID(), title: form.title.trim(), course: form.course.trim(), dueDate: form.dueDate, done: false });
    setForm(EMPTY); setError("");
  }
  return <form onSubmit={submit}>
    <h2>Add assignment</h2>
    <label htmlFor="title">Title</label><input id="title" name="title" value={form.title} onChange={change}/>
    <label htmlFor="course">Course</label><input id="course" name="course" value={form.course} onChange={change}/>
    <label htmlFor="dueDate">Due date</label><input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={change}/>
    {error && <p className="error" role="alert">{error}</p>}
    <button type="submit">Add assignment</button>
  </form>;
}
