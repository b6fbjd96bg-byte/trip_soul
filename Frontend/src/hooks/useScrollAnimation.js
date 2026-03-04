import { useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * A hook to trigger animations when an element enters the viewport.
 * @param {Object} options - Intersection observer options (threshold, rootMargin, etc.)
 * @returns {Object} { ref, controls }
 */
const useScrollAnimation = (options = { threshold: 0.1, triggerOnce: true }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: options.triggerOnce, margin: "-50px" });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        } else if (!options.triggerOnce) {
            controls.start("hidden");
        }
    }, [isInView, controls, options.triggerOnce]);

    return { ref, controls, isInView };
};

export default useScrollAnimation;
