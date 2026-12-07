export default function AssignmentList({ assignments, onToggle, onDelete }) {
  if (assignments.length === 0) return <p>No assignments found.</p>;
  return <ul>{assignments.map((a) => <li key={a.id} className={a.done ? "done" : ""}>
    <label><input type="checkbox" checked={a.done} onChange={() => onToggle(a.id)}/>{a.title}</label>
    <p>{a.course} · Due: {a.dueDate}</p>
    <button onClick={() => onDelete(a.id)}>Delete</button>
  </li>)}</ul>;
}
