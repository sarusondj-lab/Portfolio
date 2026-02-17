import { motion } from "framer-motion";

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript (ES6+)", level: 95 },
  { name: "Tailwind CSS", level: 92 },
  { name: "HTML5 & Semantic Markup", level: 98 },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-grid relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-cardBg p-6 rounded-2xl backdrop-blur-md border border-primary/10 shadow-lg hover:shadow-green-500/10 transition"
            >
              <div className="flex justify-between mb-3">
                <span className="font-medium">{skill.name}</span>
                <span className="text-primary font-semibold">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-primary h-2 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Floating green glow */}
      <div className="absolute -z-10 top-10 left-10 w-72 h-72 bg-green-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -z-10 bottom-10 right-10 w-72 h-72 bg-green-500/20 blur-3xl rounded-full"></div>
    </section>
  );
};

export default Skills;