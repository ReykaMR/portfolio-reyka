"use client";

import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/Navigation";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/ui/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Toast } from "@/components/ui/Toast";
import { useScroll } from "@/hooks/useScroll";
import { useToast } from "@/hooks/useToast";
import { Project } from "@/types";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isScrolled = useScroll(300);
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  // Toast helper functions
  const showInfoToast = (message: string) => showToast(message, "info");
  const showSuccessToast = (message: string) => showToast(message, "success");
  const showWarningToast = (message: string) => showToast(message, "warning");
  const showErrorToast = (message: string) => showToast(message, "error");

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Skills />
      <Projects
        openProjectModal={openProjectModal}
        showToast={showWarningToast}
      />
      <Contact />
      <Footer />
      <ScrollToTop isScrolled={isScrolled} />

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeProjectModal}
        showToast={showWarningToast}
      />

      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            isVisible={true}
            onClose={() => removeToast(toast.id)}
            duration={toast.duration}
          />
        ))}
      </div>
    </div>
  );
}
