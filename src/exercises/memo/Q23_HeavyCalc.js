import { memo, useState } from "react";

const HeavyCalc = memo(function HeavyCalc({ number }) {
  let result = 0;
  for (let i = 0; i < 30000000; i++) {
    result += (i % number) * 0.0001;
  }
  return <p>Heavy result for {number}: <strong>{result.toFixed(2)}</strong></p>;
});

function Q23_HeavyCalc() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button className="btn" onClick={() => setCount(count + 1)}>Unrelated clicks: {count}</button>
      <HeavyCalc number={7} />
      <p className="hint">The calculation does not run again when you click.</p>
    </div>
  );
}

export default Q23_HeavyCalc;