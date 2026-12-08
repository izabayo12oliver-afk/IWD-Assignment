import { useState } from "react";

function Q06_Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button className={on ? "btn btn-on" : "btn btn-off"} onClick={() => setOn(!on)}>
      {on ? "ON" : "OFF"}
    </button>
  );
}

export default Q06_Toggle;