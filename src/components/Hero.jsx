import { motion } from "framer-motion";
import heroImg from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
            React Developer
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            React.js Developer Portfolio
          </h1>

          <p className="text-gray-400 mt-6 max-w-lg">
            Building modern scalable applications with clean UI and smooth animations.
          </p>

          <a
            href="#contact"
            className="inline-block mt-8 bg-white text-black px-6 py-3 rounded-full hover:scale-105 transition duration-300"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* RIGHT IMAGE WITH ANIMATED BORDER */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="animated-border max-w-sm md:max-w-md">
            <div className="animated-border-inner">
              <img
                src={heroImg}
                alt="Hero"
                className="rounded-[20px] w-full"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
