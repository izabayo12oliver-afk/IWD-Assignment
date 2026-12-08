import ExerciseCard from "../components/ExerciseCard";
import Q21_MemoChild from "../exercises/memo/Q21_MemoChild";
import Q22_CounterList from "../exercises/memo/Q22_CounterList";
import Q23_HeavyCalc from "../exercises/memo/Q23_HeavyCalc";
import Q24_TodoMemo from "../exercises/memo/Q24_TodoMemo";
import Q25_LiveTime from "../exercises/memo/Q25_LiveTime";

function MemoPage() {
  return (
    <>
      <h2>React.memo</h2>
      <p className="subtitle">Questions 21 to 25</p>
      <div className="grid">
        <ExerciseCard number={21} title="Memo child" description="Child skips re-render when its prop is unchanged.">
          <Q21_MemoChild />
        </ExerciseCard>
        <ExerciseCard number={22} title="Counter and list" description="Unrelated list is not re-rendered.">
          <Q22_CounterList />
        </ExerciseCard>
        <ExerciseCard number={23} title="Heavy calculation" description="Expensive component wrapped in memo.">
          <Q23_HeavyCalc />
        </ExerciseCard>
        <ExerciseCard number={24} title="Todo list" description="List is memoized while you type.">
          <Q24_TodoMemo />
        </ExerciseCard>
        <ExerciseCard number={25} title="Live time" description="Clock updates, static part does not.">
          <Q25_LiveTime />
        </ExerciseCard>
      </div>
    </>
  );
}

export default MemoPage;