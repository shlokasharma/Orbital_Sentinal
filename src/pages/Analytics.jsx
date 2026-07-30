// src/pages/Analytics.jsx

import { motion } from "framer-motion";

import useAnalytics from "../hooks/useAnalytics";

import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import AnalyticsCards from "../components/analytics/AnalyticsCards";
import AnalyticsCharts from "../components/analytics/AnalyticsCharts";

export default function Analytics() {

  const {
    timeRange,
    setTimeRange,

    summaryCards,
    threatTrend,
    satelliteHealth,
    missionRisk,
    alertFrequency,
    solarActivity,

  } = useAnalytics();

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      <div className="max-w-7xl mx-auto p-6 space-y-8">

        {/* Header */}

        <AnalyticsHeader
          timeRange={timeRange}
          setTimeRange={setTimeRange}
        />

        {/* KPI Cards */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .15 }}
        >

          <AnalyticsCards
            cards={summaryCards}
          />

        </motion.div>

        {/* Charts */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .25 }}
        >

          <AnalyticsCharts
            threatTrend={threatTrend}
            missionRisk={missionRisk}
            satelliteHealth={satelliteHealth}
            alertFrequency={alertFrequency}
            solarActivity={solarActivity}
          />

        </motion.div>

      </div>

    </div>
  );
}