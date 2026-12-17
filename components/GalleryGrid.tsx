"use client";

import { galleryImages } from "@/lib/siteData";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Lightbox, { photoLayoutId } from "./Lightbox";

type GalleryImage = {
  src: string;
  alt: string;
};

export default function GalleryGrid({
  images = galleryImages,
}: {
  images?: GalleryImage[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <motion.button
            type="button"
            key={image.src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setActiveIndex(index)}
            className="hover-card reveal-soft group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <motion.div
              layoutId={photoLayoutId(image.src)}
              style={{ borderRadius: 16 }}
              className="relative aspect-4/3 overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </motion.div>
            <div className="absolute inset-0 bg-black/20 opacity-0 transition group-hover:opacity-100" />
            <div className="absolute bottom-4 left-4 text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-yellow-400">
                View
              </p>
              <p className="text-sm font-semibold text-white">{image.alt}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox images={images} index={activeIndex} onChange={setActiveIndex} caption="Gallery Highlight" />
    </div>
  );
}
