"use client";

import React, { useEffect } from "react";
import { CheckCircle, AlertTriangle, Info, X } from "lucide-react";
import { motion } from "framer-motion";

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "warning" | "info";
}

interface ToastProps {
  toast: ToastItem;
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000); // Auto close after 4s
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-[#FFB000] shrink-0" />,
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className="bg-[#181818]/95 backdrop-blur-md border border-white/5 p-4 rounded-card flex items-center justify-between space-x-3 shadow-2xl max-w-sm w-full select-none"
    >
      <div className="flex items-center space-x-3">
        {icons[toast.type]}
        <span className="font-body text-xs text-white leading-normal font-semibold">
          {toast.message}
        </span>
      </div>

      <button
        onClick={() => onClose(toast.id)}
        className="p-1 rounded-full text-gray-500 hover:text-white hover:bg-white/5 transition-standard cursor-pointer"
        aria-label="Dismiss toast"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
};

interface ToastContainerProps {
  toasts: ToastItem[];
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <div className="fixed top-24 right-4 left-4 sm:left-auto sm:right-6 z-50 flex flex-col space-y-2.5 max-w-sm pointer-events-none">
      <div className="pointer-events-auto flex flex-col space-y-2">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={onClose} />
        ))}
      </div>
    </div>
  );
};
export default ToastContainer;
