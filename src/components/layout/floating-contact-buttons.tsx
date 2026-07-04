"use client";

import { Phone } from "lucide-react";

import { buildTelLink, buildWhatsAppLink } from "@/lib/constants/contact";

export function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 right-5 z-30 flex flex-col gap-3 sm:bottom-8 sm:right-8">
      <a
        href={buildWhatsAppLink("Hi Limelight Energy PS, I'd like to request a vehicle.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-premium-lg transition-transform hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.256.594 4.372 1.634 6.204L3.2 28.8l6.79-1.78a12.74 12.74 0 0 0 6.014 1.53h.005c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.55-12.805-12.55zm0 23.36a10.5 10.5 0 0 1-5.35-1.47l-.384-.228-4.03 1.057 1.075-3.927-.25-.403a10.53 10.53 0 0 1-1.622-5.632c0-5.84 4.755-10.594 10.566-10.594 5.84 0 10.594 4.754 10.594 10.594 0 5.84-4.754 10.594-10.6 10.6zm5.808-7.93c-.318-.16-1.882-.93-2.174-1.036-.29-.107-.502-.16-.714.16-.212.318-.82 1.035-1.006 1.248-.185.212-.37.24-.688.08-.318-.16-1.343-.495-2.558-1.578-.945-.844-1.583-1.885-1.768-2.203-.185-.318-.02-.49.14-.65.144-.144.318-.37.478-.556.16-.185.212-.318.318-.53.106-.212.053-.398-.027-.557-.08-.16-.714-1.72-.978-2.356-.257-.617-.518-.534-.714-.544-.185-.01-.398-.012-.61-.012-.212 0-.556.08-.847.398-.29.318-1.11 1.084-1.11 2.644 0 1.56 1.137 3.067 1.296 3.28.16.212 2.238 3.417 5.424 4.792.758.328 1.35.524 1.812.67.762.243 1.454.208 2.002.126.611-.091 1.882-.77 2.147-1.512.265-.744.265-1.38.185-1.512-.08-.132-.291-.212-.61-.372z" />
        </svg>
      </a>
      <a
        href={buildTelLink()}
        aria-label="Call Limelight Energy PS"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-royal-600 text-white shadow-premium-lg transition-transform hover:scale-105 active:scale-95"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
