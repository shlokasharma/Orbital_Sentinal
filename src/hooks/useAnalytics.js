// src/hooks/useAnalytics.js

import { useMemo, useState } from "react";

import {
  summaryCards,
  threatTrend,
  satelliteHealth,
  missionRisk,
  alertFrequency,
  solarActivity,
} from "../constants/analyticsData";

export default function useAnalytics() {
  const [timeRange, setTimeRange] = useState("7D");

  const analytics = useMemo(() => {
    return {
      summaryCards,
      threatTrend,
      satelliteHealth,
      missionRisk,
      alertFrequency,
      solarActivity,
    };
  }, [timeRange]);

  return {
    timeRange,
    setTimeRange,

    summaryCards: analytics.summaryCards,
    threatTrend: analytics.threatTrend,
    satelliteHealth: analytics.satelliteHealth,
    missionRisk: analytics.missionRisk,
    alertFrequency: analytics.alertFrequency,
    solarActivity: analytics.solarActivity,
  };
}