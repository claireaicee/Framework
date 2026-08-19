import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/profile", label: "Profile" },
    { to: "/state", label: "State" },
    { to: "/settings", label: "Settings" },
  ];

  return (
    <div className="sidebar">
      <h2 className="brand">My React System</h2>
      <h4 className="menu-title">Menu</h4>
      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " active" : "")
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}