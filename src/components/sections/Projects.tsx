"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { SectionWrapper } from "../shared/SectionWrapper";
import { projects } from "@/data/projects";
import { Project } from "@/types";

interface ProjectsProps {
  openProjectModal: (project: Project) => void;
  showToast: (message: string) => void;
}

export const Projects = ({ openProjectModal, showToast }: ProjectsProps) => {
  return (
    <SectionWrapper id="projects" className="bg-slate-800/30">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 lg:mb-12 text-center">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-purple-500/50 transition-colors cursor-pointer group focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              onClick={() => openProjectModal(project)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openProjectModal(project);
                }
              }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-slate-700/20">
                {project.imageUrl && project.imageUrl !== "#" ? (
                  <>
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={85}
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMkO0Lm6ajX/2Q=="
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  </>
                ) : (
                  <div className="absolute inset-0 bg-linear-to-r from-purple-600/20 to-blue-600/20 flex items-center justify-center">
                    <div className="text-white text-center p-4">
                      <p className="font-semibold">Project Image</p>
                      <p className="text-sm opacity-80 mt-1">{project.title}</p>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-4 left-4">
                  <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium mb-2 inline-block">
                    {project.category}
                  </span>
                  <h3 className="text-white text-xl font-bold drop-shadow-lg">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-400 mb-4 line-clamp-2 text-sm lg:text-base">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-purple-600/20 text-purple-300 px-2 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-slate-700/50 text-gray-400 px-2 py-1 rounded-full text-xs">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="text-purple-400 hover:text-purple-300 text-sm font-semibold focus:outline-none focus:text-purple-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProjectModal(project);
                    }}
                  >
                    View Details →
                  </motion.button>
                  <div className="flex gap-3">
                    <motion.a
                      href={project.liveDemoUrl}
                      whileHover={{ scale: 1.1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.liveDemoUrl === "#") {
                          e.preventDefault();
                          showToast("🚧 Live demo sedang dalam pengembangan");
                        }
                      }}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:text-white"
                      target={project.liveDemoUrl !== "#" ? "_blank" : "_self"}
                      rel={
                        project.liveDemoUrl !== "#" ? "noopener noreferrer" : ""
                      }
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                    <motion.a
                      href={project.sourceCodeUrl}
                      whileHover={{ scale: 1.1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.sourceCodeUrl === "#") {
                          e.preventDefault();
                          showToast(
                            "🔒 Source code repository bersifat private"
                          );
                        }
                      }}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:text-white"
                      target={
                        project.sourceCodeUrl !== "#" ? "_blank" : "_self"
                      }
                      rel={
                        project.sourceCodeUrl !== "#"
                          ? "noopener noreferrer"
                          : ""
                      }
                    >
                      <FaGithub />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
};
