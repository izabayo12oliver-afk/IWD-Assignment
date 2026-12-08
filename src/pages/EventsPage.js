import ExerciseCard from "../components/ExerciseCard";
import Q06_Toggle from "../exercises/events/Q06_Toggle";
import Q07_Counter from "../exercises/events/Q07_Counter";
import Q08_HoverBox from "../exercises/events/Q08_HoverBox";
import Q09_LogForm from "../exercises/events/Q09_LogForm";
import Q10_Dropdown from "../exercises/events/Q10_Dropdown";

function EventsPage() {
  return (
    <>
      <h2>Events</h2>
      <p className="subtitle">Questions 6 to 10</p>
      <div className="grid">
        <ExerciseCard number={6} title="Toggle ON / OFF" description="Button switches state on click.">
          <Q06_Toggle />
        </ExerciseCard>
        <ExerciseCard number={7} title="Counter" description="Increment and decrement buttons.">
          <Q07_Counter />
        </ExerciseCard>
        <ExerciseCard number={8} title="Hover colour" description="Div changes colour on hover.">
          <Q08_HoverBox />
        </ExerciseCard>
        <ExerciseCard number={9} title="Log form" description="Logs the input to the console on submit.">
          <Q09_LogForm />
        </ExerciseCard>
        <ExerciseCard number={10} title="Dropdown menu" description="Shows and hides options.">
          <Q10_Dropdown />
        </ExerciseCard>
      </div>
    </>
  );
}

export default EventsPage;