import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import TechStack from "../components/TechStack";
import Footer from "../components/Footer";

import StarBackground from "../components/StarBackground";
import GradientOverlay from "../components/GradientOverlay";
import FloatingParticles from "../components/FloatingParticles";

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">

      <GradientOverlay />

      <StarBackground />

      <FloatingParticles />

      <Navbar />

      <Hero />

      <Features />

      <TechStack />

      <Footer />

    </div>
  );
}