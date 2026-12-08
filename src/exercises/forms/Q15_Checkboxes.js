import { useState } from "react";

function Q15_Checkboxes() {
  const options = ["React", "JavaScript", "CSS", "HTML"];
  const [selected, setSelected] = useState([]);

  const toggle = (option) => {
    setSelected(
      selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option]
    );
  };

  return (
    <div className="form">
      {options.map((o) => (
        <label key={o} className="check">
          <input type="checkbox" checked={selected.includes(o)} onChange={() => toggle(o)} /> {o}
        </label>
      ))}
      <p>Selected: <strong>{selected.length ? selected.join(", ") : "none"}</strong></p>
    </div>
  );
}

export default Q15_Checkboxes;