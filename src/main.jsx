import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import ErrorBoundary from "./components/ErrorBoundary";
import AlertsProvider from "./context/AlertsProvider";
import SimulationProvider from "./context/SimulationProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <SimulationProvider>
          <AlertsProvider>
            <App />
          </AlertsProvider>
        </SimulationProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);