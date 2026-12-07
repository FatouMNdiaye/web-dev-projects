import { useEffect, useState } from "react";
import CourseList from "./components/CourseList.jsx";
import AddCourseForm from "./components/AddCourseForm.jsx";
import Clock from "./playground/Clock.jsx";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [sortBy, setSortBy] = useState("code");
  const [semester, setSemester] = useState("fall");
  const [showClock, setShowClock] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        await wait(semester === "fall" ? 2000 : 300);
        const response = await fetch(semester === "fall" ? "/courses.json" : "/courses-spring.json");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!ignore) setCourses(data);
      } catch (err) {
        if (!ignore) setError(err.message || "Could not load courses.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [semester]);

  const fullCount = courses.filter((c) => c.enrolled >= c.seats).length;
  const seatsLeft = courses.reduce((sum, c) => sum + c.seats - c.enrolled, 0);
  const totalSeats = courses.reduce((sum, c) => sum + c.seats, 0);
  const matchingCourses = courses
    .filter((c) => `${c.code} ${c.title}`.toLowerCase().includes(query.toLowerCase()))
    .filter((c) => !onlyOpen || c.enrolled < c.seats);
  const visible = [...matchingCourses].sort((a, b) =>
    sortBy === "code" ? a.code.localeCompare(b.code) :
    (a.seats - a.enrolled) - (b.seats - b.enrolled)
  );
  const openCount = courses.filter((c) => c.enrolled < c.seats).length;

  useEffect(() => {
    document.title = `${openCount} open courses — DAUST`;
  }, [openCount]);

  function handleEnrol(id) {
    setCourses((prev) => prev.map((c) =>
      c.id === id && c.enrolled < c.seats ? { ...c, enrolled: c.enrolled + 1 } : c
    ));
  }
  function handleDrop(id) {
    setCourses((prev) => prev.map((c) =>
      c.id === id && c.enrolled > 0 ? { ...c, enrolled: c.enrolled - 1 } : c
    ));
  }
  function handleRemove(id) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }
  function handleAdd(course) {
    setCourses((prev) => [...prev, course]);
  }

  if (loading) return <p>Loading courses…</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <h1>DAUST Courses</h1>
      <p className="summary">
        {courses.length} courses · {fullCount} full · {seatsLeft} seats left · {totalSeats} seats in total
      </p>

      <label htmlFor="semester">Semester</label>
      <select id="semester" value={semester} onChange={(e) => setSemester(e.target.value)}>
        <option value="fall">Fall</option>
        <option value="spring">Spring</option>
      </select>

      <label htmlFor="search">Search</label>
      <input id="search" value={query} onChange={(e) => setQuery(e.target.value)} />

      <label>
        <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} />
        Show only open courses
      </label>

      <label>
        <input type="checkbox" checked={showClock} onChange={(e) => setShowClock(e.target.checked)} />
        Show clock
      </label>
      {showClock && <Clock />}

      <label htmlFor="sort">Sort by</label>
      <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="code">Code</option>
        <option value="left">Seats left</option>
      </select>

      <CourseList courses={visible} onEnrol={handleEnrol} onDrop={handleDrop} onRemove={handleRemove} />
      <AddCourseForm onAdd={handleAdd} existingCodes={courses.map((c) => c.code)} />
    </>
  );
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default App;
