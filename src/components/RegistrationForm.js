import { useState } from "react";

function RegistrationForm({ fields, validate }) {
  const initial = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState([]);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = { ...validate(values) };
    fields.forEach((f) => {
      if (!values[f.name].trim()) errs[f.name] = `${f.label} is required.`;
    });
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSaved([...saved, values]);
      setValues(initial);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form left" noValidate>
        {fields.map((f) => (
          <div key={f.name} className="field">
            <label>{f.label}</label>
            {f.type === "select" ? (
              <select name={f.name} value={values[f.name]} onChange={handleChange}>
                <option value="">Select...</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input type={f.type || "text"} name={f.name} value={values[f.name]} onChange={handleChange} />
            )}
            {errors[f.name] && <span className="error">{errors[f.name]}</span>}
          </div>
        ))}
        <button className="btn" type="submit">Register</button>
      </form>

      {saved.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>{fields.map((f) => <th key={f.name}>{f.label}</th>)}</tr>
            </thead>
            <tbody>
              {saved.map((row, i) => (
                <tr key={i}>{fields.map((f) => <td key={f.name}>{row[f.name]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RegistrationForm;