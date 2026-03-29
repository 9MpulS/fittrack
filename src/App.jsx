import { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

const initialWorkouts = [
  { id: 1, name: 'Жим лежачи', category: 'Груди', sets: 4, reps: 10, weight: 80 },
  { id: 2, name: 'Присідання', category: 'Ноги', sets: 5, reps: 8, weight: 100 },
];

function App() {
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [likedWorkouts, setLikedWorkouts] = useState(new Set());
  const [filter, setFilter] = useState('all');

  const toggleLike = (id) => {
    setLikedWorkouts(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
    setLikedWorkouts(prev => { const next = new Set(prev); next.delete(id); return next; });
  };

  const toggleFilter = () => setFilter(prev => prev === 'all' ? 'liked' : 'all');

  return (
    <div>
      <Header filter={filter} onFilterToggle={toggleFilter} />
      <Main
        workouts={workouts}
        likedWorkouts={likedWorkouts}
        filter={filter}
        onToggleLike={toggleLike}
        onDelete={deleteWorkout}
      />
      <Footer />
    </div>
  );
}
export default App;
