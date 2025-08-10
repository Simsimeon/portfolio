import "../css/hero.css";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { motion } from "framer-motion";
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};
const staggerContiner = {
  animate: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};
const Hero = () => {
  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opactiy: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={staggerContiner}
          initial="initial"
          animate="animate"
        >
          <motion.div className="hero-badge">
            <span>👋 Hello,I'm</span>
          </motion.div>
          <motion.h1
            className="glitch"
            variants={fadeInUp}
            whileHover={{ scale: 1.02 }}
          >
            Simeon
          </motion.h1>
          <motion.h2 className="hero-subtitle" variants={fadeInUp}>
            a creative Web and Mobile Developer
          </motion.h2>
          <motion.p className="hero-description" variants={fadeInUp}>
            I craft beautifull digital experiences that combine stunning web and
            mobile application with powerfull functionality. specializing in
            modern web and mobile application and interative user interface
          </motion.p>
          <motion.div className="cta-button" variants={staggerContiner}>
            <motion.a
              href="#projects"
              className="cta-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View my Work
            </motion.a>
            <motion.a
              href="#projects"
              className="cta-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
          <motion.div className="social-links" variants={staggerContiner}>
            <motion.a target="_blank">
              <i className="fa-brands fa-square-github"></i>
            </motion.a>
            <motion.a target="_blank">
              <i className="fa-brands fa-x-twitter"></i>
            </motion.a>
            <motion.a target="_blank">
              <i className="fa-brands fa-linkedin"></i>
            </motion.a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-image-container"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="code-display">
            <SyntaxHighlighter
              style={vscDarkPlus}
              language="typescript"
              customStyle={{
                margin: 0,
                padding: "2rem",
                height: "100%",
                borderRadius: "20px",
                background: "rgba(30,41,59,0.8)",
                backdropFilter: "blur(10px)",
                marginBottom: "50px",
              }}
            >{`const aboutMe: DeveloperProfile = {
  codename: "Simeon",
  origin: "🌍 Somewhere between a coffee shop and a terminal",
  role: "Web & Mobile App Developer",
  stack: {
    languages: ["JavaScript", "TypeScript", "SQL"],
    frameworks: ["React", "Next.js","ReactNative", "TailwindCSS" ],
  },
  traits: [
    "pixel-perfectionist",
    "API whisperer",
    "dark mode advocate",
  ],
  missionStatement:
    "Turning ideas into interfaces and bugs into feature",
  availability: "Available for hire",
}`}</SyntaxHighlighter>
          </div>
          <motion.div
            className="floating-card"
            animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="card-content">
              <span className="card-text">💻</span>
              <span className="card-text">
                currently open to opportunities 😃
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
