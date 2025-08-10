import "../css/contact.css";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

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

const Contact = () => {
  const [showMessage, setShowMessage] = useState(true);
  const [triggerBtn, setTriggerBtn] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const [formstatus, setFormStatus] = useState({
    submiting: false,
    success: false,
    error: false,
    message: "",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTriggerBtn((prev) => prev + 1);

    setFormStatus({
      submiting: true,
      success: false,
      error: false,
      message: "",
    });
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_1D,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }
      );
      setFormStatus({
        submiting: false,
        success: true,
        error: false,
        message: "Message sent successfully",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setFormStatus({
        submiting: false,
        success: false,
        error: true,
        message: "Failed to send message, Please try again",
      });
    }
  };
  useEffect(() => {
    if (triggerBtn > 0) {
      const timer = setTimeout(() => {
        setShowMessage((prev) => !prev);
        console.log(`God`);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [triggerBtn]);
  return (
    <motion.section
      id="contact"
      className="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>
      <motion.div
        className="contact-content"
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        viewport={{ once: true }}
      >
        <motion.form className="contact-form" onSubmit={handleSubmit}>
          <motion.input
            type="name"
            name="name"
            placeholder="Please enter your name"
            required
            whileFocus={{ scale: 1.02 }}
            onChange={handleInputChange}
          />
          <motion.input
            type="email"
            name="email"
            placeholder="Please enter your email"
            required
            whileFocus={{ scale: 1.02 }}
            onChange={handleInputChange}
          />
          <motion.textarea
            name="message"
            placeholder="write your message here"
            required
            whileFocus={{ scale: 1.02 }}
          />
          <motion.button
            className="submit-btn"
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={formstatus.submiting}
          >
            {formstatus.submiting ? "sending" : "Send Message"}
          </motion.button>
          {showMessage && formstatus.message && (
            <motion.div
              className={`form-status ${
                formstatus.success ? "success" : "error"
              }`}
            >
              {formstatus.message}
            </motion.div>
          )}
        </motion.form>
      </motion.div>
    </motion.section>
  );
};

export default Contact;
