function ExerciseCard({ number, title, description, children }) {
  return (
    <section className="card">
      <div className="card-header">
        <span className="badge">Q{number}</span>
        <span className="card-title">{title}</span>
      </div>
      <p className="card-desc">{description}</p>
      <div className="demo">{children}</div>
    </section>
  );
}

export default ExerciseCard;