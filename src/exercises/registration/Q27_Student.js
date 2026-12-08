import RegistrationForm from "../../components/RegistrationForm";

const fields = [
  { name: "firstName", label: "First name" },
  { name: "lastName", label: "Last name" },
  { name: "email", label: "Email" },
  { name: "studentId", label: "Student ID" },
  { name: "dob", label: "Date of birth", type: "date" },
];

function validate(v) {
  const errs = {};
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Email format is not correct.";
  if (v.studentId && !/^[a-zA-Z0-9]+$/.test(v.studentId)) errs.studentId = "Student ID must be letters and numbers only.";
  return errs;
}

function Q27_Student() {
  return <RegistrationForm fields={fields} validate={validate} />;
}

export default Q27_Student;