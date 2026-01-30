import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import WeeklyLogs from './pages/WeeklyLogs';
import SupervisorLogs from './pages/SupervisorLogs';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/weekly" element={<WeeklyLogs />} />
                    <Route path="/supervisor" element={<SupervisorLogs />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
