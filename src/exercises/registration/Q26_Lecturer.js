import RegistrationForm from "../../components/RegistrationForm";

const fields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "subject", label: "Subject" },
  { name: "phone", label: "Phone number" },
];

function validate(v) {
  const errs = {};
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Email format is not correct.";
  if (v.phone && !/^\d+$/.test(v.phone)) errs.phone = "Phone number must be numeric.";
  return errs;
}

function Q26_Lecturer() {
  return <RegistrationForm fields={fields} validate={validate} />;
}

export default Q26_Lecturer;