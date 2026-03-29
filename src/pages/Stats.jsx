import { useState } from 'react';
import { dailyTasks } from '../data/workouts';

function Stats({ workouts }) {
  const [tasks, setTasks] = useState(dailyTasks);

  const totalSets = workouts.reduce((sum, w) => sum + (w.sets || 0), 0);
  const totalReps = workouts.reduce((sum, w) => sum + ((w.sets || 0) * (w.reps || 0)), 0);
  const maxWeight = workouts.reduce((max, w) => Math.max(max, w.weight || 0), 0);

  const categoryCounts = workouts.reduce((acc, w) => {
    acc[w.category] = (acc[w.category] || 0) + 1;
    return acc;
  }, {});
  const maxCount = Math.max(...Object.values(categoryCounts), 1);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const doneTasks = tasks.filter(t => t.done).length;

  return (
    <main className="main">
      <div className="hero">
        <h1 className="hero__title">📊 <span>Статистика</span></h1>
        <p className="hero__subtitle">Твій прогрес у цифрах</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon">💪</div>
          <div className="stat-card__value">{workouts.length}</div>
          <div className="stat-card__label">Вправ записано</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">🔄</div>
          <div className="stat-card__value">{totalSets}</div>
          <div className="stat-card__label">Загальних підходів</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">🔢</div>
          <div className="stat-card__value">{totalReps}</div>
          <div className="stat-card__label">Загальних повторень</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">⚖️</div>
          <div className="stat-card__value">{maxWeight}</div>
          <div className="stat-card__label">Макс. вага (кг)</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
        <div>
          <div className="section-title">Категорії тренувань</div>
          {Object.entries(categoryCounts).length === 0
            ? <p style={{ color: 'var(--color-muted)' }}>Немає даних</p>
            : Object.entries(categoryCounts).map(([cat, count]) => (
              <div className="category-bar" key={cat}>
                <div className="category-bar__label"><span>{cat}</span><span>{count}</span></div>
                <div className="category-bar__track">
                  <div className="category-bar__fill" style={{ width: `${(count / maxCount) * 100}%` }} />
                </div>
              </div>
            ))
          }
        </div>

        <div>
          <div className="section-title">📋 Завдання дня ({doneTasks}/{tasks.length})</div>
          <div className="tasks-grid" style={{ gridTemplateColumns: '1fr' }}>
            {tasks.map(task => (
              <div key={task.id} className={`task-card ${task.done ? 'done' : ''}`}>
                <div className="task-card__header">
                  <span className="task-card__title">{task.title}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-primary)', fontWeight: 600 }}>{task.category}</span>
                </div>
                <label className="task-card__check">
                  <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                  {task.done ? '✅ Виконано' : '⭕ Не виконано'}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Stats;
