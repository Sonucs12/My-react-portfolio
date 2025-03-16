import { motion } from "motion/react";

const HeadingAnimation = ({ children, className }) => {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: -30 }}
      transition={{ type: "spring", stiffness: 30, damping: 5, duration: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default HeadingAnimation;
