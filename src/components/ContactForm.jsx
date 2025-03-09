import { useState } from "react";
import { motion } from "framer-motion";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placeholders, setPlaceholders] = useState({
    name: "Good Name",
    email: "Your Email",
    message: "Type Message Here",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const formDataObj = new FormData();
    formDataObj.append("access_key", "47b48d01-6c62-4c81-ad9d-4b89f236fb6b");
    formDataObj.append("name", formData.name);
    formDataObj.append("email", formData.email);
    formDataObj.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj,
      });
      const data = await response.json();
      if (data.success) {
        setFormData({ name: "", email: "", message: "" });
        setPlaceholders({
          name: "Good Name",
          email: "Your Email",
          message: "Type Message Here",
        });
      }
    } catch (error) {
      console.error("Error submitting form", error);
    }

    setIsSubmitting(false);
  };

  const validateForm = () => {
    let isValid = true;
    let newPlaceholders = { ...placeholders };

    if (!formData.name.trim()) {
      newPlaceholders.name = "Please enter your name";
      isValid = false;
    }
    if (!formData.email.trim()) {
      newPlaceholders.email = "Please enter your email";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newPlaceholders.email = "Enter a valid email";
      isValid = false;
    }
    if (!formData.message.trim()) {
      newPlaceholders.message = "Please enter a message";
      isValid = false;
    }
    setPlaceholders(newPlaceholders);
    return isValid;
  };


  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", delay }, 
    }),
  };

  return (
    <div className="w-[100%] text-white">
      <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input type="hidden" name="access_key" value="47b48d01-6c62-4c81-ad9d-4b89f236fb6b" />

       
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.1} className="flex flex-col">
          <label htmlFor="name" className="text-md">Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder={placeholders.name} className="bg-transparent border-b-2 border-white/80 outline-none text-white dark:text-gray-300 py-2 text-sm" />
        </motion.div>

       
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.2} className="flex flex-col">
          <label htmlFor="email" className="text-md">Email</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder={placeholders.email} className="bg-transparent border-b-2 border-white/80 outline-none text-white dark:text-gray-300 py-2 text-sm" />
        </motion.div>

       
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.3} className="flex flex-col">
          <label htmlFor="message" className="text-md">Message</label>
          <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder={placeholders.message} className="bg-transparent border-b-2 border-white/80 outline-none text-white dark:text-gray-300 py-2 resize-none text-sm"></textarea>
        </motion.div>

      
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false }} custom={0.4} className="flex justify-end">
          <button type="submit" disabled={isSubmitting} className="flex items-center justify-center w-40 py-2 font-medium text-sm rounded-full border-1 border-gray-300 bg-white/80 dark:text-white text-black dark:bg-indigo-700 dark:hover:bg-indigo-600 hover:bg-indigo-300 transition-all duration-300 disabled:bg-gray-500 cursor-pointer">
            {isSubmitting ? "Sending..." : "Send"}
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        </motion.div>
      </form>
    </div>
  );
};

export default ContactForm;
