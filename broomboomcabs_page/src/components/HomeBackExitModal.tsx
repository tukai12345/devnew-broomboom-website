"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, PhoneCall } from "lucide-react";

const PHONE_NUMBER = "+918100451970";
const WHATSAPP_NUMBER = "918100451970";
const WHATSAPP_MESSAGE = "Hi BroomBoom Cabs, I want to check fares and book a cab.";

export const HomeBackExitModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const currentPath = window.location.pathname;
    if (window.history.state?.broomboomGuardPath !== currentPath) {
      window.history.pushState(
        { ...(window.history.state || {}), broomboomHomeGuard: true, broomboomGuardPath: currentPath },
        "",
        window.location.href
      );
    }

    const handlePopState = () => {
      if (!triggeredRef.current) {
        triggeredRef.current = true;
        setIsOpen(true);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (!isOpen) return null;

  const close = () => setIsOpen(false);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div
      onClick={close}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-exit-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[380px] bg-gradient-to-b from-white via-white to-slate-100 rounded-[32px] shadow-[0_25px_70px_-10px_rgba(0,0,0,0.5)] border border-white/80 overflow-hidden text-center animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Top amber gradient strip */}
        <div className="h-2.5 w-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

        {/* Floating Close Button */}
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-slate-50 text-slate-500 hover:text-slate-800 shadow-[0_2px_10px_rgba(0,0,0,0.12)] border border-slate-200/80 flex items-center justify-center transition cursor-pointer active:scale-95"
        >
          <X className="w-5 h-5" strokeWidth={2.2} />
        </button>

        <div className="px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7">
          {/* Title */}
          <h2
            id="home-exit-title"
            className="text-[28px] sm:text-[32px] font-black text-slate-950 tracking-tight leading-tight"
          >
            In a Hurry?
          </h2>

          {/* Subtitle */}
          <p className="mt-2.5 text-[15px] sm:text-base text-slate-700 font-medium leading-snug px-2">
            Check fares and book your BroomBoom cab in seconds.
          </p>

          {/* Availability pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200/90 px-4 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.15)]" />
            <span className="text-[13px] font-semibold text-slate-800 tracking-tight">
              Available 24/7 · Instant reply
            </span>
          </div>

          {/* Glossy CTA Buttons */}
          <div className="mt-7 flex flex-col gap-3.5">
            {/* WhatsApp Button */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="group relative w-full py-3.5 px-6 rounded-full bg-gradient-to-b from-[#4ade80] via-[#22c55e] to-[#16a34a] border border-[#16a34a]/70 text-white font-bold text-[17px] tracking-tight shadow-[0_8px_18px_-4px_rgba(34,197,94,0.55),inset_0_2px_2px_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(0,0,0,0.22)] flex items-center justify-center gap-2.5 transition-all duration-150 hover:brightness-[1.03] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] overflow-hidden"
            >
              {/* Gloss highlight */}
              <span className="pointer-events-none absolute inset-x-3 top-1 h-1/2 rounded-full bg-gradient-to-b from-white/35 to-transparent" />

              <svg
                viewBox="0 0 32 32"
                fill="currentColor"
                className="relative w-6 h-6 shrink-0"
                aria-hidden="true"
              >
                <path d="M16.04 3.2c-7.06 0-12.8 5.73-12.8 12.79 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.6-1.73a12.78 12.78 0 0 0 6.24 1.59h.01c7.05 0 12.79-5.74 12.79-12.8 0-3.42-1.33-6.63-3.75-9.04a12.7 12.7 0 0 0-9.05-3.62Zm0 23.32h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.57 10.57 0 0 1-1.62-5.65c0-5.87 4.78-10.64 10.65-10.64 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.11 7.53c0 5.87-4.78 10.62-10.66 10.62Zm5.84-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.25 3.44 5.45 4.82.76.33 1.35.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
              </svg>
              <span className="relative">Book on WhatsApp</span>
            </a>

            {/* Call Button */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              onClick={close}
              className="group relative w-full py-3.5 px-6 rounded-full bg-gradient-to-b from-[#ffe066] via-[#facc15] to-[#eab308] border border-amber-400/80 text-slate-950 font-extrabold text-[17px] tracking-tight shadow-[0_8px_18px_-4px_rgba(250,204,21,0.55),inset_0_2px_2px_rgba(255,255,255,0.7),inset_0_-3px_6px_rgba(161,98,7,0.25)] flex items-center justify-center gap-2.5 transition-all duration-150 hover:brightness-[1.03] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] overflow-hidden"
            >
              {/* Gloss highlight */}
              <span className="pointer-events-none absolute inset-x-3 top-1 h-1/2 rounded-full bg-gradient-to-b from-white/45 to-transparent" />

              <PhoneCall className="relative w-5 h-5 shrink-0 fill-slate-950 stroke-[2.2]" />
              <span className="relative">Talk to our Expert</span>
            </a>
          </div>

          {/* Footer */}
          <p className="mt-5 text-[13px] text-slate-500 font-medium">
            Tap outside to close
          </p>
        </div>
      </div>
    </div>
  );
};