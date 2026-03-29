import { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import { initialWorkouts } from './data/workouts';

function App() {
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [likedWorkouts, setLikedWorkouts] = useState(new Set());
  const [filter, setFilter] = useState('all');

  const addWorkout = (workout) => setWorkouts(prev => [...prev, workout]);

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
    setLikedWorkouts(prev => { const next = new Set(prev); next.delete(id); return next; });
  };

  const toggleLike = (id) => {
    setLikedWorkouts(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleFilter = () => setFilter(prev => prev === 'all' ? 'liked' : 'all');

  return (
    <div>
      <Header filter={filter} onFilterToggle={toggleFilter} />
      <Main workouts={workouts} likedWorkouts={likedWorkouts} filter={filter} onAddWorkout={addWorkout} onToggleLike={toggleLike} onDelete={deleteWorkout} />
      <Footer />
    </div>
  );
}
export default App;
