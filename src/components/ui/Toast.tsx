"use client";

import { FiAlertCircle, FiCheckCircle, FiInfo } from "react-icons/fi";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string;
  type?: ToastType;
  onClose?: () => void;
}

const icons = {
  success: <FiCheckCircle size={20} />,
  error: <FiAlertCircle size={20} />,
  info: <FiInfo size={20} />,
};

export default function Toast({
  message,
  type = "info",
  onClose,
}: ToastProps) {
  return (
    <div
      role="alert"
      className="
        fixed
        right-4
        top-4
        z-[9999]
        flex
        max-w-[calc(100vw-2rem)]
        items-center
        gap-3
        rounded-xl
        border
        border-white/10
        bg-[#171717]
        px-4
        py-3
        text-sm
        text-white
        shadow-2xl
        sm:right-6
        sm:top-6
      "
    >
      <span
        className={
          type === "error"
            ? "text-red-400"
            : type === "success"
              ? "text-green-400"
              : "text-white"
        }
      >
        {icons[type]}
      </span>

      <p className="flex-1">{message}</p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="text-white/50 transition hover:text-white"
        >
          ×
        </button>
      )}
    </div>
  );
}