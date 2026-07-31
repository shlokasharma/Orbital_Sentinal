// src/components/analytics/AnalyticsCharts.jsx

import ThreatChart from "./ThreatChart";
import RiskChart from "./RiskChart";
import HealthChart from "./HealthChart";
import AlertChart from "./AlertChart";
import SolarChart from "./SolarChart";

export default function AnalyticsCharts({
  threatTrend,
  missionRisk,
  satelliteHealth,
  alertFrequency,
  solarActivity,
}) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

      {/* Threat Trend */}
      <ThreatChart data={threatTrend} />

      {/* Risk Distribution */}
      <RiskChart data={missionRisk} />

      {/* Satellite Health */}
      <HealthChart data={satelliteHealth} />

      {/* Alert Frequency */}
      <AlertChart data={alertFrequency} />

      {/* Solar Activity */}
      <div className="xl:col-span-2">
        <SolarChart data={solarActivity} />
      </div>

    </div>
  );
}