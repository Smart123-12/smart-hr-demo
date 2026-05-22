import React, { useContext } from "react";
import { HRContext } from "../context/HRContext";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast() {
  const { toasts, removeToast } = useContext(HRContext);

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case "info":
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getColors = (type) => {
    switch (type) {
      case "success":
        return "border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-950/20";
      case "error":
        return "border-rose-500/30 bg-rose-500/10 dark:bg-rose-950/20";
      case "info":
      default:
        return "border-blue-500/30 bg-blue-500/10 dark:bg-blue-950/20";
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border glassmorphism shadow-xl ${getColors(
              toast.type
            )}`}
          >
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">{getIcon(toast.type)}</div>
              <p className="text-sm font-medium text-foreground pr-2 leading-snug">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 text-muted-foreground hover:text-foreground hover:bg-muted/40 rounded-lg p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
