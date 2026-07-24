import { NavLink, Route, Routes, Link } from 'react-router-dom';
import { apiBaseUrl } from './api';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

const navigation = [
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/teams', label: 'Teams' },
  { to: '/users', label: 'Users' },
  { to: '/workouts', label: 'Workouts' },
];

function Home() {
  return <section className="home-section"><div className="home-copy"><p className="eyebrow">OctoFit Tracker</p><h1>Make your next move count.</h1><p className="home-lede">A shared training space for logging momentum, finding your team, and staying in motion.</p><Link className="primary-button" to="/activities">Open activity feed <span aria-hidden="true">-&gt;</span></Link></div><div className="home-panel"><span className="panel-label">API connection</span><strong>{apiBaseUrl.replace(/^https?:\/\//, '')}</strong><span className="connection-dot">Online</span></div></section>;
}

function App() {
  return <div className="app-shell"><header className="topbar"><Link className="brand" to="/"><span className="brand-mark">O</span><span>OctoFit</span></Link><nav aria-label="Primary navigation">{navigation.map((item) => <NavLink className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} key={item.to} to={item.to}>{item.label}</NavLink>)}</nav><span className="status-pill"><span /> Live</span></header><main><Routes><Route path="/" element={<Home />} /><Route path="/activities" element={<Activities />} /><Route path="/leaderboard" element={<Leaderboard />} /><Route path="/teams" element={<Teams />} /><Route path="/users" element={<Users />} /><Route path="/workouts" element={<Workouts />} /><Route path="*" element={<Home />} /></Routes></main><footer><span>OctoFit Tracker</span><span>Training data, made visible.</span></footer></div>;
}

export default App;
