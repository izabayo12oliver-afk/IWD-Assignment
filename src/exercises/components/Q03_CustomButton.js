function CustomButton({ text, color }) {
  return (
    <button className="btn" style={{ background: color, color: "white", border: "none", margin: 4 }}>
      {text}
    </button>
  );
}

function Q03_CustomButton() {
  return (
    <>
      <CustomButton text="Save" color="#0f6e56" />
      <CustomButton text="Delete" color="#a32d2d" />
      <CustomButton text="Info" color="#185fa5" />
    </>
  );
}

export default Q03_CustomButton;