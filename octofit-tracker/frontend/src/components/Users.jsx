import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

// API endpoint: -8000.app.github.dev/api/users
function Users() {
  const [users, setUsers] = useState([]);
  const [state, setState] = useState({ loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    fetchResource('users', controller.signal)
      .then((items) => {
        setUsers(items);
        setState({ loading: false, error: '' });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ loading: false, error: error.message });
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="page-section">
      <div className="section-heading"><div><p className="eyebrow">Community</p><h1>Users</h1></div><span className="count-badge">{users.length} profiles</span></div>
      {state.loading && <p className="status-message">Loading profiles...</p>}
      {state.error && <p className="status-message error-message">{state.error}</p>}
      <div className="data-grid">{users.map((user) => <article className="data-card" key={user._id || user.email}><div className="avatar">{user.avatar || user.name?.slice(0, 2).toUpperCase()}</div><div><h2>{user.name}</h2><p>{user.email}</p><span className="tag">{user.role}</span></div></article>)}</div>
    </section>
  );
}

export default Users;
