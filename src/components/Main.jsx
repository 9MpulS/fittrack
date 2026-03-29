import WorkoutList from './WorkoutList';
import WorkoutAdderMenu from './WorkoutAdderMenu';

function Main({ workouts, likedWorkouts, filter, onAddWorkout, onToggleLike, onDelete, onEdit, editingWorkout, onCancelEdit }) {
  return (
    <main className="main">
      <div className="hero">
        <h1 className="hero__title">Твій <span>Прогрес</span> — Твоя Сила</h1>
        <p className="hero__subtitle">Відстежуй тренування та досягай нових вершин щодня</p>
      </div>
      <div className="workout-container">
        <WorkoutAdderMenu onAddWorkout={onAddWorkout} editingWorkout={editingWorkout} onCancelEdit={onCancelEdit} />
        <WorkoutList workouts={workouts} likedWorkouts={likedWorkouts} filter={filter} onToggleLike={onToggleLike} onDelete={onDelete} onEdit={onEdit} />
      </div>
    </main>
  );
}
export default Main;
