import React from 'react';
import './App.css';
import Sidebar from './Sidebar';
import Booking from './Booking';

function App() {
  return (
    <div className="App d-flex">
      <Sidebar />
      <Booking />
    </div>
  );
}

export default App;
