function About() {
  return (
    <main className="main">
      <div className="hero">
        <h1 className="hero__title">Про <span>FitTrack</span></h1>
      </div>
      <div className="about-section">
        <div className="about-section__title">Наша місія</div>
        <p>FitTrack створений для того, щоб допомогти кожному досягти своїх фітнес-цілей. Ми
        розуміємо важливість послідовності та відстеження прогресу, тому кожен запис у
        застосунку робиться з особливою увагою до деталей.</p>
      </div>
      <div className="about-section">
        <div className="about-section__title">Можливості</div>
        <ul className="features-list">
          <li>💪 Запис тренувань з фото та параметрами</li>
          <li>❤️ Улюблені вправи з фільтрацією</li>
          <li>📊 Детальна статистика прогресу</li>
          <li>📋 Щоденний план тренувань</li>
          <li>💾 Автозбереження у localStorage</li>
          <li>🗂️ Категоризація вправ</li>
        </ul>
      </div>
      <div className="about-section">
        <div className="about-section__title">Поточні технології</div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          {['React 19', 'Vite', 'React Router', 'localStorage', 'CSS Variables'].map(t => (
            <span key={t} className="badge badge-primary">✅ {t}</span>
          ))}
        </div>
      </div>
    </main>
  );
}

export default About;
