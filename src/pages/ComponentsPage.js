import ExerciseCard from "../components/ExerciseCard";
import Q01_Welcome from "../exercises/components/Q01_Welcome";
import Q02_Hobbies from "../exercises/components/Q02_Hobbies";
import Q03_CustomButton from "../exercises/components/Q03_CustomButton";
import Q04_ProfileCard from "../exercises/components/Q04_ProfileCard";
import Q05_ItemList from "../exercises/components/Q05_ItemList";

function ComponentsPage() {
  return (
    <>
      <h2>Components</h2>
      <p className="subtitle">Questions 1 to 5</p>
      <div className="grid">
        <ExerciseCard number={1} title="Welcome and date" description="Two components: message and current date.">
          <Q01_Welcome />
        </ExerciseCard>
        <ExerciseCard number={2} title="Hobbies" description="Parent list with a child for each hobby.">
          <Q02_Hobbies />
        </ExerciseCard>
        <ExerciseCard number={3} title="Reusable button" description="Text and colour come from props.">
          <Q03_CustomButton />
        </ExerciseCard>
        <ExerciseCard number={4} title="Profile card" description="Name, age and email as props.">
          <Q04_ProfileCard />
        </ExerciseCard>
        <ExerciseCard number={5} title="Item list" description="List displayed with .map().">
          <Q05_ItemList />
        </ExerciseCard>
      </div>
    </>
  );
}

export default ComponentsPage;