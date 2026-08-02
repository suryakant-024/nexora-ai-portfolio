"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { useReducedMotion } from "@/lib/hooks";

interface BookingModalContextValue {
  openBookingModal: () => void;
  closeBookingModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | undefined>(undefined);

const FORM_ENDPOINT = "https://formspree.io/f/mvzejlwd";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  preferredTime: "",
  message: "",
};

function BookingModal() {
  const { closeBookingModal } = useBookingModal();
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof initialFormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeBookingModal();
        return;
      }

      if (event.key !== "Tab") return;

      const modal = modalRef.current;
      if (!modal) return;

      const focusable = modal.querySelectorAll<HTMLElement>(
        "input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeBookingModal]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof typeof initialFormState, string>> = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }

    if (!formData.preferredTime) {
      nextErrors.preferredTime = "Please choose a preferred time.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    if (!validate()) {
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    try {
      const form = event.currentTarget;
      const formDataPayload = new FormData(form);
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formDataPayload,
      });

      if (response.ok) {
        setFormData(initialFormState);
        setErrors({});
        setStatus("success");
        setMessage("Thanks! We’ve received your request and will reach out shortly to confirm your call.");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Something went wrong while sending your request. Please try again in a moment.");
      }
    } catch {
      setStatus("error");
      setMessage("We couldn’t reach the booking service right now. Please try again in a moment.");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 px-3 py-3 backdrop-blur-sm sm:px-6 sm:py-6"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        transition={reducedMotion ? { duration: 0.15 } : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeBookingModal();
          }
        }}
      >
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          aria-describedby="booking-modal-description"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
          transition={reducedMotion ? { duration: 0.15 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-h-0 max-h-[90dvh] w-full max-w-[min(560px,calc(100%-2rem))] flex-col overflow-hidden rounded-[2rem] border border-[color:var(--color-border-glass)] bg-[linear-gradient(135deg,var(--color-surface-strong-glass),var(--color-surface-2))] text-[color:var(--color-foreground)] shadow-[0_35px_120px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl"
        >
          <div className="flex shrink-0 flex-col gap-4 border-b border-[color:var(--color-border-glass)] px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-7 sm:py-6">
            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg">
                <Sparkles size={20} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 id="booking-modal-title" className="text-xl font-semibold text-[color:var(--color-foreground)] sm:text-2xl">
                  Book your discovery call
                </h2>
                <p id="booking-modal-description" className="mt-2 text-sm leading-6 text-[color:var(--color-muted)] sm:text-base">
                  Tell us what you need help with and we’ll reach out with a time that works for you.
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close booking form"
              onClick={closeBookingModal}
              className="rounded-full p-2 text-[color:var(--color-muted)] transition-colors hover:bg-[color:var(--color-surface-2)] hover:text-[color:var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 pb-6 sm:px-7 sm:py-6 sm:pb-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-full-name" className="mb-2 block text-sm font-medium text-[color:var(--color-foreground)]">
                    Full Name
                  </label>
                  <input
                    id="booking-full-name"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, fullName: event.target.value }));
                      if (errors.fullName) {
                        setErrors((current) => ({ ...current, fullName: undefined }));
                      }
                    }}
                    className="min-h-[48px] w-full rounded-2xl border border-[color:var(--color-border-glass)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-foreground)] shadow-sm outline-none transition placeholder:text-[color:var(--color-muted)] focus:border-[color:var(--color-accent-400)] focus:ring-2 focus:ring-[color:var(--color-accent-glow)] dark:bg-[color:var(--color-surface-2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                    required
                  />
                  {errors.fullName ? <p className="mt-2 text-sm text-rose-600">{errors.fullName}</p> : null}
                </div>

                <div>
                  <label htmlFor="booking-email" className="mb-2 block text-sm font-medium text-[color:var(--color-foreground)]">
                    Email
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, email: event.target.value }));
                      if (errors.email) {
                        setErrors((current) => ({ ...current, email: undefined }));
                      }
                    }}
                    className="min-h-[48px] w-full rounded-2xl border border-[color:var(--color-border-glass)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-foreground)] shadow-sm outline-none transition placeholder:text-[color:var(--color-muted)] focus:border-[color:var(--color-accent-400)] focus:ring-2 focus:ring-[color:var(--color-accent-glow)] dark:bg-[color:var(--color-surface-2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                    required
                  />
                  {errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email}</p> : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-phone" className="mb-2 block text-sm font-medium text-[color:var(--color-foreground)]">
                    Phone
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, phone: event.target.value }));
                      if (errors.phone) {
                        setErrors((current) => ({ ...current, phone: undefined }));
                      }
                    }}
                    className="min-h-[48px] w-full rounded-2xl border border-[color:var(--color-border-glass)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-foreground)] shadow-sm outline-none transition placeholder:text-[color:var(--color-muted)] focus:border-[color:var(--color-accent-400)] focus:ring-2 focus:ring-[color:var(--color-accent-glow)] dark:bg-[color:var(--color-surface-2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                    required
                  />
                  {errors.phone ? <p className="mt-2 text-sm text-rose-600">{errors.phone}</p> : null}
                </div>

                <div>
                  <label htmlFor="booking-time" className="mb-2 block text-sm font-medium text-[color:var(--color-foreground)]">
                    Preferred Time for the call
                  </label>
                  <select
                    id="booking-time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, preferredTime: event.target.value }));
                      if (errors.preferredTime) {
                        setErrors((current) => ({ ...current, preferredTime: undefined }));
                      }
                    }}
                    className="min-h-[48px] w-full rounded-2xl border border-[color:var(--color-border-glass)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-foreground)] shadow-sm outline-none transition placeholder:text-[color:var(--color-muted)] focus:border-[color:var(--color-accent-400)] focus:ring-2 focus:ring-[color:var(--color-accent-glow)] dark:bg-[color:var(--color-surface-2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                    required
                  >
                    <option value="">Select a time</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                  {errors.preferredTime ? <p className="mt-2 text-sm text-rose-600">{errors.preferredTime}</p> : null}
                </div>
              </div>

              <div>
                <label htmlFor="booking-message" className="mb-2 block text-sm font-medium text-[color:var(--color-foreground)]">
                  Message / What do you need help with?
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, message: event.target.value }));
                  }}
                  className="min-h-[112px] w-full rounded-2xl border border-[color:var(--color-border-glass)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-foreground)] shadow-sm outline-none transition placeholder:text-[color:var(--color-muted)] focus:border-[color:var(--color-accent-400)] focus:ring-2 focus:ring-[color:var(--color-accent-glow)] dark:bg-[color:var(--color-surface-2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                  placeholder="Share a bit about your goals, challenge, or what you’d like to automate."
                />
              </div>

              {message ? (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm ${status === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"}`}
                  role="status"
                >
                  {status === "success" ? <div className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> <span>{message}</span></div> : <span>{message}</span>}
                </div>
              ) : null}

              <div className="mt-6 border-t border-[color:var(--color-border-glass)] pt-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                  <button type="submit" className={buttonClasses("cta", "w-full sm:w-auto")} disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending…" : "Request My Call"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const openBookingModal = useCallback(() => {
    lastFocusedElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyLeft = document.body.style.left;
    const previousBodyWidth = document.body.style.width;
    const previousScrollY = window.scrollY;

    if (!isOpen) {
      window.requestAnimationFrame(() => {
        lastFocusedElementRef.current?.focus();
      });
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.left = previousBodyLeft;
      document.body.style.width = previousBodyWidth;
      window.__resumeLenis?.();
      window.scrollTo({ top: previousScrollY, behavior: "auto" });
      return;
    }

    window.__pauseLenis?.();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${previousScrollY}px`;
    document.body.style.left = "0";
    document.body.style.width = "100%";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.left = previousBodyLeft;
      document.body.style.width = previousBodyWidth;
      window.__resumeLenis?.();
      window.scrollTo({ top: previousScrollY, behavior: "auto" });
    };
  }, [isOpen]);

  const value = useMemo(
    () => ({
      openBookingModal,
      closeBookingModal,
    }),
    [closeBookingModal, openBookingModal]
  );

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      {isOpen ? createPortal(<BookingModal />, document.body) : null}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const context = useContext(BookingModalContext);
  if (!context) {
    throw new Error("useBookingModal must be used within a BookingModalProvider");
  }
  return context;
}
