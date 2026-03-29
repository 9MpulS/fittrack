import WorkoutItem from './WorkoutItem';

function WorkoutList({ workouts }) {
  return (
    <div className="workout-list">
      {workouts.map(workout => (
        <WorkoutItem key={workout.id} workout={workout} />
      ))}
    </div>
  );
}
export default WorkoutList;
