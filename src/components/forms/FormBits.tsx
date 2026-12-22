import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { FieldError } from "react-hook-form";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export function Field({ label, error, htmlFor, hint, children }: { label: string; error?: FieldError; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">{label}</label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
      {error && <p id={`${htmlFor}-err`} role="alert" className="field-error">{error.message}</p>}
    </div>
  );
}

export function SuccessPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div role="status" className="rounded-3xl border border-sage-300 bg-sage-50 p-8 md:p-10">
      <CheckCircle2 className="size-9 text-forest-600" aria-hidden="true" />
      <h2 className="mt-4 text-3xl font-normal">{title}</h2>
      <div className="mt-3 space-y-3 text-ink-soft">{children}</div>
    </div>
  );
}

export function SuccessModal({
  open,
  onClose,
  title,
  reference,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  reference?: string;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#16124A]/55 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#29236E]/15 bg-white p-7 sm:p-8 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-ink-soft hover:bg-[#F0EEF7] hover:text-[#29236E] transition-colors cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#EDF3E7] text-[#557D2C] border border-[#8CC63E]/35">
              <CheckCircle2 className="size-8 text-[#557D2C]" aria-hidden="true" />
            </div>

            <h3 className="mt-4 font-heading text-2xl font-semibold text-[#29236E]">
              {title}
            </h3>

            {reference && (
              <div className="mt-4 rounded-2xl border border-[#8CC63E]/30 bg-[#EDF3E7]/70 px-4 py-3">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#557D2C]">
                  Reference Number
                </span>
                <p className="mt-1 font-mono text-xl font-bold tracking-wider text-[#29236E] select-all">
                  {reference}
                </p>
              </div>
            )}

            <div className="mt-3 space-y-2 text-sm text-[#34443A] leading-relaxed">
              {children}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-[#29236E] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#557D2C] cursor-pointer"
            >
              OK
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-2xl border border-[#d9a99f] bg-[#fbeeea] p-4 text-sm text-[#6b2a1e]">
      <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

/** Posts JSON and returns a friendly error string or null on success. */
export async function postJson(url: string, body: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return null;
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    return data?.error ?? "Something went wrong. Please try again.";
  } catch {
    return "We could not reach the server. Check your connection and try again.";
  }
}
