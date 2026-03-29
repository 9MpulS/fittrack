import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="main">
      <div className="hero">
        <h1 className="hero__title">Ласкаво просимо до <span>FitTrack</span>!</h1>
        <p className="hero__subtitle">Твій персональний трекер тренувального прогресу</p>
      </div>
      <div className="home-cards">
        <div className="home-card">
          <div className="home-card__icon">💪</div>
          <div className="home-card__title">Про FitTrack</div>
          <div className="home-card__desc">
            FitTrack — це зручний застосунок для відстеження твоїх тренувань,
            прогресу та улюблених вправ. Записуй кожну сесію і дивись, як зростає твоя сила.
          </div>
          <Link to="/workouts" className="btn btn-primary">До тренувань →</Link>
        </div>
        <div className="home-card">
          <div className="home-card__icon">⭐</div>
          <div className="home-card__title">Сьогоднішній план</div>
          <div className="home-card__desc">
            Перевір свої заплановані тренування на сьогодні та відзнач виконані вправи.
            Дотримуйся режиму — результат не змусить чекати.
          </div>
          <Link to="/stats" className="btn btn-outline">До статистики →</Link>
        </div>
        <div className="home-card">
          <div className="home-card__icon">❤️</div>
          <div className="home-card__title">Улюблені</div>
          <div className="home-card__desc">
            Позначай улюблені вправи серцем і вони завжди будуть під рукою.
            Дані зберігаються автоматично.
          </div>
          <Link to="/workouts" className="btn btn-outline">До коробок →</Link>
        </div>
      </div>
      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius)', padding: '1.5rem', border: '1px solid var(--color-border)' }}>
        <div className="section-title" style={{ borderColor: 'var(--color-primary)' }}>Чому обирають FitTrack?</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem' }}>
          {['✅ Простий та зручний інтерфейс', '✅ Зберігання в localStorage', '✅ Фільтр по улюблених', '✅ Статистика прогресу', '✅ Фото до вправ', '✅ Щоденний план тренувань'].map(f => (
            <span key={f} style={{ color: 'var(--color-muted)', fontSize: '0.88rem' }}>{f}</span>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Home;
