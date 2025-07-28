
import './styles.css'
import SleepJournalForm from './components/SleepJournalForm'; 
import TrendDashboard from "./components/TrendDashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ContentHub from './pages/ContentHub';
import GamificationPanel from "./components/GamificationPanel";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SleepJournalForm />} /> 
        <Route path="/learn" element={<ContentHub />} />
        <Route path="/gamify" element={<GamificationPanel />} />
        <Route path="/visualize" element={<TrendDashboard />} />
        
      </Routes>
    </Router>
  );
};

export default App;