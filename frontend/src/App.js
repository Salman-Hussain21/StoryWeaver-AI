import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import History from './pages/History';
import StoryView from './pages/StoryView';
import './styles/index.css';

function App() {
  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh' }}>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/story/:id" element={<StoryView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;