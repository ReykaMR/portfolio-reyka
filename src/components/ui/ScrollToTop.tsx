"use client";

import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

interface ScrollToTopProps {
  isScrolled: boolean;
}

export const ScrollToTop = ({ isScrolled }: ScrollToTopProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isScrolled ? 1 : 0,
        scale: isScrolled ? 1 : 0,
      }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
      aria-label="Scroll to top"
    >
      <FaArrowUp />
    </motion.button>
  );
};
