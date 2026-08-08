import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="brand-icon">&lt;/&gt;</div>
        <span>
          AB<span>Talks</span>
        </span>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Overview
        </NavLink>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/day/12"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Today
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
