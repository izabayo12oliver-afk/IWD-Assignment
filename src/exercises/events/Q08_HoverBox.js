import { useState } from "react";

function Q08_HoverBox() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="hover-box"
      style={{ background: hovered ? "#7F77DD" : "#CECBF6" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      Hover over me
    </div>
  );
}

export default Q08_HoverBox;