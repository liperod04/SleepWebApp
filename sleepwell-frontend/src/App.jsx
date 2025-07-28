
import './styles.css'
import SleepJournalForm from './components/SleepJournalForm'; 
import TrendDashboard from "./components/TrendDashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ContentHub from './pages/ContentHub';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TrendDashboard />} /> {/* or whatever your homepage is */}
        <Route path="/contenthub" element={<ContentHub />} />
      </Routes>
    </Router>
  );
};

export default App;