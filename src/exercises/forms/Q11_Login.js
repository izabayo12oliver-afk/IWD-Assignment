import { useState } from "react";

function Q11_Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Welcome, ${username}!`);
    setPassword("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn" type="submit">Login</button>
      {message && <p className="success">{message}</p>}
    </form>
  );
}

export default Q11_Login;