import { motion } from "framer-motion";

const MotionWrapper = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50,scale:0.95 }}
    whileInView={{ opacity: 1, y: 0 ,scale:1}}
    transition={{ duration: 1, ease: "easeOut", delay }}
    viewport={{ once: false, amount: 0.2 }}
  >
    {children}
  </motion.div>
);

export default MotionWrapper;
