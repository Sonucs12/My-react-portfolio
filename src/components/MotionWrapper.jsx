import { motion } from "framer-motion";

const MotionWrapper = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={`will-change-transform ${className}`}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    viewport={{ once: false, amount: 0.2 }}
  >
    {children}
  </motion.div>
);

export default MotionWrapper;
