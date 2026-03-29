import { useState, useEffect } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import Stats from './pages/Stats';
import { initialWorkouts } from './data/workouts';

function App() {
  const [page, setPage] = useState('workouts');
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('fittrack_workouts');
    return saved ? JSON.parse(saved) : initialWorkouts;
  });
  const [likedWorkouts, setLikedWorkouts] = useState(() => {
    const saved = localStorage.getItem('fittrack_liked');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [filter, setFilter] = useState('all');
  const [editingWorkout, setEditingWorkout] = useState(null);

  useEffect(() => { localStorage.setItem('fittrack_workouts', JSON.stringify(workouts)); }, [workouts]);
  useEffect(() => { localStorage.setItem('fittrack_liked', JSON.stringify([...likedWorkouts])); }, [likedWorkouts]);

  const addWorkout = (workout) => {
    if (editingWorkout) { setWorkouts(prev => prev.map(w => w.id === workout.id ? workout : w)); setEditingWorkout(null); }
    else setWorkouts(prev => [...prev, workout]);
  };

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
    setLikedWorkouts(prev => { const next = new Set(prev); next.delete(id); return next; });
  };

  const toggleLike = (id) => {
    setLikedWorkouts(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });
  };

  const toggleFilter = () => setFilter(prev => prev === 'all' ? 'liked' : 'all');

  return (
    <div>
      <Header filter={filter} onFilterToggle={toggleFilter} page={page} onNavigate={setPage} />
      {page === 'stats'
        ? <Stats workouts={workouts} />
        : <Main workouts={workouts} likedWorkouts={likedWorkouts} filter={filter} onAddWorkout={addWorkout} onToggleLike={toggleLike} onDelete={deleteWorkout} onEdit={setEditingWorkout} editingWorkout={editingWorkout} onCancelEdit={() => setEditingWorkout(null)} />
      }
      <Footer />
    </div>
  );
}
export default App;
