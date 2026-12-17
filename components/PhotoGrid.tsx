"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Lightbox, { photoLayoutId, type LightboxImage } from "./Lightbox";

/** Photo tiles that expand into a full-screen lightbox when tapped. */
export default function PhotoGrid({ images }: { images: LightboxImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            type="button"
            key={image.src}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open photo ${index + 1}`}
            className="hover-card reveal-soft group relative cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <motion.div
              layoutId={photoLayoutId(image.src)}
              style={{ borderRadius: 16 }}
              className="relative aspect-4/3 overflow-hidden bg-black/20"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-contain"
              />
            </motion.div>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={activeIndex} onChange={setActiveIndex} />
    </>
  );
}
