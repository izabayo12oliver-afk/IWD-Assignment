function WelcomeMessage() {
  return <h3>Welcome to my React app!</h3>;
}

function CurrentDate() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return <p>Today is {today}</p>;
}

function Q01_Welcome() {
  return (
    <>
      <WelcomeMessage />
      <CurrentDate />
    </>
  );
}

export default Q01_Welcome;