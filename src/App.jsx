import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { BuilderPage } from './pages/BuilderPage.jsx';
import { useTheme } from './hooks/useTheme.js';

export default function App() {
  const [theme, toggleTheme] = useTheme();

  const goBuilder = () => {
    document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slateNight text-white">
      <Navbar onStart={goBuilder} theme={theme} onToggleTheme={toggleTheme} />
      <AnimatePresence>
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <LandingPage onStart={goBuilder} />
          <BuilderPage />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
