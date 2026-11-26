"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  certificates,
  type CertificateItem,
} from "@/data/portfolio";
import {
  IconExternalLink,
  IconMaximize,
  IconX,
} from "@tabler/icons-react";

function CertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: CertificateItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!certificate.image) return null;

  return (
    <div
      className="fixed inset-0 z-[6000] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen preview of ${certificate.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#070707] p-4 md:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="font-nohemi text-[11px] uppercase tracking-[0.2em] text-accent-blue block mb-1">
              {certificate.issuer} · {certificate.date}
            </span>
            <h3 className="font-harmond text-xl md:text-2xl font-bold text-white">
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="p-2 rounded-full border border-white/15 bg-black text-white/75 hover:text-white hover:border-white/40 transition-colors"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full max-h-[72vh] overflow-hidden rounded-xl bg-white flex items-center justify-center p-2">
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>

        <div className="mt-4 flex justify-end">
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-nohemi text-xs font-semibold uppercase tracking-wide hover:bg-accent-blue hover:text-white transition-colors"
          >
            <span>Verify Credential</span>
            <IconExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function CertificationsSection() {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const handleClose = useCallback(() => setPreviewCert(null), []);

  return (
    <section
      id="certifications"
      className="relative w-full py-28 md:py-40 bg-black"
    >
      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20">
          <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
            Credentials
          </span>
          <h2 className="font-harmond text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Certifications
          </h2>
          <p className="font-nohemi text-base md:text-lg text-white/55 max-w-2xl">
            Verified professional certificates, specializations, and technical
            credentials in Generative AI, LLMs, RAG, Machine Learning, and
            FastAPI.
          </p>
        </div>

        {/* Certificate cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl border border-white/10 bg-black-50 overflow-hidden flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                {/* Full uncropped certificate image */}
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="relative w-full aspect-[4/3] bg-white/95 p-3 overflow-hidden block text-left"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 text-white font-nohemi text-[11px] uppercase tracking-wider backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                      <IconMaximize className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </span>
                  </button>
                )}

                <div className="p-6 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-nohemi text-[11px] uppercase tracking-[0.2em] text-accent-blue">
                      {cert.category}
                    </span>
                    <span className="font-nohemi text-xs text-white/45">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-harmond text-xl md:text-2xl font-bold text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="font-nohemi text-sm text-white/60">
                    {cert.issuer}
                    {cert.details ? ` · ${cert.details}` : ""}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] font-nohemi text-xs font-medium uppercase tracking-wide text-white/85 hover:bg-white hover:text-black transition-colors"
                >
                  <span>Verify Credential</span>
                  <IconExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {previewCert && (
        <CertificateLightbox certificate={previewCert} onClose={handleClose} />
      )}
    </section>
  );
}
