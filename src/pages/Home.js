import { Link } from "react-router-dom";

function Home() {
  const sections = [
    { to: "/components", name: "Components", q: "Questions 1 to 5" },
    { to: "/events", name: "Events", q: "Questions 6 to 10" },
    { to: "/forms", name: "Forms", q: "Questions 11 to 15" },
    { to: "/routing", name: "Routing", q: "Questions 16 to 20" },
    { to: "/memo", name: "Memo", q: "Questions 21 to 25" },
    { to: "/registration", name: "Registration", q: "Questions 26 to 30" },
  ];

  return (
    <>
      <h2>Interactive Web Development</h2>
      <p className="subtitle">React JS practical assignment. Open a section below.</p>
      <div className="grid">
        {sections.map((s) => (
          <Link key={s.to} to={s.to} className="card home-card">
            <span className="card-title">{s.name}</span>
            <p className="card-desc">{s.q}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Home;