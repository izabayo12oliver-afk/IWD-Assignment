import { useState } from "react";

function Q12_ControlledInput() {
  const [value, setValue] = useState("");
  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <input type="text" placeholder="Type here" value={value} onChange={(e) => setValue(e.target.value)} />
      <p>You typed: <strong>{value}</strong></p>
    </form>
  );
}

export default Q12_ControlledInput;