"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

export type LightboxImage = {
  src: string;
  alt: string;
};

/** Shared-element id linking a grid tile to its expanded view. */
export const photoLayoutId = (src: string) => `photo-${src}`;

const layoutTransition = { type: "spring", stiffness: 260, damping: 30 } as const;

/**
 * Full-screen photo view. The photo grows out of the grid tile carrying the
 * same `photoLayoutId`, and shrinks back into it on close.
 */
export default function Lightbox({
  images,
  index,
  onChange,
  caption,
}: {
  images: LightboxImage[];
  index: number | null;
  onChange: (index: number | null) => void;
  caption?: string;
}) {
  const image = index === null ? null : images[index];
  // Phones get a tall frame so portrait photos fill the screen; the shared
  // tile-to-frame morph only works between matching 4:3 boxes.
  const morph = useMediaQuery("(min-width: 640px)");

  useEffect(() => {
    if (index === null) return;
    const step = (delta: number) => onChange((index + delta + images.length) % images.length);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [index, images.length, onChange]);

  return (
    <AnimatePresence>
      {image && index !== null ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <motion.div
            {...(morph
              ? { layoutId: photoLayoutId(image.src), transition: layoutTransition }
              : { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.9 } })}
            style={{ borderRadius: 24 }}
            className={`relative overflow-hidden border border-white/10 bg-[#0b0e17] shadow-2xl shadow-black ${
              morph ? "aspect-4/3 w-[min(92vw,calc(78vh*4/3))]" : "h-[72vh] w-[92vw]"
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <Image src={image.src} alt={image.alt} fill sizes="92vw" className="object-contain" priority />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            {images.length > 1 ? (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => onChange((index - 1 + images.length) % images.length)}
                className="rounded-full border border-white/20 p-2 text-white transition hover:border-yellow-400 hover:text-yellow-400"
              >
                <ChevronLeft size={18} />
              </button>
            ) : null}
            <p className="min-w-24 text-center text-xs uppercase tracking-[0.2em] text-slate-300">
              {caption ? <span className="mr-2 text-yellow-400">{caption}</span> : null}
              {index + 1} / {images.length}
            </p>
            {images.length > 1 ? (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChange((index + 1) % images.length)}
                className="rounded-full border border-white/20 p-2 text-white transition hover:border-yellow-400 hover:text-yellow-400"
              >
                <ChevronRight size={18} />
              </button>
            ) : null}
            <button
              type="button"
              aria-label="Close"
              onClick={() => onChange(null)}
              className="rounded-full border border-white/20 p-2 text-white transition hover:border-yellow-400 hover:text-yellow-400"
            >
              <X size={18} />
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
