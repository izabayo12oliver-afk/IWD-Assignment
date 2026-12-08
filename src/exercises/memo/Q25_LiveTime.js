import { memo, useEffect, useRef, useState } from "react";

const StaticHeader = memo(function StaticHeader() {
  const renders = useRef(0);
  renders.current += 1;
  return <p>Static header rendered <strong>{renders.current}</strong> time(s)</p>;
});

function Q25_LiveTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <StaticHeader />
      <h3>{time.toLocaleTimeString()}</h3>
    </div>
  );
}

export default Q25_LiveTime;