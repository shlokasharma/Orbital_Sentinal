// src/App.jsx

import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import DashboardHome from "./pages/DashboardHome";
import SatellitesList from "./pages/SatellitesList";
import Simulation from "./pages/Simulation";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import Replay from "./pages/Replay";
import NotFound from "./pages/NotFound";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <Routes>
      {/* Root redirects straight to the dashboard (the app's real entry point).
          The old landing page (pages/Home.jsx / pages/Landing.jsx) is kept in the
          repo for future use but is no longer wired as the default route. */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Dashboard Layout */}
      <Route element={<DashboardLayout />}>

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<DashboardHome />}
        />

        {/* Satellites */}
        <Route
          path="/satellites"
          element={<SatellitesList />}
        />

        {/* Simulation */}
        <Route
          path="/simulation"
          element={<Simulation />}
        />

        {/* Alerts */}
        <Route
          path="/alerts"
          element={<Alerts />}
        />

        {/* Analytics */}
        <Route
          path="/analytics"
          element={<Analytics />}
        />

        {/* Replay */}
        <Route
          path="/replay"
          element={<Replay />}
        />

      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;