import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

const fadeInUp = {
  initial: { y: 40, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  transition: { duration: 0.6 },
  viewport: { once: true },
};

export const SectionWrapper = ({
  children,
  className = "",
  id,
}: SectionWrapperProps) => {
  return (
    <motion.section
      id={id}
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 ${className}`}
      {...fadeInUp}
    >
      <div className="max-w-6xl mx-auto w-full">{children}</div>
    </motion.section>
  );
};
