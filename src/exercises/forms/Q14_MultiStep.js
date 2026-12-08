import { useState } from "react";

function Q14_MultiStep() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", address: "", card: "" });

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  return (
    <div className="form">
      <p className="step-label">Step {Math.min(step, 3)} of 3</p>

      {step === 1 && (
        <>
          <input name="name" placeholder="Full name" value={data.name} onChange={handleChange} />
          <button className="btn" onClick={next} disabled={!data.name}>Next</button>
        </>
      )}

      {step === 2 && (
        <>
          <input name="address" placeholder="Address" value={data.address} onChange={handleChange} />
          <div className="row">
            <button className="btn" onClick={back}>Back</button>
            <button className="btn" onClick={next} disabled={!data.address}>Next</button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <input name="card" placeholder="Card number" value={data.card} onChange={handleChange} />
          <div className="row">
            <button className="btn" onClick={back}>Back</button>
            <button className="btn" onClick={next} disabled={!data.card}>Finish</button>
          </div>
        </>
      )}

      {step === 4 && (
        <div className="success">
          <p>Name: {data.name}</p>
          <p>Address: {data.address}</p>
          <p>Card: {data.card}</p>
          <button className="btn" onClick={() => { setStep(1); setData({ name: "", address: "", card: "" }); }}>Start again</button>
        </div>
      )}
    </div>
  );
}

export default Q14_MultiStep;