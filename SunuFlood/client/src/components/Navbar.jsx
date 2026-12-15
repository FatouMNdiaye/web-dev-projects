import { Link, useNavigate, useLocation } from "react-router-dom";
import { clearAuth, getCurrentUser } from "../utils/api";

function Navbar() {
  const navigate = useNavigate();
  // useLocation makes the navbar update when the page changes (for example after login)
  useLocation();

  const currentUser = getCurrentUser();

  function handleLogout() {
    // Remove the saved token and user
    clearAuth();
    navigate("/");
  }

  return (
    <nav>
      <h2>SunuFlood</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/map">Flood Map</Link>

        {currentUser && currentUser.role === "User" && (
          <Link to="/report">Report</Link>
        )}

        {currentUser && currentUser.role === "Admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {currentUser ? (
          <>
            
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
