import Main from '../components/Main';

function Workouts({ workouts, likedWorkouts, filter, onAddWorkout, onToggleLike, onDelete, onEdit, editingWorkout, onCancelEdit }) {
  return (
    <Main
      workouts={workouts}
      likedWorkouts={likedWorkouts}
      filter={filter}
      onAddWorkout={onAddWorkout}
      onToggleLike={onToggleLike}
      onDelete={onDelete}
      onEdit={onEdit}
      editingWorkout={editingWorkout}
      onCancelEdit={onCancelEdit}
    />
  );
}

export default Workouts;
