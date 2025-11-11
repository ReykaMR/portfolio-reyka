"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "../shared/SectionWrapper";
import { contactInfo } from "@/data";

export const Contact = () => {
  return (
    <SectionWrapper id="contact">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 lg:mb-8 text-center">
          Get In Touch
        </h2>
        <p className="text-gray-300 text-base lg:text-lg mb-8 lg:mb-12 max-w-2xl mx-auto leading-relaxed text-center">
          Tertarik untuk berkolaborasi atau memiliki pertanyaan? Saya selalu
          terbuka untuk membicarakan peluang baru dan project menarik.
        </p>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.title}
                href={contact.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-purple-500 transition-colors group focus:outline-none focus:border-purple-500"
                target={contact.href.startsWith("http") ? "_blank" : "_self"}
                rel={
                  contact.href.startsWith("http") ? "noopener noreferrer" : ""
                }
              >
                <div className="flex justify-center text-purple-400 mb-4 group-hover:scale-150 transition-transform">
                  <IconComponent className="text-3xl" />
                </div>
                <h3 className="text-white font-semibold mb-2 text-center">
                  {contact.title}
                </h3>
                <p className="text-gray-400 text-sm lg:text-base text-center">
                  {contact.value}
                </p>
              </motion.a>
            );
          })}
        </div>

        <div className="text-center">
          <motion.a
            href="mailto:reykamr50@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 lg:px-8 lg:py-4 rounded-lg font-semibold transition-colors text-base lg:text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Send Message
          </motion.a>
        </div>
      </motion.div>
    </SectionWrapper>
  );
};
