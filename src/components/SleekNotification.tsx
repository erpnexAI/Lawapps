import React, { useEffect } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "warning" | "error" | "info";
  title?: string;
  duration?: number;
}

interface SleekNotificationProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export default function SleekNotification({ toasts, onRemove }: SleekNotificationProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

interface ToastItemProps {
  key?: string;
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const { id, message, type, title, duration = 4500 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  // Color mappings
  const config = {
    success: {
      borderColor: "border-emerald-500/30",
      bgColor: "bg-[#0b1613]/95",
      textColor: "text-emerald-400",
      progressBg: "bg-emerald-500",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
      tag: "BERHASIL"
    },
    warning: {
      borderColor: "border-amber-500/30",
      bgColor: "bg-[#1f1a12]/95",
      textColor: "text-amber-400",
      progressBg: "bg-amber-500",
      icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
      tag: "PERINGATAN"
    },
    error: {
      borderColor: "border-rose-500/30",
      bgColor: "bg-[#1c1114]/95",
      textColor: "text-rose-400",
      progressBg: "bg-rose-500",
      icon: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
      tag: "KESALAHAN"
    },
    info: {
      borderColor: "border-[#c5a880]/30",
      bgColor: "bg-[#14120f]/95",
      textColor: "text-[#c5a880]",
      progressBg: "bg-[#c5a880]",
      icon: <Info className="w-5 h-5 text-[#c5a880] shrink-0" />,
      tag: "INFORMASI"
    }
  }[type];

  return (
    <div
      className={`pointer-events-auto flex gap-3 p-4 rounded-xl border ${config.borderColor} ${config.bgColor} shadow-2xl transition-all duration-300 transform translate-y-0 opacity-100 animate-slideInRight relative overflow-hidden`}
    >
      {/* Icon */}
      <div className="pt-0.5">{config.icon}</div>

      {/* Content */}
      <div className="flex-1 space-y-1 text-left min-w-0 pr-4">
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded tracking-wider font-bold">
            {config.tag}
          </span>
          {title && (
            <span className="text-xs font-bold text-white font-serif tracking-tight truncate">
              {title}
            </span>
          )}
        </div>
        <p className="text-xs text-[#b8bdcb] font-sans leading-relaxed break-words">{message}</p>
      </div>

      {/* Close button */}
      <button
        onClick={() => onRemove(id)}
        className="text-[#8e93a0] hover:text-white transition-colors p-1 rounded-md hover:bg-white/5 self-start cursor-pointer shrink-0"
        title="Tutup"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Animated time indicator line at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/[0.04]">
        <div
          className={`h-full ${config.progressBg} transition-all duration-[4500ms] ease-linear w-full`}
          style={{
            animation: `shrinkWidth ${duration}ms linear forwards`
          }}
        />
      </div>

      <style>{`
        @keyframes shrinkWidth {
          from { width: 100%; }
          to { width: 0%; }
        }
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
