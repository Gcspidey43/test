import { motion } from "framer-motion";

const AnimatedBackground = () => {
  const particles = Array.from({ length: 8 }, (_, i) => i);
  const orbs = Array.from({ length: 3 }, (_, i) => i);
  const geometricShapes = Array.from({ length: 4 }, (_, i) => i);

  return (
    <div className="fixed inset-0 -z-10 gradient-mesh overflow-hidden">
      {/* Enhanced Floating Particles */}
      {particles.map((particle, index) => (
        <motion.div
          key={`particle-${particle}`}
          className="particle"
          style={{
            width: `${4 + (index % 3) * 2}px`,
            height: `${4 + (index % 3) * 2}px`,
            top: `${10 + (index * 12) % 80}%`,
            left: `${5 + (index * 15) % 90}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, index % 2 === 0 ? 20 : -20, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12 + index * 3,
            repeat: Infinity,
            delay: index * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating Orbs */}
      {orbs.map((orb, index) => (
        <motion.div
          key={`orb-${orb}`}
          className="floating-orb"
          style={{
            width: `${80 + index * 40}px`,
            height: `${80 + index * 40}px`,
            top: `${20 + index * 25}%`,
            left: `${15 + index * 30}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, index % 2 === 0 ? 30 : -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18 + index * 4,
            repeat: Infinity,
            delay: index * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Enhanced Geometric Shapes */}
      {geometricShapes.map((shape, index) => (
        <motion.div
          key={`shape-${shape}`}
          className={`geometric-shape ${
            index === 0 ? "w-32 h-32 rounded-full" :
            index === 1 ? "w-24 h-24 rounded-xl" :
            index === 2 ? "w-20 h-20 rounded-lg animate-morph" :
            "w-16 h-16 rounded-md"
          }`}
          style={{
            top: index === 0 ? "15%" : index === 1 ? "65%" : index === 2 ? "25%" : "75%",
            right: index === 0 ? "8%" : index === 2 ? "12%" : undefined,
            left: index === 1 ? "10%" : index === 3 ? "5%" : undefined,
          }}
          animate={
            index === 0 ? {
              y: [0, -25, 0],
              rotate: [0, 10, 0],
              scale: [1, 1.05, 1],
            } : index === 1 ? {
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            } : index === 2 ? {
              y: [0, -20, 0],
              x: [0, 15, 0],
              rotate: [0, -10, 0],
            } : {
              rotate: [0, -360],
              y: [0, -15, 0],
            }
          }
          transition={
            index === 0 ? {
              duration: 18,
              repeat: Infinity,
              delay: 2,
              ease: "easeInOut",
            } : index === 1 ? {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            } : index === 2 ? {
              duration: 22,
              repeat: Infinity,
              delay: 5,
              ease: "easeInOut",
            } : {
              duration: 25,
              repeat: Infinity,
              delay: 3,
              ease: "linear",
            }
          }
        />
      ))}

      {/* Additional Floating Elements */}
      <motion.div
        className="absolute w-2 h-2 bg-emerald-400 rounded-full opacity-60"
        style={{ top: "30%", right: "25%" }}
        animate={{
          y: [0, -20, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-emerald-300 rounded-full opacity-40"
        style={{ bottom: "20%", left: "70%" }}
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 4,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
