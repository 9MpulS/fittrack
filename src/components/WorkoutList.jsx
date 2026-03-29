import WorkoutItem from './WorkoutItem';

function WorkoutList({ workouts, likedWorkouts, filter, onToggleLike, onDelete }) {
  const displayed = filter === 'liked'
    ? workouts.filter(w => likedWorkouts.has(w.id))
    : workouts;

  if (displayed.length === 0) {
    return (
      <div className="workout-list__empty">
        <span>{filter === 'liked' ? '❤️' : '💪'}</span>
        {filter === 'liked' ? 'Немає улюблених тренувань' : 'Немає тренувань. Додайте перше!'}
      </div>
    );
  }

  return (
    <div className="workout-list">
      {displayed.map(workout => (
        <WorkoutItem
          key={workout.id}
          workout={workout}
          liked={likedWorkouts.has(workout.id)}
          onToggleLike={onToggleLike}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
export default WorkoutList;
