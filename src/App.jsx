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

  return (
    <div>
      <Header />
      <Main workouts={workouts} />
      <Footer />
    </div>
  );
}
export default App;
