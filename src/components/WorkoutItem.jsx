import FavoriteButton from './FavoriteButton';

function WorkoutItem({ workout }) {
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
          <button className="btn btn-danger">🗑️ Видалити</button>
          <FavoriteButton />
        </div>
      </div>
    </div>
  );
}
export default WorkoutItem;
