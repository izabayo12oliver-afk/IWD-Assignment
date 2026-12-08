import { useState } from "react";

function Q10_Dropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Choose option");
  const options = ["Option one", "Option two", "Option three"];

  return (
    <div className="dropdown">
      <button className="btn dropdown-btn" onClick={() => setOpen(!open)}>
        {selected} <span>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <ul className="dropdown-list">
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => {
                setSelected(opt);
                setOpen(false);
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Q10_Dropdown;