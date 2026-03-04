import { motion } from "framer-motion";
import { pageTransition } from "../../utils/animations";

const PageTransition = ({ children, className = "" }) => {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;