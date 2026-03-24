import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import './ResultScreen.css';

const themeNames = {
  MH: { en: 'Mental Health', ml: 'മാനസികാരോഗ്യം' },
  RS: { en: 'Road Safety', ml: 'റോഡ് സുരക്ഷ' },
  DA: { en: 'Drug Abuse Awareness', ml: 'മയക്കുമരുന്ന് അവബോധം' }
};

// Confetti component for celebration
const Confetti = () => {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7'];
  const height = typeof window !== 'undefined' ? window.innerHeight : 800;
  
  return (
    <div className="confetti-container">
      {Array.from({ length: 50 }).map((_, i) => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomLeft = Math.random() * 100;
        const randomX = (Math.random() - 0.5) * 200;
        const randomRotate = Math.random() * 360;
        const randomDuration = Math.random() * 2 + 2;
        const randomDelay = Math.random() * 0.5;
        
        return (
          <motion.div
            key={i}
            className="confetti-piece"
            style={{
              backgroundColor: randomColor,
              left: `${randomLeft}%`,
            }}
            initial={{
              y: -100,
              x: 0,
              rotate: 0,
              opacity: 1,
            }}
            animate={{
              y: height + 100,
              x: randomX,
              rotate: randomRotate,
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              ease: 'easeOut',
            }}
          />
        );
      })}
    </div>
  );
};

// Sparkle component
const Sparkle = ({ delay = 0 }) => (
  <motion.span
    className="sparkle"
    initial={{ scale: 0, opacity: 0 }}
    animate={{
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 1.5,
      delay,
      repeat: Infinity,
      repeatDelay: 2,
    }}
  >
    ✨
  </motion.span>
);

function ResultScreen({ score, totalQuestions, themeCode, onRestart, onBackToThemes }) {
  const [displayScore, setDisplayScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const percentage = Math.round((score / totalQuestions) * 100);
  
  // Animate score counting
  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const increment = score / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(score, Math.round(increment * step));
      setDisplayScore(current);
      
      if (step >= steps) {
        clearInterval(timer);
        setDisplayScore(score);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  // Show confetti for excellent scores
  useEffect(() => {
    if (score === 15 || score >= 13) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [score]);
  
  let resultData;
  if (score === 15) {
    resultData = {
      emoji: '🎉',
      title: 'Excellent',
      message: 'Perfect score! You are amazing!',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
    };
  } else if (score >= 11) {
    resultData = {
      emoji: '👏',
      title: 'Good',
      message: 'Well done! Keep learning!',
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    };
  } else {
    resultData = {
      emoji: '🙂',
      title: 'Better luck next time',
      message: 'Keep practicing! You can do better!',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)'
    };
  }

  return (
    <div className="result-screen">
      {showConfetti && <Confetti />}
      
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          rotate: 0
        }}
        transition={{ 
          duration: 0.8,
          type: 'spring',
          stiffness: 100,
          damping: 15
        }}
        className="result-container"
        style={{ background: resultData.gradient }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ 
            scale: [0, 1.3, 1],
            rotate: [0, 360],
          }}
          transition={{ 
            duration: 1,
            delay: 0.3,
            type: 'spring',
            stiffness: 200
          }}
          className="result-emoji"
        >
          <motion.span
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              ease: 'easeInOut',
            }}
            style={{ display: 'inline-block' }}
          >
            {resultData.emoji}
          </motion.span>
          {(score === 15 || score >= 13) && (
            <>
              <Sparkle delay={0} />
              <Sparkle delay={0.3} />
              <Sparkle delay={0.6} />
            </>
          )}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            scale: 1
          }}
          transition={{ 
            duration: 0.6, 
            delay: 0.5,
            type: 'spring',
            stiffness: 100
          }}
          className="result-title"
        >
          {resultData.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotate: 0
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.6,
            type: 'spring',
            stiffness: 150
          }}
          className="score-circle"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                '0 10px 30px rgba(0, 0, 0, 0.2)',
                '0 15px 40px rgba(102, 126, 234, 0.4)',
                '0 10px 30px rgba(0, 0, 0, 0.2)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="score-circle-inner"
          >
            <div className="score-inner">
              <motion.div 
                className="score-number"
                key={displayScore}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, type: 'spring' }}
              >
                {displayScore}
              </motion.div>
              <div className="score-total">/ {totalQuestions}</div>
            </div>
            <motion.div 
              className="score-percentage"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              {percentage}%
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.1, type: 'spring' }}
          className="result-message"
        >
          {resultData.message}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.2, type: 'spring' }}
          className="result-message-malayalam"
        >
          {resultData.malayalamMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3, type: 'spring', stiffness: 100 }}
          className="result-actions"
        >
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.4, type: 'spring' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            className="action-button restart-button"
            onClick={onRestart}
          >
            🔄 Restart Quiz
          </motion.button>
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.5, type: 'spring' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
            className="action-button back-button"
            onClick={onBackToThemes}
          >
            🏠 Back to Themes
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="result-theme"
        >
          <span className="theme-label">Theme:</span>
          <motion.span 
            className="theme-name"
            animate={{
              color: ['#667eea', '#764ba2', '#667eea'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {themeNames[themeCode]?.ml}
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default ResultScreen;
