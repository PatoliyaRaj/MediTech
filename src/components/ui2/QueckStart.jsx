import React, { useEffect, useState } from 'react';

export  function HeroWelcomeCard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    "Stay curious, keep learning 🧠",
    "One step at a time, you're getting there 🚶‍♂️",
    "Excellence is not an act, but a habit 💡",
    "Small progress is still progress 📈",
    "Believe you can, and you're halfway there ✨",
  ];

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    const quoteInterval = setInterval(() => setQuoteIndex((i) => (i + 1) % quotes.length), 8000);

    return () => {
      clearInterval(interval);
      clearInterval(quoteInterval);
    };
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedDate = currentTime.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={styles.wrapper}>
      <div style={styles.overlay}>
        <h1 style={styles.greeting}>Welcome back, Dr. Ayesha 👋</h1>
        <p style={styles.date}>{formattedDate} • {formattedTime}</p>
        <p style={styles.quote}>{quotes[quoteIndex]}</p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: '100%',
    padding: '2rem',
    borderRadius: '1rem',
    marginBottom: '2rem',
    background: 'linear-gradient(-45deg, #a78bfa, #60a5fa, #34d399, #facc15)',
    backgroundSize: '400% 400%',
    animation: 'gradientBG 15s ease infinite',
    color: '#ffffff',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  },
  overlay: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
  },
  greeting: {
    fontSize: '2rem',
    marginBottom: '0.5rem',
  },
  date: {
    fontSize: '1rem',
    marginBottom: '1rem',
    opacity: 0.85,
  },
  quote: {
    fontSize: '1.1rem',
    fontStyle: 'italic',
    opacity: 0.95,
    transition: 'opacity 0.5s ease',
  },
};

// Inject keyframes for animation using JS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes gradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
`;
document.head.appendChild(styleSheet);
