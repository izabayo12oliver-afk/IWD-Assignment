function ProfileCard({ name, age, email }) {
  return (
    <div className="profile">
      <div className="avatar">{name.charAt(0)}</div>
      <div>
        <strong>{name}</strong>
        <p>Age: {age}</p>
        <p>{email}</p>
      </div>
    </div>
  );
}

function Q04_ProfileCard() {
  return <ProfileCard name="Jean Claude" age={21} email="jean@example.com" />;
}

export default Q04_ProfileCard;