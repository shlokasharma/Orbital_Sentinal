import { motion } from "framer-motion";

export default function FloatingParticles() {

  const particles = [...Array(30)];

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">

      {particles.map((_, index) => (

        <motion.div
          key={index}

          className="absolute w-2 h-2 rounded-full bg-cyan-300"

          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.2,
          }}

          animate={{
            y: [null, -80],
            opacity: [0.2, 0.8, 0.2],
          }}

          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />

      ))}

    </div>
  );
}