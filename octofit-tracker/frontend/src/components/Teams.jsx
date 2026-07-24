import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

// API endpoint: -8000.app.github.dev/api/teams
function Teams() {
  const [teams, setTeams] = useState([]);
  const [state, setState] = useState({ loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    fetchResource('teams', controller.signal).then((items) => { setTeams(items); setState({ loading: false, error: '' }); }).catch((error) => { if (error.name !== 'AbortError') setState({ loading: false, error: error.message }); });
    return () => controller.abort();
  }, []);

  return <section className="page-section"><div className="section-heading"><div><p className="eyebrow">Find your pace</p><h1>Teams</h1></div><span className="count-badge">{teams.length} teams</span></div>{state.loading && <p className="status-message">Loading teams...</p>}{state.error && <p className="status-message error-message">{state.error}</p>}<div className="data-grid">{teams.map((team) => <article className="data-card team-card" key={team._id || team.name}><div className="card-mark">{team.name?.slice(0, 1)}</div><div><h2>{team.name}</h2><p>{team.description}</p><span className="tag">{team.members?.length || 0} members</span></div></article>)}</div></section>;
}

export default Teams;
