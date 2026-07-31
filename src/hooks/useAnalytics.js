// src/hooks/useAnalytics.js

import { useEffect, useMemo, useState } from "react";

import {
  summaryCards as mockSummaryCards,
  threatTrend,
  satelliteHealth as mockSatelliteHealth,
  missionRisk as mockMissionRisk,
  alertFrequency,
  solarActivity,
} from "../constants/analyticsData";

import { getSatelliteStats, getSatelliteHealthTop, getRiskDistribution } from "../lib/api";
import useAlerts from "./useAlerts";

/**
 * Analytics dashboard data.
 *
 * LIVE DATA (connected to real backend):
 *  - summaryCards[2] "Active Satellites" (from /satellites/stats)
 *  - summaryCards[3] "Alerts Today" (from AlertsProvider in-session state)
 *  - satelliteHealth bar chart (from /satellites/health-top?limit=5)
 *  - missionRisk pie chart (from /satellites/risk-distribution)
 *
 * MOCK DATA (placeholders awaiting historical time-series tables):
 *  - summaryCards[0] "Mission Safety" / [1] "Threat Index" (composite mission scores)
 *  - threatTrend 7-day line chart (requires event history + time buckets)
 *  - alertFrequency hourly line chart (requires event history + time buckets)
 *  - solarActivity 7-day line chart (requires external sensor feed or history table)
 */
export default function useAnalytics() {
  const { alerts } = useAlerts();

  const [satStats, setSatStats] = useState(null);
  const [healthTop, setHealthTop] = useState(null);
  const [riskDist, setRiskDist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    Promise.all([
      getSatelliteStats({ signal: controller.signal }),
      getSatelliteHealthTop({ limit: 5, signal: controller.signal }),
      getRiskDistribution({ signal: controller.signal }),
    ])
      .then(([stats, health, risk]) => {
        if (!controller.signal.aborted) {
          setSatStats(stats);
          setHealthTop(health);
          setRiskDist(risk);
        }
      })
      .catch((err) => {
        if (err.name === "CanceledError" || err.code === "ERR_CANCELED") return;
        if (!controller.signal.aborted) setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const analytics = useMemo(() => {
    // Build summary cards: merge real satellite/alert counts with mock mission scores.
    const cards = [...mockSummaryCards];

    // Card 2: "Active Satellites" — use real count if available, else fall back to mock.
    if (satStats) {
      cards[2] = {
        ...cards[2],
        value: String(satStats.healthy),
        change: "+0", // No trend data yet (would require historical snapshots).
        trend: "up",
      };
    }

    // Card 3: "Alerts Today" — use in-session alert count (live but session-scoped).
    cards[3] = {
      ...cards[3],
      value: String(alerts.length),
      change: "+0",
      trend: alerts.length > 10 ? "up" : "down",
    };

    return {
      summaryCards: cards,
      threatTrend, // MOCK: requires event history
      satelliteHealth: healthTop ?? mockSatelliteHealth, // REAL if available
      missionRisk: riskDist ?? mockMissionRisk, // REAL if available
      alertFrequency, // MOCK: requires event history
      solarActivity, // MOCK: requires sensor feed or history
    };
  }, [satStats, healthTop, riskDist, alerts.length]);

  return {
    summaryCards: analytics.summaryCards,
    threatTrend: analytics.threatTrend,
    satelliteHealth: analytics.satelliteHealth,
    missionRisk: analytics.missionRisk,
    alertFrequency: analytics.alertFrequency,
    solarActivity: analytics.solarActivity,

    loading,
    error,
  };
}