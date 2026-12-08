import ExerciseCard from "../components/ExerciseCard";
import Q26_Lecturer from "../exercises/registration/Q26_Lecturer";
import Q27_Student from "../exercises/registration/Q27_Student";
import Q28_Driver from "../exercises/registration/Q28_Driver";
import Q29_Book from "../exercises/registration/Q29_Book";
import Q30_Module from "../exercises/registration/Q30_Module";

function RegistrationPage() {
  return (
    <>
      <h2>Registration forms</h2>
      <p className="subtitle">Questions 26 to 30</p>
      <div className="grid">
        <ExerciseCard number={26} title="Lecturers" description="Email format and numeric phone.">
          <Q26_Lecturer />
        </ExerciseCard>
        <ExerciseCard number={27} title="Students" description="Alphanumeric student ID.">
          <Q27_Student />
        </ExerciseCard>
        <ExerciseCard number={28} title="Drivers" description="Vehicle type dropdown.">
          <Q28_Driver />
        </ExerciseCard>
        <ExerciseCard number={29} title="Books" description="Four-digit published year.">
          <Q29_Book />
        </ExerciseCard>
        <ExerciseCard number={30} title="Modules" description="Required numeric credits.">
          <Q30_Module />
        </ExerciseCard>
      </div>
    </>
  );
}

export default RegistrationPage;