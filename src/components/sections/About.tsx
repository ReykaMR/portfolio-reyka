"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../shared/SectionWrapper";
import { techStack } from "@/data";

export const About = () => {
  return (
    <SectionWrapper id="about" className="bg-slate-800/30">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
      >
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 lg:mb-8">
            About Me
          </h2>
          <div className="space-y-4 lg:space-y-6">
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed">
              Lulusan Teknik Informatika yang bersemangat dengan pengalaman
              dalam pengembangan web frontend. Memiliki ketertarikan kuat dalam
              menciptakan pengalaman digital yang menarik dan fungsional.
            </p>
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed">
              Terus mengikuti perkembangan teknologi terbaru dan selalu siap
              untuk tantangan baru dalam dunia pengembangan software.
              Berdedikasi untuk menulis kode yang bersih, efisien, dan mudah
              dipelihara.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 lg:mt-8">
              {[
                { label: "Email", value: "reykamr50@gmail.com" },
                { label: "Location", value: "Bandung" },
                { label: "Education", value: "Teknik Informatika" },
                { label: "Focus", value: "Frontend Development" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-700/50 p-4 rounded-lg border border-slate-600"
                >
                  <p className="text-purple-400 font-semibold text-sm">
                    {item.label}
                  </p>
                  <p className="text-white mt-1">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6">
          {techStack.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center justify-center bg-slate-700/30 p-4 lg:p-6 rounded-xl hover:bg-slate-700/50 transition-colors border border-slate-600"
              >
                <div className={tech.color}>
                  <IconComponent className="text-6xl" />
                </div>
                <p className="text-white mt-2 text-sm text-center">
                  {tech.name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </SectionWrapper>
  );
};
