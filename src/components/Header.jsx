function Header({ filter, onFilterToggle, page, onNavigate }) {
  return (
    <header className="header">
      <span className="header__logo">FIT<span>TRACK</span></span>
      <nav className="header__nav">
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('workouts'); }} className={page === 'workouts' ? 'active' : ''}>💪 Тренування</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('stats'); }} className={page === 'stats' ? 'active' : ''}>📊 Статистика</a>
      </nav>
      <div className="header__actions">
        <button className={`btn btn-outline ${filter === 'liked' ? 'active' : ''}`} onClick={onFilterToggle}>❤️ Улюблені</button>
      </div>
    </header>
  );
}
export default Header;
