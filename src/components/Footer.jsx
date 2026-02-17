import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-6 bg-black text-center">
      <div className="flex justify-center gap-6">
        <motion.a
          href="https://github.com/sarusondj-lab"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-gray-400 hover:text-green-400 transition text-2xl"
        >
          <FaGithub />
        </motion.a>
        <motion.a
          href="https://linkedin.com/in/YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-gray-400 hover:text-green-400 transition text-2xl"
        >
          <FaLinkedin />
        </motion.a>
        <motion.a
          href="https://instagram.com/sarv.codes"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-gray-400 hover:text-green-400 transition text-2xl"
        >
          <FaInstagram />
        </motion.a>
      </div>
      <p className="text-sm mt-4 text-white">© 2026 MARK HENRY</p>
    </footer>
  );
};

export default Footer;