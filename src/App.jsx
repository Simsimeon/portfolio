import "./css/App.css";
import Contact from "./component/Contact";
import Hero from "./component/Hero";
import Project from "./component/Project";
import Navbar from "./component/Navbar";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
const VITE_EMAILJS_SERVICE_1D = "service_b3rmunl";
const VITE_EMAILJS_TEMPLATE_ID = "template_uf443if";
const VITE_EMAILJS_PUBLIC_KEY = "mlfrlZJy4vhrMsyIB";
function App() {
  const getCurrentYear = () => {
    const year = new Date().getFullYear();
    return year;
  };

  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);
  return (
    <div className={`app ${isLoading ? "loaded" : ""} `}>
      <Navbar />
      <Hero />
      <Project />
      <Contact />
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>AT technologies. {getCurrentYear()} All right Reserved</p>
      </motion.footer>
    </div>
  );
}

export default App;
