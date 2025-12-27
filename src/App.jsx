import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AllZones from './pages/AllZones';
import EventAreas from './pages/EventAreas';
import Notifications from './pages/Notifications';
import Insights from './pages/Insights';
import TrafficParking from './pages/TrafficParking';
import Personnel from './pages/Personnel';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/zones" element={<AllZones />} />
          <Route path="/events" element={<EventAreas />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/traffic" element={<TrafficParking />} />
          <Route path="/personnel" element={<Personnel />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
