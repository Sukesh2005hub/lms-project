import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  logoutUser,
} from "../services/authService";

function PortalLayout({
  title,
  subtitle,
  navItems,
  basePath,
  children,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = getCurrentUser() || {};

  const logout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <nav>
          {navItems.map((item) => {
            const path = `${basePath}/${item.key}`;
            const isActive =
              location.pathname === path ||
              location.pathname.startsWith(path + "/");

            return (
              <Link
                key={item.key}
                to={path}
                className={isActive ? "active" : ""}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="danger-btn"
          type="button"
          onClick={logout}
        >
          Logout
        </button>
      </aside>

      <main className="portal-main">
        <header className="portal-header">
          <div className="portal-header-row">
            <div className="header-left">
              <button
                type="button"
                className="header-back-btn"
                onClick={() => navigate(-1)}
              >
                Back
              </button>

              <div>
                <h1>{title}</h1>
                <span>{subtitle}</span>
              </div>
            </div>

            <div className="header-right">
              <div className="icon-btn">
                Alerts
                <span className="badge">3</span>
              </div>

              <div className="user-badge">
                {currentUser.name || "Guest User"}
              </div>
            </div>
          </div>
        </header>

        <section className="portal-content">
          {children}
        </section>
      </main>
    </div>
  );
}

export default PortalLayout;
