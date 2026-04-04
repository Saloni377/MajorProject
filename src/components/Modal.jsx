import { useEffect } from "react";

export default function Modal({ title, children, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onMouseDown={onClose}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-full max-w-6xl items-center justify-center px-6 py-10">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-sm"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-200/70 px-6 py-4">
            <div className="text-base font-semibold text-slate-900">{title}</div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200/70 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-indigo-50"
            >
              Close
            </button>
          </div>
          <div className="px-6 py-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
