"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const COOKIE_CONSENT_KEY = "hv-cookie-consent";

export type ConsentValue = "accepted" | "rejected";

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(COOKIE_CONSENT_KEY);
  return value === "accepted" || value === "rejected" ? value : null;
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getStoredConsent()) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const decide = (value: ConsentValue) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
    window.dispatchEvent(
      new CustomEvent("hv-cookie-consent-change", { detail: value })
    );
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Aviso de cookies"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-50 p-4 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md sm:p-0"
        >
          <div className="glass rounded-2xl p-5 shadow-2xl shadow-black/20">
            <p className="text-sm leading-relaxed text-foreground">
              Usamos cookies propias y de terceros para analizar el uso de la
              web y mejorar tu experiencia. Puedes aceptarlas o rechazarlas;
              no se activará ningún script de analítica hasta tu decisión.{" "}
              <a href="/cookies" className="underline hover:text-accent">
                Más información
              </a>
              .
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => decide("rejected")}
                className="flex-1 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Rechazar
              </button>
              <button
                type="button"
                onClick={() => decide("accepted")}
                className="flex-1 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent/30 transition-transform hover:scale-[1.02]"
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
