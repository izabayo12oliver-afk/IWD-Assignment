import RegistrationForm from "../../components/RegistrationForm";

const fields = [
  { name: "name", label: "Name" },
  { name: "license", label: "License number" },
  { name: "phone", label: "Phone number" },
  { name: "vehicle", label: "Vehicle type", type: "select", options: ["Car", "Truck", "Motorcycle"] },
];

function validate(v) {
  const errs = {};
  if (v.phone && !/^\d+$/.test(v.phone)) errs.phone = "Phone number must be numeric.";
  return errs;
}

function Q28_Driver() {
  return <RegistrationForm fields={fields} validate={validate} />;
}

export default Q28_Driver;