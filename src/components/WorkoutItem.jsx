import FavoriteButton from './FavoriteButton';

const CATEGORY_EMOJI = {
  'Груди': '🏋️', 'Ноги': '🦵', 'Спина': '🔙',
  'Плечі': '💪', 'Руки': '🤜', 'Прес': '🔥', 'Кардіо': '🏃',
};

function WorkoutItem({ workout, liked, onToggleLike, onDelete, onEdit }) {
  const emoji = CATEGORY_EMOJI[workout.category] || '🏋️';
  return (
    <div className="workout-item">
      <div className="workout-item__image">
        {workout.image ? <img src={workout.image} alt={workout.name} /> : <span>{emoji}</span>}
      </div>
      <div className="workout-item__body">
        <div className="workout-item__category">{workout.category}</div>
        <div className="workout-item__name">{workout.name}</div>
        <div className="workout-item__stats">
          <span className="workout-item__stat">🔄 <strong>{workout.sets}</strong> підходи</span>
          <span className="workout-item__stat">🔢 <strong>{workout.reps}</strong> повторень</span>
          {workout.weight > 0 && <span className="workout-item__stat">⚖️ <strong>{workout.weight}</strong> кг</span>}
        </div>
        <div className="workout-item__actions">
          <button className="btn btn-secondary" onClick={() => onEdit(workout)}>✏️ Редагувати</button>
          <button className="btn btn-danger" onClick={() => onDelete(workout.id)}>🗑️ Видалити</button>
          <FavoriteButton liked={liked} onToggle={() => onToggleLike(workout.id)} />
        </div>
      </div>
    </div>
  );
}
export default WorkoutItem;
