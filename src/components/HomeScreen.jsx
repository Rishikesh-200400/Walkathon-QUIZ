import { motion } from 'framer-motion';
import './HomeScreen.css';

const themes = [
  {
    code: 'MH',
    title: 'Mental Health',
    malayalamTitle: 'മാനസികാരോഗ്യം',
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    code: 'RS',
    title: 'Road Safety',
    malayalamTitle: 'റോഡ് സുരക്ഷ',
    icon: '🚦',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    code: 'DA',
    title: 'Drug Abuse Awareness',
    malayalamTitle: 'മയക്കുമരുന്ന് അവബോധം',
    icon: '🚫',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  }
];

function HomeScreen({ onSelectTheme }) {
  return (
    <div className="home-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="home-header"
      >
        <h1 className="app-title">
          <span className="title-gradient">WALKATHON</span> 2026
        </h1>
        <p className="app-subtitle">STRIDES FOR LIFE</p>
        <p className="app-subtitle-malayalam">അവബോധം വർദ്ധിപ്പിക്കാനുള്ള ക്വിസ്</p>
      </motion.div>

      <div className="themes-container">
        {themes.map((theme, index) => (
          <motion.div
            key={theme.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="theme-card"
            style={{ background: theme.gradient }}
            onClick={() => onSelectTheme(theme.code)}
          >
            <div className="theme-icon">{theme.icon}</div>
            <h2 className="theme-title">{theme.title}</h2>
            <p className="theme-title-malayalam">{theme.malayalamTitle}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default HomeScreen;
