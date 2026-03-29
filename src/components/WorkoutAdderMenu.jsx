import { useState } from 'react';

const CATEGORIES = ['Груди', 'Ноги', 'Спина', 'Плечі', 'Руки', 'Прес', 'Кардіо'];
const emptyForm = { name: '', category: 'Груди', sets: '', reps: '', weight: '', image: '' };

function WorkoutAdderMenu({ onAddWorkout, editingWorkout, onCancelEdit }) {
  const [form, setForm] = useState(editingWorkout || emptyForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm(prev => ({ ...prev, image: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddWorkout({ ...form, id: editingWorkout ? editingWorkout.id : Date.now(), sets: Number(form.sets) || 3, reps: Number(form.reps) || 10, weight: Number(form.weight) || 0, date: editingWorkout?.date || new Date().toISOString().slice(0, 10) });
    setForm(emptyForm);
  };

  return (
    <form className="adder-menu" onSubmit={handleSubmit}>
      <div className="adder-menu__title">💪 {editingWorkout ? 'Редагування' : 'Нове тренування'}</div>
      <label className="file-input-label">📷 Вибрати фото<input type="file" accept="image/*" onChange={handleImage} /></label>
      {form.image && <img src={form.image} alt="preview" style={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 8, marginTop: 8 }} />}
      <div className="form-group" style={{ marginTop: '1rem' }}>
        <label className="form-label">Назва вправи *</label>
        <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Наприклад: Жим лежачи" />
      </div>
      <div className="form-group">
        <label className="form-label">Категорія</label>
        <select className="form-select" name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-row">
        <div className="form-group"><label className="form-label">Підходи</label><input className="form-input" type="number" name="sets" value={form.sets} onChange={handleChange} placeholder="4" min="1" /></div>
        <div className="form-group"><label className="form-label">Повторення</label><input className="form-input" type="number" name="reps" value={form.reps} onChange={handleChange} placeholder="10" min="1" /></div>
      </div>
      <div className="form-group"><label className="form-label">Вага (кг)</label><input className="form-input" type="number" name="weight" value={form.weight} onChange={handleChange} placeholder="0" min="0" /></div>
      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>{editingWorkout ? '✅ Зберегти зміни' : '➕ Додати тренування'}</button>
      {editingWorkout && <button type="button" className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={onCancelEdit}>❌ Скасувати</button>}
    </form>
  );
}
export default WorkoutAdderMenu;
