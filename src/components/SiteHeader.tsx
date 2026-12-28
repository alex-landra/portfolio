"use client";

import GlassPill from "./GlassPill";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-3 px-4 pt-4 text-[15px] sm:px-5 sm:pt-5">
      <GlassPill className="pointer-events-auto inline-flex items-center px-2.5 py-2 font-mono lowercase leading-none whitespace-nowrap sm:px-4">
        alex landra
      </GlassPill>
      <div className="flex items-center gap-1 sm:gap-2">
        <GlassPill className="pointer-events-auto flex h-8 w-8 items-center justify-center sm:h-9 sm:w-9">
          <a
            href="https://www.linkedin.com/in/alex-landra/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center"
          >
            <span
              className="social-icon"
              style={{
                maskImage: "url(/icons/linkedin.svg)",
                WebkitMaskImage: "url(/icons/linkedin.svg)",
              }}
            />
          </a>
        </GlassPill>
        <GlassPill className="pointer-events-auto flex h-8 w-8 items-center justify-center sm:h-9 sm:w-9">
          <a
            href="https://www.instagram.com/alexxlandra_/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center"
          >
            <span
              className="social-icon"
              style={{
                maskImage: "url(/icons/instagram.svg)",
                WebkitMaskImage: "url(/icons/instagram.svg)",
              }}
            />
          </a>
        </GlassPill>
        <GlassPill className="pointer-events-auto flex h-8 w-8 items-center justify-center sm:h-9 sm:w-9">
          <a
            href="mailto:alex.landra997@gmail.com"
            aria-label="Email"
            className="flex items-center"
          >
            <span
              className="social-icon"
              style={{
                maskImage: "url(/icons/mail.svg)",
                WebkitMaskImage: "url(/icons/mail.svg)",
              }}
            />
          </a>
        </GlassPill>
      </div>
    </header>
  );
}
