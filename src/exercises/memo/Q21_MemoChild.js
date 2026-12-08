import { memo, useRef, useState } from "react";

const Child = memo(function Child({ name }) {
  const renders = useRef(0);
  renders.current += 1;
  return <p>Child ({name}) rendered <strong>{renders.current}</strong> time(s)</p>;
});

function Q21_MemoChild() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button className="btn" onClick={() => setCount(count + 1)}>Parent clicks: {count}</button>
      <Child name="Alice" />
    </div>
  );
}

export default Q21_MemoChild;