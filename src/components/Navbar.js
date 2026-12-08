import { NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    { to: "/", label: "Home" },
    { to: "/components", label: "Components" },
    { to: "/events", label: "Events" },
    { to: "/forms", label: "Forms" },
    { to: "/routing", label: "Routing" },
    { to: "/memo", label: "Memo" },
    { to: "/registration", label: "Registration" },
  ];

  return (
    <nav className="navbar">
      <span className="brand">React assignment</span>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navbar;