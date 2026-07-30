// src/App.jsx

import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import DashboardHome from "./pages/DashboardHome";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import Replay from "./pages/Replay";
import NotFound from "./pages/NotFound";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Home />} />

      {/* Dashboard Layout */}
      <Route element={<DashboardLayout />}>

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<DashboardHome />}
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