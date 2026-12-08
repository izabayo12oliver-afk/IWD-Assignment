import { useState } from "react";

function Q13_Validation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (password.length < 6) errs.password = "Password must have at least 6 characters.";
    setErrors(errs);
    setDone(Object.keys(errs).length === 0);
  };

  return (
    <form onSubmit={handleSubmit} className="form" noValidate>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {errors.email && <span className="error">{errors.email}</span>}
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {errors.password && <span className="error">{errors.password}</span>}
      <button className="btn" type="submit">Submit</button>
      {done && <p className="success">Form is valid.</p>}
    </form>
  );
}

export default Q13_Validation;