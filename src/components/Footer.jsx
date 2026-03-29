import { useState, useEffect } from 'react';

function Footer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="footer">
      FitTrack © {time.getFullYear()} | Поточний час: {time.toLocaleString('uk-UA')}
    </footer>
  );
}
export default Footer;
