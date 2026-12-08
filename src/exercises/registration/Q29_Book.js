import RegistrationForm from "../../components/RegistrationForm";

const fields = [
  { name: "title", label: "Book title" },
  { name: "author", label: "Author" },
  { name: "isbn", label: "ISBN" },
  { name: "year", label: "Published year" },
];

function validate(v) {
  const errs = {};
  if (v.year && !/^\d{4}$/.test(v.year)) errs.year = "Year must be a four-digit number.";
  return errs;
}

function Q29_Book() {
  return <RegistrationForm fields={fields} validate={validate} />;
}

export default Q29_Book;