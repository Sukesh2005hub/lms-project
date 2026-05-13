import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  getCurrentUser,
  logoutUser,
} from "../services/authService";

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const user = getCurrentUser();

  const logout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div className={`container ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar">
        <h2>{collapsed ? "CL" : "CloudLearn"}</h2>

        <nav>
          <ul>
            <li>
              <Link
                to="/student/dashboard"
                className={location.pathname.includes("dashboard") ? "active" : ""}
              >
                {!collapsed && "Dashboard"}
              </Link>
            </li>

            <li>
              <Link
                to="/student/courses"
                className={location.pathname.includes("courses") ? "active" : ""}
              >
                {!collapsed && "Courses"}
              </Link>
            </li>

            <li>
              <Link
                to="/student/attendance"
                className={location.pathname.includes("attendance") ? "active" : ""}
              >
                {!collapsed && "Attendance"}
              </Link>
            </li>

            <li>
              <Link
                to="/student/profile"
                className={location.pathname.includes("profile") ? "active" : ""}
              >
                {!collapsed && "Profile"}
              </Link>
            </li>
          </ul>
        </nav>

        <button className="logout-btn" onClick={logout}>
          {!collapsed && "Logout"}
        </button>
      </aside>

      <div className="main">
        <header className="header">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate(-1)}>
              Back
            </button>

            <button
              className="toggle-btn"
              onClick={() => setCollapsed(!collapsed)}
            >
              Menu
            </button>

            <h2>CloudLearn</h2>
          </div>

          <div className="header-right">
            <div className="icon-btn">
              Alerts
              <span className="badge">3</span>
            </div>

            <div className="profile-menu">
              <button
                type="button"
                className="user-badge"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user?.name || "User"}
              </button>

              {dropdownOpen && (
                <div className="dropdown">
                  <p onClick={() => navigate("/student/profile")}>Profile</p>
                  <p onClick={logout}>Logout</p>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="portal-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
