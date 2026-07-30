import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SpaceScene from "./SpaceScene";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center px-10 lg:px-20 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="absolute right-20 top-40 w-[400px] h-[400px] bg-purple-600/10 blur-[180px] rounded-full" />

      <div className="grid lg:grid-cols-2 grid-cols-1 items-center w-full gap-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="text-7xl lg:text-8xl font-black leading-none">

            <span className="text-cyan-400 drop-shadow-[0_0_30px_rgba(6,182,212,.8)]">
              ORBITAL
            </span>

            <br />

            <span className="text-purple-500 drop-shadow-[0_0_30px_rgba(168,85,247,.8)]">
              SENTINEL
            </span>

          </h1>

          <h2 className="mt-8 text-3xl font-semibold text-slate-200">
            AI Powered Space Infrastructure Defense
          </h2>

          <p className="mt-6 text-slate-400 text-xl leading-9 max-w-xl">
            Monitor satellites in real time.
            <br />
            Predict orbital threats.
            <br />
            Simulate cascading failures.
            <br />
            Protect Earth's critical infrastructure using
            Digital Twin Intelligence.
          </p>

          <div className="flex gap-6 mt-10">

            <button
              onClick={() => navigate("/dashboard")}
              className="
              px-8
              py-4
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-purple-600
              hover:scale-105
              transition
              shadow-[0_0_40px_rgba(139,92,246,.6)]
              "
            >
              🚀 Launch Mission
            </button>

            <button
              className="
              px-8
              py-4
              rounded-full
              border
              border-cyan-400
              hover:bg-cyan-500/10
              transition
              "
            >
              Learn More
            </button>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

            <div>
              <h2 className="text-3xl font-bold text-cyan-400">
                6000+
              </h2>
              <p className="text-slate-400">
                Satellites
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-purple-400">
                99.8%
              </h2>
              <p className="text-slate-400">
                AI Accuracy
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-cyan-400">
                24/7
              </h2>
              <p className="text-slate-400">
                Monitoring
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-purple-400">
                AI
              </h2>
              <p className="text-slate-400">
                Decision Engine
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative h-[650px]"
        >

          <div className="absolute inset-0 rounded-full bg-cyan-500/5 blur-[120px]" />

          <SpaceScene />

        </motion.div>

      </div>

    </section>
  );
}