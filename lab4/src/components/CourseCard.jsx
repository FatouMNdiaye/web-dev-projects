import { useState } from "react";

function CourseCard({ course, onEnrol, onDrop, onRemove }) {
  const [showDetails, setShowDetails] = useState(false);
  const isFull = course.enrolled >= course.seats;

  return (
    <li className={isFull ? "card full" : "card"}>
      <h2>{course.code} — {course.title}</h2>
      <p>{course.enrolled} / {course.seats} enrolled</p>
      <button onClick={() => onEnrol(course.id)} disabled={isFull}>Enrol</button>
      <button onClick={() => onDrop(course.id)} disabled={course.enrolled === 0}>Drop</button>
      <button onClick={() => onRemove(course.id)}>Remove</button>
      <button onClick={() => setShowDetails((show) => !show)}>Details</button>
      {showDetails && <p>Seats left: {course.seats - course.enrolled}</p>}
      {isFull && <strong>Full</strong>}
    </li>
  );
}

export default CourseCard;
