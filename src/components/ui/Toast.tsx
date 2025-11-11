"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaInfoCircle,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimes,
} from "react-icons/fa";
import { useEffect } from "react";

export type ToastType = "info" | "success" | "warning" | "error";

interface ToastProps {
  message: string;
  type?: ToastType;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export const Toast = ({
  message,
  type = "info",
  isVisible,
  onClose,
  duration = 4000,
}: ToastProps) => {
  // Auto close after duration
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  const getToastConfig = (type: ToastType) => {
    const config = {
      info: {
        icon: <FaInfoCircle className="text-blue-400" />,
        bg: "bg-blue-500/20",
        border: "border-blue-500/30",
        text: "text-blue-300",
      },
      success: {
        icon: <FaCheckCircle className="text-green-400" />,
        bg: "bg-green-500/20",
        border: "border-green-500/30",
        text: "text-green-300",
      },
      warning: {
        icon: <FaExclamationTriangle className="text-yellow-400" />,
        bg: "bg-yellow-500/20",
        border: "border-yellow-500/30",
        text: "text-yellow-300",
      },
      error: {
        icon: <FaExclamationTriangle className="text-red-400" />,
        bg: "bg-red-500/20",
        border: "border-red-500/30",
        text: "text-red-300",
      },
    };
    return config[type];
  };

  const config = getToastConfig(type);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 300,
          }}
          className={`fixed top-4 right-4 z-50 ${config.bg} ${config.border} border backdrop-blur-lg rounded-xl p-4 shadow-2xl max-w-sm min-w-80`}
        >
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">{config.icon}</div>
            <div className="flex-1">
              <p className={`text-sm font-medium ${config.text}`}>{message}</p>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <FaTimes className="w-3 h-3" />
            </button>
          </div>

          {/* Progress bar */}
          {duration > 0 && (
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: duration / 1000, ease: "linear" }}
              className={`absolute bottom-0 left-0 right-0 h-1 ${config.bg} origin-left rounded-b-xl`}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
