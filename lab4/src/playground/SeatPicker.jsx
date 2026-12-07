import { useState } from "react";

function SeatPicker() {
  const [course, setCourse] = useState({ code: "CS210", seats: 40, enrolled: 38 });

  function enrol() {
    setCourse((prev) => ({ ...prev, enrolled: prev.enrolled + 1 }));
  }

  function drop() {
    setCourse((prev) => ({ ...prev, enrolled: Math.max(0, prev.enrolled - 1) }));
  }

  return (
    <p>
      {course.code}: {course.enrolled} / {course.seats}{" "}
      <button onClick={enrol}>Enrol</button>
      <button onClick={drop}>Drop</button>
    </p>
  );
}

export default SeatPicker;
