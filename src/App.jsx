import { useState } from 'react';
import LandingScreen from './components/LandingScreen';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import './App.css';

function Watermark() {
  return (
    <div className="watermark" aria-hidden="true">
      DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING
    </div>
  );
}

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing', 'home', 'quiz', 'result'
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [quizResult, setQuizResult] = useState(null);

  const handleStartQuiz = () => {
    setCurrentScreen('home');
  };

  const handleThemeSelect = (themeCode) => {
    setSelectedTheme(themeCode);
    setCurrentScreen('quiz');
    setQuizResult(null);
  };

  const handleQuizComplete = (score, totalQuestions) => {
    setQuizResult({ score, totalQuestions });
    setCurrentScreen('result');
  };

  const handleRestart = () => {
    setCurrentScreen('quiz');
    setQuizResult(null);
  };

  const handleBackToThemes = () => {
    setCurrentScreen('home');
    setSelectedTheme(null);
    setQuizResult(null);
  };

  return (
    <div className={`app ${currentScreen === 'landing' ? 'landing-active' : ''}`}>
      {currentScreen !== 'landing' && <Watermark />}
      {currentScreen === 'landing' && (
        <LandingScreen onStartQuiz={handleStartQuiz} />
      )}
      {currentScreen === 'home' && (
        <HomeScreen onSelectTheme={handleThemeSelect} />
      )}
      {currentScreen === 'quiz' && selectedTheme && (
        <QuizScreen
          themeCode={selectedTheme}
          onComplete={handleQuizComplete}
        />
      )}
      {currentScreen === 'result' && quizResult && selectedTheme && (
        <ResultScreen
          score={quizResult.score}
          totalQuestions={quizResult.totalQuestions}
          themeCode={selectedTheme}
          onRestart={handleRestart}
          onBackToThemes={handleBackToThemes}
        />
      )}
    </div>
  );
}

export default App;
