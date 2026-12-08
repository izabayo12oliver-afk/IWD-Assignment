import { useState } from "react";

function Q09_LogForm() {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User input:", text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="simple-form">
      <input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn" type="submit">Submit</button>
    </form>
  );
}

export default Q09_LogForm;