import { socialLinks } from "@/data";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-700 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0 text-center md:text-left">
            © 2025 Reyka Mochammad Raihan. All rights reserved.
          </p>
          <div className="flex gap-6">
            {socialLinks.map((platform) => (
              <a
                key={platform.label}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-sm focus:outline-none focus:text-white"
              >
                {platform.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
