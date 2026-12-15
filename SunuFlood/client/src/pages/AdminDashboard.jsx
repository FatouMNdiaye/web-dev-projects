import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import "../styles/admin.css";

function AdminDashboard() {
  const [section, setSection] = useState("Dashboard");

  // REPORTS
  const [reports, setReports] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // USERS
  const [users, setUsers] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userRole, setUserRole] = useState("User");

  // MESSAGES
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Load reports and users from the backend when the page opens
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      // Load reports and users at the same time
      const [reportsData, usersData] = await Promise.all([
        apiRequest("/api/reports"),
        apiRequest("/api/users"),
      ]);

      setReports(reportsData);
      setUsers(usersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // REPORT STATISTICS
  const selectedReport = reports.find((report) => report.id === selectedId);
  const pending = reports.filter((report) => report.status === "Pending").length;
  const validated = reports.filter((report) => report.status === "Validated").length;
  const rejected = reports.filter((report) => report.status === "Rejected").length;

  // FILTER REPORTS
  const filteredReports = reports.filter((report) => {
    const placeText = (report.place || "").toLowerCase();
    const matchesSearch = placeText.includes(search.toLowerCase());
    const matchesStatus = filter === "All" || report.status === filter;
    return matchesSearch && matchesStatus;
  });

  // REPORT ACTIONS
  async function updateStatus(id, status) {
    setError("");
    setMessage("");

    try {
      await apiRequest("/api/reports/" + id + "/status", "PATCH", { status: status });

      // Update the report in the page state
      const updatedReports = reports.map((report) =>
        report.id === id ? { ...report, status: status } : report
      );
      setReports(updatedReports);
      setMessage("Report status updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteReport(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this report?"
    );

    if (!confirmDelete) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await apiRequest("/api/reports/" + id, "DELETE");
      setReports(reports.filter((report) => report.id !== id));
      setSelectedId(null);
      setMessage("Report deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  function openReport(id) {
    setSelectedId(id);
    setSection("Reports Management");
  }

  // ADD USER
  async function addUser(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const data = await apiRequest("/api/users", "POST", {
        name: userName,
        email: userEmail,
        password: userPassword,
        role: userRole,
      });

      setUsers([data.user, ...users]);
      setUserName("");
      setUserEmail("");
      setUserPassword("");
      setUserRole("User");
      setMessage("User created successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  // CHANGE USER ROLE
  async function changeUserRole(id, newRole) {
    setError("");
    setMessage("");

    try {
      await apiRequest("/api/users/" + id + "/role", "PATCH", { role: newRole });

      const updatedUsers = users.map((user) =>
        user.id === id ? { ...user, role: newRole } : user
      );
      setUsers(updatedUsers);
      setMessage("User role updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  // DELETE USER
  async function deleteUser(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await apiRequest("/api/users/" + id, "DELETE");
      setUsers(users.filter((user) => user.id !== id));
      setMessage("User deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  // SEARCH USERS
  const filteredUsers = users.filter((user) => {
    const name = (user.name || "").toLowerCase();
    const email = (user.email || "").toLowerCase();
    const searchText = userSearch.toLowerCase();
    return name.includes(searchText) || email.includes(searchText);
  });

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>SunuFlood</h2>
        <p>ADMIN PANEL</p>

        <button
          className={section === "Dashboard" ? "active" : ""}
          onClick={() => {
            setSection("Dashboard");
            setSelectedId(null);
          }}
        >
          Dashboard
        </button>

        <button
          className={section === "Reports Management" ? "active" : ""}
          onClick={() => {
            setSection("Reports Management");
            setSelectedId(null);
          }}
        >
          Reports Management
        </button>

        <button
          className={section === "Manage Users" ? "active" : ""}
          onClick={() => {
            setSection("Manage Users");
            setSelectedId(null);
          }}
        >
          Manage Users
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-content">
        {loading && <p>Loading data...</p>}
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        {/* DASHBOARD */}
        {section === "Dashboard" && (
          <>
            <div className="welcome-box">
              <p>ADMINISTRATION</p>
              <h1>Welcome, Admin!</h1>
              <span>Monitor community reports and manage flood observations.</span>
            </div>

            <section className="admin-stats">
              <div className="stat-card">
                <h2>{reports.length}</h2>
                <p>Total Reports</p>
              </div>

              <div className="stat-card">
                <h2>{pending}</h2>
                <p>Pending Reports</p>
              </div>

              <div className="stat-card">
                <h2>{validated}</h2>
                <p>Validated Reports</p>
              </div>

              <div className="stat-card">
                <h2>{rejected}</h2>
                <p>Rejected Reports</p>
              </div>
            </section>

            <section className="reports-card">
              <div className="panel-header">
                <h2>Recent Reports</h2>

                <button
                  className="link-action"
                  onClick={() => {
                    setSection("Reports Management");
                    setSelectedId(null);
                  }}
                >
                  View all reports
                </button>
              </div>

              <ReportTable reports={reports.slice(0, 5)} onSelect={openReport} />
            </section>
          </>
        )}

        {/* REPORTS MANAGEMENT */}
        {section === "Reports Management" && (
          <section className="reports-card">
            <h1>Reports Management</h1>
            <p>Review, search and manage all community flood reports.</p>

            <div className="report-filters">
              <input
                type="text"
                placeholder="Search by location..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Validated">Validated</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <ReportTable reports={filteredReports} onSelect={openReport} />

            {selectedReport && (
              <div className="report-details">
                <div className="panel-header">
                  <h2>Report Details</h2>

                  <button className="link-action" onClick={() => setSelectedId(null)}>
                    Close
                  </button>
                </div>

                <p><strong>Location:</strong> {selectedReport.place}</p>
                <p><strong>Nearby landmark:</strong> {selectedReport.landmark || "Not provided"}</p>
                <p><strong>Severity:</strong> {selectedReport.severity}</p>
                <p><strong>Date:</strong> {selectedReport.date}</p>
                <p><strong>Time:</strong> {selectedReport.time}</p>
                <p><strong>Description:</strong> {selectedReport.description}</p>
                <p><strong>Name:</strong> {selectedReport.name || "Not provided"}</p>
                <p><strong>Contact:</strong> {selectedReport.contact || "Not provided"}</p>
                <p><strong>Status:</strong> {selectedReport.status}</p>

                {selectedReport.photo ? (
                  <div className="report-photo">
                    <h3>Submitted Photo</h3>
                    <img src={selectedReport.photo} alt="Submitted flood report" />
                  </div>
                ) : (
                  <p>No photo was submitted.</p>
                )}

                <div className="report-actions">
                  <button
                    className="validate-btn"
                    onClick={() => updateStatus(selectedReport.id, "Validated")}
                  >
                    Validate
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(selectedReport.id, "Rejected")}
                  >
                    Reject
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteReport(selectedReport.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* MANAGE USERS */}
        {section === "Manage Users" && (
          <section className="reports-card">
            <h1>Manage Users</h1>
            <p>Add, search and manage user accounts.</p>

            <div className="user-summary">
              <h2>{users.length}</h2>
              <p>Total Users</p>
            </div>

            {/* ADD USER FORM */}
            <div className="user-form">
              <h2>Add New User</h2>

              <form onSubmit={addUser}>
                <input
                  type="text"
                  placeholder="Full name"
                  value={userName}
                  onChange={(event) => setUserName(event.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="Email address"
                  value={userEmail}
                  onChange={(event) => setUserEmail(event.target.value)}
                  required
                />

                <input
                  type="password"
                  placeholder="Password (min 6 characters)"
                  value={userPassword}
                  onChange={(event) => setUserPassword(event.target.value)}
                  minLength={6}
                  required
                />

                <select
                  value={userRole}
                  onChange={(event) => setUserRole(event.target.value)}
                >
                  <option value="User">User</option>
                  <option value="Admin">Admin</option>
                </select>

                <button type="submit" className="add-user-btn">
                  Add User
                </button>
              </form>
            </div>

            {/* SEARCH USERS */}
            <div className="user-search">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={userSearch}
                onChange={(event) => setUserSearch(event.target.value)}
              />
            </div>

            {/* USERS TABLE */}
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>

                      <td>
                        <span className={`user-role ${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>

                      <td>
                        <div className="user-actions">
                          <select
                            value={user.role}
                            onChange={(event) =>
                              changeUserRole(user.id, event.target.value)
                            }
                          >
                            <option value="User">User</option>
                            <option value="Admin">Admin</option>
                          </select>

                          <button
                            className="delete-btn"
                            onClick={() => deleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <p className="empty-message">No users found.</p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// REPORT TABLE
function ReportTable({ reports, onSelect }) {
  if (reports.length === 0) {
    return <p className="empty-message">No reports found.</p>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Photo</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Date</th>
            <th>Status</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>
                {report.photo ? (
                  <img
                    className="report-thumbnail"
                    src={report.photo}
                    alt="Flood report"
                  />
                ) : (
                  <span className="no-photo">No photo</span>
                )}
              </td>

              <td>{report.place}</td>
              <td>{report.severity}</td>
              <td>{report.date}</td>

              <td>
                <span className={`status ${(report.status || "Pending").toLowerCase()}`}>
                  {report.status || "Pending"}
                </span>
              </td>

              <td>
                <button className="link-action" onClick={() => onSelect(report.id)}>
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
