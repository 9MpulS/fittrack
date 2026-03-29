function WorkoutItem({ name, category, sets, reps, weight }) {
  return (
    <div className="workout-item">
      <div className="workout-item__image"><span>💪</span></div>
      <div className="workout-item__body">
        <div className="workout-item__category">{category}</div>
        <div className="workout-item__name">{name}</div>
        <div className="workout-item__stats">
          <span className="workout-item__stat">🔄 <strong>{sets}</strong> підходи</span>
          <span className="workout-item__stat">🔢 <strong>{reps}</strong> повторень</span>
          <span className="workout-item__stat">⚖️ <strong>{weight}</strong> кг</span>
        </div>
        <div className="workout-item__actions">
          <button className="btn btn-secondary">✏️ Редагувати</button>
          <button className="btn btn-danger">🗑️ Видалити</button>
        </div>
      </div>
    </div>
  );
}
export default WorkoutItem;
