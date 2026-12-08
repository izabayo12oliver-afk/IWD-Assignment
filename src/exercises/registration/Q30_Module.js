import RegistrationForm from "../../components/RegistrationForm";

const fields = [
  { name: "moduleName", label: "Module name" },
  { name: "moduleCode", label: "Module code" },
  { name: "description", label: "Description" },
  { name: "credits", label: "Credits" },
];

function validate(v) {
  const errs = {};
  if (v.credits && !/^\d+$/.test(v.credits)) errs.credits = "Credits must be numeric.";
  return errs;
}

function Q30_Module() {
  return <RegistrationForm fields={fields} validate={validate} />;
}

export default Q30_Module;