import { motion } from "framer-motion";

const FloatingGradient = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -80, 80, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[600px] h-[600px] bg-green-500/20 blur-[150px] rounded-full top-[-200px] left-[-200px]"
      />

      <motion.div
        animate={{
          x: [0, -120, 120, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[500px] h-[500px] bg-green-400/20 blur-[150px] rounded-full bottom-[-200px] right-[-200px]"
      />
    </div>
  );
};

export default FloatingGradient;
