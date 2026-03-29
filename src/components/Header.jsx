function Header({ filter, onFilterToggle }) {
  return (
    <header className="header">
      <span className="header__logo">FIT<span>TRACK</span></span>
      <div className="header__actions">
        <button
          className={`btn btn-outline ${filter === 'liked' ? 'active' : ''}`}
          onClick={onFilterToggle}
        >
          ❤️ Улюблені
        </button>
        <button className="btn btn-primary">➕ Додати</button>
      </div>
    </header>
  );
}
export default Header;
