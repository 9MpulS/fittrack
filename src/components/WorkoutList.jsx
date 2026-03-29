import WorkoutItem from './WorkoutItem';

function WorkoutList() {
  return (
    <div className="workout-list">
      <WorkoutItem name="Жим лежачи" category="Груди" sets={4} reps={10} weight={80} />
      <WorkoutItem name="Присідання" category="Ноги" sets={5} reps={8} weight={100} />
    </div>
  );
}
export default WorkoutList;
