import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

// API endpoint: -8000.app.github.dev/api/leaderboard
function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [state, setState] = useState({ loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    fetchResource('leaderboard', controller.signal).then((items) => { setLeaders([...items].sort((a, b) => (a.rank || 999) - (b.rank || 999))); setState({ loading: false, error: '' }); }).catch((error) => { if (error.name !== 'AbortError') setState({ loading: false, error: error.message }); });
    return () => controller.abort();
  }, []);

  return <section className="page-section"><div className="section-heading"><div><p className="eyebrow">Consistency compounds</p><h1>Leaderboard</h1></div><span className="count-badge">This season</span></div>{state.loading && <p className="status-message">Loading leaderboard...</p>}{state.error && <p className="status-message error-message">{state.error}</p>}<div className="leaderboard-list">{leaders.map((entry) => <article className={`leader-row rank-${entry.rank}`} key={entry._id || entry.rank}><span className="rank">{String(entry.rank).padStart(2, '0')}</span><div className="avatar small">{entry.user?.avatar || entry.user?.name?.slice(0, 2).toUpperCase()}</div><div className="leader-main"><h2>{entry.user?.name || 'Athlete'}</h2><p>{entry.team?.name || 'Independent'}</p></div><div className="leader-stat"><strong>{entry.points}</strong><span>points</span></div><div className="leader-stat"><strong>{entry.streakDays}</strong><span>day streak</span></div></article>)}</div></section>;
}

export default Leaderboard;
