"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";
import { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  showToast: (message: string) => void;
}

export const ProjectModal = ({
  project,
  isOpen,
  onClose,
  showToast,
}: ProjectModalProps) => {
  if (!isOpen || !project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
        className="bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {/* Modal Header */}
          <div className="bg-slate-800 border-b border-slate-700 p-6 rounded-t-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {project.title} - Detail
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {/* Project Image */}
            <div className="mb-6">
              <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-700/20">
                {project.imageUrl && project.imageUrl !== "#" ? (
                  <div className="relative w-full aspect-video min-h-80">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                      quality={90}
                      priority
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMkO0Lm6ajX/2Q=="
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 via-transparent to-transparent"></div>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center bg-linear-to-r from-purple-600/20 to-blue-600/20">
                    <div className="text-white text-center p-4">
                      <p className="text-lg font-semibold">Project Image</p>
                      <p className="text-sm opacity-80 mt-2">{project.title}</p>
                    </div>
                  </div>
                )}

                {/* Project Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white text-xl font-bold drop-shadow-lg">
                    {project.title}
                  </h4>
                  <span className="text-purple-300 text-sm font-medium drop-shadow-lg">
                    {project.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Rest of modal content */}
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3 text-lg">
                About Project
              </h4>
              <p className="text-gray-300 leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3 text-lg">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3 text-lg">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="text-gray-300 flex items-start">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 pt-6 border-t border-slate-700">
              <motion.a
                href={project.liveDemoUrl}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (project.liveDemoUrl === "#") {
                    e.preventDefault();
                    showToast("🚧 Live demo sedang dalam pengembangan");
                  }
                }}
              >
                <FaExternalLinkAlt />
                {project.liveDemoUrl === "#" ? "Coming Soon" : "Live Demo"}
              </motion.a>
              <motion.a
                href={project.sourceCodeUrl}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (project.sourceCodeUrl === "#") {
                    e.preventDefault();
                    showToast("🔒 Source code repository bersifat private");
                  }
                }}
              >
                <FaGithub />
                {project.sourceCodeUrl === "#" ? "Private Repo" : "Source Code"}
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
