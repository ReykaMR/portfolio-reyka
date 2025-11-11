"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { socialLinks } from "@/data";

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

const fadeInUp = {
  initial: { y: 60, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export const Hero = ({ scrollToSection }: HeroProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const titles = ["Frontend Web Developer"];

  const currentTitle = titles[loopNum % titles.length];
  const typingSpeed = isDeleting ? 50 : 100;
  const pauseTime = 2000;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting && currentIndex < currentTitle.length) {
        // Typing
        setDisplayedText(currentTitle.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else if (isDeleting && currentIndex > 0) {
        // Deleting
        setDisplayedText(currentTitle.substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else if (!isDeleting && currentIndex === currentTitle.length) {
        // Finished typing, pause then start deleting
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && currentIndex === 0) {
        // Finished deleting, move to next title
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, loopNum, currentTitle, typingSpeed]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 lg:mb-6"
            >
              Reyka <span className="text-purple-400">Mochammad</span> Raihan
            </motion.h1>

            {/* Animated Title */}
            <motion.div
              variants={fadeInUp}
              className="text-lg sm:text-xl lg:text-2xl text-purple-400 font-semibold mb-6 lg:mb-8 min-h-[1.5em] flex items-center"
            >
              <span className="mr-2">👨‍💻</span>
              <span className="font-mono bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {displayedText}
              </span>
              <span className="ml-1 w-1 h-6 bg-purple-400 animate-pulse"></span>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-base lg:text-lg text-gray-400 mb-6 lg:mb-8 leading-relaxed"
            >
              Passionate dalam mengembangkan solusi digital yang inovatif dan
              efisien. Berpengalaman dalam membangun aplikasi web modern
              menggunakan teknologi terbaru.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 mb-6 lg:mb-8"
            >
              <motion.button
                onClick={() => scrollToSection("projects")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 lg:px-8 lg:py-4 rounded-lg font-semibold transition-colors text-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                View My Work
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-6 py-3 lg:px-8 lg:py-4 rounded-lg font-semibold transition-colors text-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={fadeInUp} className="flex gap-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="text-gray-400 hover:text-purple-400 text-2xl transition-colors focus:outline-none focus:text-purple-400 p-2 rounded-lg hover:bg-white/5"
                    aria-label={social.label}
                  >
                    <IconComponent />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-1 lg:order-2 mb-8 lg:mb-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
              <div className="relative bg-slate-800 rounded-full p-2 w-full h-full">
                <div className="w-full h-full bg-linear-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-center p-4">
                  Photo Reyka Mochammad Raihan
                </div>

                <Image
                  src="/images/photo/profile_v3_new.png"
                  alt="Reyka Mochammad Raihan"
                  fill
                  className="rounded-full object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
