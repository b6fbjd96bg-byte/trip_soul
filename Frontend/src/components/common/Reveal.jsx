import { motion } from "framer-motion";
import {
  fadeUp,
  slideInLeft,
  scaleIn,
  fadeIn,
  heroTextVariant,
} from "../../utils/animations";

const Reveal = ({ children, variant = "fadeUp", delay = 0, className = "" }) => {
  const getVariant = () => {
    switch (variant) {
      case "slideInLeft":
        return slideInLeft;
      case "scaleIn":
        return scaleIn;
      case "fadeIn":
        return fadeIn;
      case "heroText":
        return heroTextVariant;
      default:
        return fadeUp;
    }
  };

  return (
    <motion.div
      variants={getVariant()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;