import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="min-h-screen py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        <motion.p
          className="text-gray-400 text-lg text-center max-wabout-me max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          I’m a passionate frontend developer who loves building modern, animated,
          and responsive web applications using React and Tailwind CSS.
        </motion.p>
        <div className="mt-12 flex justify-center">
          {/* Add content here if needed */}
        </div>
      </div>
    </section>
  );
};

export default About;