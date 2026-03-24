import { motion } from 'framer-motion';
import './LandingScreen.css';

function LandingScreen({ onStartQuiz }) {
  return (
    <div className="landing-screen">
      <div className="landing-container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="landing-header"
        >
          <h1 className="college-name">
            <span className="college-line">PROVIDENCE COLLEGE OF</span>
            <span className="college-line">ENGINEERING</span>
          </h1>
          <div className="header-divider"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="landing-content"
        >
          <h2 className="event-title">
            <span className="title-gradient">WALKATHON</span>
          </h2>
          <h3 className="event-year">2026</h3>
          <p className="event-slogan">STRIDES FOR LIFE</p>
          <p className="event-date">31<sup>ST</sup> JAN 2026</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="landing-actions"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="start-quiz-button"
            onClick={onStartQuiz}
          >
            <span>START QUIZ</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M10 8L14 12L10 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          <p className="action-subtitle">
            TEST YOUR AWARENESS & MAKE A<br className="mobile-break" /> DIFFERENCE
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="landing-footer"
        >
          <p className="developed-by">DEVELOPED BY</p>
          <p className="department-name">
            DEPARTMENT OF COMPUTER SCIENCE AND<br className="mobile-break" /> ENGINEERING
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default LandingScreen;
