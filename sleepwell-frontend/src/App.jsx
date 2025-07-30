import './styles.css';
import SleepJournalForm from './components/SleepJournalForm';
import TrendDashboard from "./components/TrendDashboard";
import ContentHub from './pages/ContentHub';
import GamificationPanel from "./components/GamificationPanel";
import Journal from './pages/Journal';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import { AnimatePresence } from 'framer-motion';

// Wrapper to allow AnimatePresence to access location
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Journal />} />
        <Route path="/learn" element={<ContentHub />} />
        <Route path="/streaks" element={<GamificationPanel />} />
        <Route path="/visualize" element={<TrendDashboard />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
};

export default App;
