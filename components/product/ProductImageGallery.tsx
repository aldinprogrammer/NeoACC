'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function ProductImageGallery({ images, title }: { images: string[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6 sticky top-24">
      {/* Thumbnail list */}
      <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:h-[500px] pb-2 lg:pb-0 hide-scrollbar w-full lg:w-24 shrink-0">
        {images.map((image, index) => (
          <button
            key={index}
            className={cn(
              "relative flex-shrink-0 h-20 w-20 lg:w-full lg:h-24 rounded-lg overflow-hidden border-2 transition-all",
              activeIndex === index ? "border-peach opacity-100" : "border-transparent opacity-60 hover:opacity-100"
            )}
            onClick={() => setActiveIndex(index)}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="96px"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full flex-1 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={images[activeIndex]}
              alt={`${title} view ${activeIndex + 1}`}
              fill
              priority
              className="object-cover object-center"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
