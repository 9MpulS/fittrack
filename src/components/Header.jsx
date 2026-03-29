import { NavLink } from 'react-router-dom';

function Header({ filter, onFilterToggle }) {
  return (
    <header className="header">
      <NavLink to="/" className="header__logo">FIT<span>TRACK</span></NavLink>
      <nav className="header__nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>🏠 Головна</NavLink>
        <NavLink to="/workouts" className={({ isActive }) => isActive ? 'active' : ''}>💪 Тренування</NavLink>
        <NavLink to="/stats" className={({ isActive }) => isActive ? 'active' : ''}>📊 Статистика</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>ℹ️ Про нас</NavLink>
      </nav>
      <div className="header__actions">
        <button className={`btn btn-outline ${filter === 'liked' ? 'active' : ''}`} onClick={onFilterToggle}>❤️ Улюблені</button>
      </div>
    </header>
  );
}
export default Header;
