"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryImage = { src: string; alt: string; width: number; height: number };

export function ImageGrid({ images }: { images: GalleryImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : images[index];
  const move = (by: number) => setIndex((i) => (i === null ? i : (i + by + images.length) % images.length));

  return (
    <>
      <div className="photos">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            className="photo"
            aria-label={`View larger: ${image.alt}`}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image {...image} alt={image.alt} sizes="(max-width: 800px) 50vw, 380px" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {current && (
          <>
            <Image key={current.src} {...current} alt={current.alt} sizes="94vw" />
            <div className="bar">
              <button type="button" className="icon-btn" aria-label="Previous photo" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <p className="text-center text-base">{current.alt}</p>
              <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => move(1)}>
                <ChevronRight />
              </button>
              <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current?.close()}>
                <X />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
