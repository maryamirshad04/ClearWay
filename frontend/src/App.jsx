import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SmogDensityMap from './pages/SmogDensityMap';
import CurrentJourney from './pages/CurrentJourney';

function App() {
  return (
    <Router>
      <Routes>
         <Route path="/" element={<CurrentJourney />} />
        <Route path="/page1" element={<SmogDensityMap />} />

       
      </Routes>
    </Router>
  );
}

export default App;
