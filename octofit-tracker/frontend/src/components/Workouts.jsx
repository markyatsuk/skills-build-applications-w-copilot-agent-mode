import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

// API endpoint: -8000.app.github.dev/api/workouts
function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [state, setState] = useState({ loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    fetchResource('workouts', controller.signal).then((items) => { setWorkouts(items); setState({ loading: false, error: '' }); }).catch((error) => { if (error.name !== 'AbortError') setState({ loading: false, error: error.message }); });
    return () => controller.abort();
  }, []);

  return <section className="page-section"><div className="section-heading"><div><p className="eyebrow">Built for your next win</p><h1>Workouts</h1></div><span className="count-badge">{workouts.length} plans</span></div>{state.loading && <p className="status-message">Loading workouts...</p>}{state.error && <p className="status-message error-message">{state.error}</p>}<div className="data-grid">{workouts.map((workout) => <article className="workout-card" key={workout._id || workout.title}><div className="workout-top"><span className="tag">{workout.difficulty}</span><span>{workout.durationMinutes} min</span></div><h2>{workout.title}</h2><p>{workout.description}</p><div className="exercise-list">{workout.exercises?.map((exercise) => <span key={exercise.name}>{exercise.name}</span>)}</div></article>)}</div></section>;
}

export default Workouts;
