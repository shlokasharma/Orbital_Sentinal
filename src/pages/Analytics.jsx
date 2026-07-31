// src/pages/Analytics.jsx

import { motion } from "framer-motion";

import useAnalytics from "../hooks/useAnalytics";

import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import AnalyticsCards from "../components/analytics/AnalyticsCards";
import AnalyticsCharts from "../components/analytics/AnalyticsCharts";

export default function Analytics() {

  const {
    summaryCards,
    threatTrend,
    satelliteHealth,
    missionRisk,
    alertFrequency,
    solarActivity,

    loading,
    error,

  } = useAnalytics();

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      <div className="max-w-7xl mx-auto p-6 space-y-8">

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-12"
          >
            <div className="text-center">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400"></div>
              <p className="text-slate-400">Loading analytics data...</p>
            </div>
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-red-500/40 bg-red-900/20 p-6 text-center"
          >
            <p className="text-lg font-semibold text-red-400">
              Failed to load analytics data
            </p>
            <p className="mt-2 text-sm text-slate-300">
              {error.message || "An unexpected error occurred"}
            </p>
          </motion.div>
        )}

        {/* Content (shown when not loading) */}
        {!loading && (
          <>

        {/* Header */}

        <AnalyticsHeader />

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

        </>
        )}

      </div>

    </div>
  );
}