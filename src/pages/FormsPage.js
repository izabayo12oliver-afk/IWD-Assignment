import ExerciseCard from "../components/ExerciseCard";
import Q11_Login from "../exercises/forms/Q11_Login";
import Q12_ControlledInput from "../exercises/forms/Q12_ControlledInput";
import Q13_Validation from "../exercises/forms/Q13_Validation";
import Q14_MultiStep from "../exercises/forms/Q14_MultiStep";
import Q15_Checkboxes from "../exercises/forms/Q15_Checkboxes";

function FormsPage() {
  return (
    <>
      <h2>Forms</h2>
      <p className="subtitle">Questions 11 to 15</p>
      <div className="grid">
        <ExerciseCard number={11} title="Login form" description="Username and password.">
          <Q11_Login />
        </ExerciseCard>
        <ExerciseCard number={12} title="Controlled input" description="Entered value shown below.">
          <Q12_ControlledInput />
        </ExerciseCard>
        <ExerciseCard number={13} title="Validation" description="Email and password checks.">
          <Q13_Validation />
        </ExerciseCard>
        <ExerciseCard number={14} title="Multi-step form" description="Name, address, then payment.">
          <Q14_MultiStep />
        </ExerciseCard>
        <ExerciseCard number={15} title="Checkboxes" description="Selected options displayed.">
          <Q15_Checkboxes />
        </ExerciseCard>
      </div>
    </>
  );
}

export default FormsPage;