import FavoriteButton from './FavoriteButton';

function WorkoutItem({ workout, liked, onToggleLike, onDelete }) {
  return (
    <div className="workout-item">
      <div className="workout-item__image"><span>💪</span></div>
      <div className="workout-item__body">
        <div className="workout-item__category">{workout.category}</div>
        <div className="workout-item__name">{workout.name}</div>
        <div className="workout-item__stats">
          <span className="workout-item__stat">🔄 <strong>{workout.sets}</strong> підходи</span>
          <span className="workout-item__stat">🔢 <strong>{workout.reps}</strong> повторень</span>
          <span className="workout-item__stat">⚖️ <strong>{workout.weight}</strong> кг</span>
        </div>
        <div className="workout-item__actions">
          <button className="btn btn-secondary">✏️ Редагувати</button>
          <button className="btn btn-danger" onClick={() => onDelete(workout.id)}>🗑️ Видалити</button>
          <FavoriteButton liked={liked} onToggle={() => onToggleLike(workout.id)} />
        </div>
      </div>
    </div>
  );
}
export default WorkoutItem;
