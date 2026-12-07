import { useEffect, useState } from "react";
import AssignmentForm from "./components/AssignmentForm.jsx";
import AssignmentList from "./components/AssignmentList.jsx";
export default function App() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [pendingOnly, setPendingOnly] = useState(false);
  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const response = await fetch("/assignments.json");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!ignore) setAssignments(data);
      } catch (e) {
        if (!ignore) setError(e.message || "Could not load assignments.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const overdue = assignments.filter((a) => !a.done && a.dueDate < today).length;
  const visible = assignments.filter((a) =>
    `${a.title} ${a.course}`.toLowerCase().includes(query.toLowerCase())
  ).filter((a) => !pendingOnly || !a.done);
  function add(a) { setAssignments((p) => [...p, a]); }
  function toggle(id) { setAssignments((p) => p.map((a) => a.id === id ? { ...a, done: !a.done } : a)); }
  function remove(id) { setAssignments((p) => p.filter((a) => a.id !== id)); }
  if (loading) return <p>Loading assignments…</p>;
  if (error) return <p className="error">{error}</p>;
  return <>
    <h1>Assignment Tracker</h1>
    <p>{assignments.length} assignments · {overdue} overdue</p>
    <label htmlFor="search">Search</label><input id="search" value={query} onChange={(e) => setQuery(e.target.value)}/>
    <label><input type="checkbox" checked={pendingOnly} onChange={(e) => setPendingOnly(e.target.checked)}/>Only pending</label>
    <AssignmentList assignments={visible} onToggle={toggle} onDelete={remove}/>
    <AssignmentForm onAdd={add}/>
  </>;
}
