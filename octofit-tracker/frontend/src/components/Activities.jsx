import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

// API endpoint: -8000.app.github.dev/api/activities
function Activities() {
  const [activities, setActivities] = useState([]);
  const [state, setState] = useState({ loading: true, error: '' });
 // 
  useEffect(() => {
    const controller = new AbortController();
    fetchResource('activities', controller.signal).then((items) => { setActivities(items); setState({ loading: false, error: '' }); }).catch((error) => { if (error.name !== 'AbortError') setState({ loading: false, error: error.message }); });
    return () => controller.abort();
  }, []);

  return <section className="page-section">
    <div className="section-heading"><div><p className="eyebrow">Move with purpose</p><h1>Activities</h1></div><span className="count-badge">{activities.length} logged</span></div>{state.loading && <p className="status-message">Loading activities...</p>}{state.error && <p className="status-message error-message">{state.error}</p>}<div className="activity-list">{activities.map((activity) => <article className="activity-row" key={activity._id || `${activity.type}-${activity.completedAt}`}><div className="activity-icon">{activity.type?.slice(0, 1).toUpperCase()}</div><div className="activity-main"><h2>{activity.type}</h2><p>{activity.user?.name || 'OctoFit athlete'} <span>•</span> {new Date(activity.completedAt).toLocaleDateString()}</p></div><strong>{activity.durationMinutes} min</strong><span className="calories">{activity.calories} kcal</span></article>)}</div></section>;
}

export default Activities;
