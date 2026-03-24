import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRandomQuestions } from '../data/questions';
import './QuizScreen.css';

const themeNames = {
  MH: { en: 'Mental Health', ml: 'മാനസികാരോഗ്യം' },
  RS: { en: 'Road Safety', ml: 'റോഡ് സുരക്ഷ' },
  DA: { en: 'Drug Abuse Awareness', ml: 'മയക്കുമരുന്ന് അവബോധം' }
};

function QuizScreen({ themeCode, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const randomQuestions = getRandomQuestions(themeCode);
    setQuestions(randomQuestions);
  }, [themeCode]);

  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = (optionIndex) => {
    if (showFeedback) return;
    
    setSelectedAnswer(optionIndex);
    setShowFeedback(true);

    const correctIndex = currentQuestion.correct;
    const isCorrect = optionIndex === correctIndex;
    
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    setAnswers([...answers, { questionIndex: currentIndex, selected: optionIndex, correct: correctIndex, isCorrect }]);

    // Move to next question after delay
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        // Quiz completed
        onComplete(newScore, questions.length);
      }
    }, 2000);
  };

  if (!currentQuestion) {
    return <div className="loading">Loading questions...</div>;
  }

  // Get correct answer index (already updated after shuffling)
  const correctAnswerIndex = currentQuestion.correct;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <div className="quiz-theme">
          <span className="theme-badge">{themeNames[themeCode]?.ml}</span>
        </div>
        <div className="quiz-progress">
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="progress-text">
            {currentIndex + 1} / {questions.length}
          </p>
        </div>
      </div>

      <div className="quiz-content">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="question-container"
        >
          <h2 className="question-text">{currentQuestion.question}</h2>
        </motion.div>

        <div className="options-container">
          <AnimatePresence mode="wait">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === correctAnswerIndex;
              const showCorrect = showFeedback && isCorrect;
              const showWrong = showFeedback && isSelected && !isCorrect;

              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    scale: showWrong ? [1, 1.05, 1] : 1,
                    x: showWrong ? [0, -10, 10, -10, 10, 0] : 0
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    duration: 0.3,
                    delay: index * 0.05,
                    x: showWrong ? { duration: 0.5 } : undefined
                  }}
                  className={`option-button ${
                    showCorrect ? 'correct' : ''
                  } ${showWrong ? 'wrong' : ''} ${
                    isSelected ? 'selected' : ''
                  }`}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="option-text">{option}</span>
                  {showCorrect && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4 }}
                      className="feedback-icon"
                    >
                      ✓
                    </motion.span>
                  )}
                  {showWrong && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4 }}
                      className="feedback-icon wrong-icon"
                    >
                      ✗
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default QuizScreen;
