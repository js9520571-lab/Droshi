import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        {/* Add more routes here */}
      </Routes>
    </Router>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>Droshi - Drop Shipping Platform</h1>
      <p>Welcome to the merchant dashboard. More features coming soon!</p>
    </div>
  );
}

export default App;