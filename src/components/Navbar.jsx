import { motion } from "framer-motion";
import AlertBell from "./alerts/AlertBell";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/40 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <h1 className="text-4xl font-black tracking-widest">

          <span className="text-cyan-400 drop-shadow-[0_0_20px_#06B6D4]">
            ORBITAL
          </span>

          <span className="text-purple-500 drop-shadow-[0_0_20px_#8B5CF6]">
            {" "}
            SENTINEL
          </span>

        </h1>

        {/* Navigation + Notification */}
        <div className="flex items-center gap-8">

          <div className="flex gap-10 text-lg">

            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Home
            </a>

            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Features
            </a>

            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Technology
            </a>

            <a href="#" className="hover:text-cyan-400 transition duration-300">
              About
            </a>

          </div>

          {/* Notification System — Module 10 */}
          <AlertBell />

        </div>

      </div>
    </motion.nav>
  );
}