import React from 'react';
import './App.css';
import Sidebar from './Sidebar';
import Booking from './Booking';
import Doctors from './Doctors';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App d-flex">
        <Sidebar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Booking />} />
            <Route path="/doctors" element={<Doctors />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
