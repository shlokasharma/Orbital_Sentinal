// src/constants/replayData.js

const replayData = [
  {
    id: 1,
    time: "00:00",
    title: "Mission Started",
    severity: "info",
    threatLevel: 0,
    satellite: "All Satellites",
    description: "Mission Control initialized. All satellite systems are operational.",
    recommendation: "Continue normal monitoring.",
    safetyScore: 100,
    aiStatus: "Monitoring",
  },

  {
    id: 2,
    time: "00:15",
    title: "Solar Storm Detected",
    severity: "critical",
    threatLevel: 85,
    satellite: "SAT-07",
    description:
      "A Coronal Mass Ejection (CME) has been detected heading toward Earth.",
    recommendation: "Activate radiation shielding protocols.",
    safetyScore: 76,
    aiStatus: "Threat Analysis",
  },

  {
    id: 3,
    time: "00:30",
    title: "Radiation Spike",
    severity: "warning",
    threatLevel: 72,
    satellite: "SAT-07",
    description:
      "Radiation levels have increased significantly around low Earth orbit.",
    recommendation: "Reduce non-essential satellite operations.",
    safetyScore: 68,
    aiStatus: "Evaluating",
  },

  {
    id: 4,
    time: "00:45",
    title: "Communication Delay",
    severity: "warning",
    threatLevel: 65,
    satellite: "SAT-04",
    description:
      "Signal latency increased due to ionospheric interference.",
    recommendation: "Switch to backup communication channel.",
    safetyScore: 63,
    aiStatus: "Communication Recovery",
  },

  {
    id: 5,
    time: "01:00",
    title: "GPS Degradation",
    severity: "critical",
    threatLevel: 92,
    satellite: "GPS Constellation",
    description:
      "GPS accuracy has degraded because of geomagnetic disturbances.",
    recommendation:
      "Enable alternate navigation systems for critical services.",
    safetyScore: 51,
    aiStatus: "Emergency Response",
  },

  {
    id: 6,
    time: "01:20",
    title: "Recovery Initiated",
    severity: "success",
    threatLevel: 25,
    satellite: "All Satellites",
    description:
      "Solar activity is decreasing. Satellite systems are recovering.",
    recommendation: "Resume normal mission operations.",
    safetyScore: 91,
    aiStatus: "Stable",
  },
];

export default replayData;