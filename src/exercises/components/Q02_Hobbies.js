function Hobby({ name }) {
  return <li>{name}</li>;
}

function Q02_Hobbies() {
  const hobbies = ["Reading", "Football", "Coding", "Music"];
  return (
    <div>
      <h4>My hobbies</h4>
      <ul className="plain-list">
        {hobbies.map((h) => (
          <Hobby key={h} name={h} />
        ))}
      </ul>
    </div>
  );
}

export default Q02_Hobbies;