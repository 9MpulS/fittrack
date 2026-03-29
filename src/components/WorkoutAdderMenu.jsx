function WorkoutAdderMenu() {
  return (
    <div className="adder-menu">
      <div className="adder-menu__title">💪 Нове тренування</div>
      <div className="form-group">
        <label className="form-label">Назва вправи *</label>
        <input className="form-input" placeholder="Наприклад: Жим лежачи" />
      </div>
      <div className="form-group">
        <label className="form-label">Опис</label>
        <input className="form-input" placeholder="Опис вправи" />
      </div>
      <div className="form-group">
        <label className="form-label">Вага (кг)</label>
        <input className="form-input" type="number" placeholder="0" />
      </div>
      <button className="btn btn-primary" style={{ width: '100%' }}>➕ Додати тренування</button>
    </div>
  );
}
export default WorkoutAdderMenu;
