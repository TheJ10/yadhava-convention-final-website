import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
  category: string;
};

interface GalleryProps {
  images: readonly GalleryImage[];
  categories: readonly string[];
}

export default function Gallery({ images, categories }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? images
        : images.filter((img) => img.category === activeCategory),
    [images, activeCategory]
  );

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, goNext, goPrev]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      delta > 0 ? goPrev() : goNext();
    }
    touchStartX.current = null;
  };

  const active = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="gallery-root">
      <div className="gallery-filters" role="tablist" aria-label="Filter gallery by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className="gallery-filter"
            data-active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filtered.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={`gallery-cell gallery-cell-${i % 5}`}
            onClick={() => openLightbox(i)}
            aria-label={`Open image: ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image viewer"
          >
            Close
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={goPrev}
            aria-label="Previous image"
          >
            ‹
          </button>

          <figure className="lightbox-figure">
            <img src={active.src} alt={active.alt} />
            <figcaption>{active.category}</figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={goNext}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}

      <style>{`
        .gallery-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.5rem;
          margin-bottom: 2.5rem;
        }

        .gallery-filter {
          background: none;
          border: none;
          padding: 0.25rem 0;
          font-family: var(--font-body);
          font-size: 0.8125rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-basalt-700);
          cursor: pointer;
          border-bottom: 1px solid transparent;
          transition: color 0.25s ease, border-color 0.25s ease;
        }

        .gallery-filter:hover {
          color: var(--color-basalt-900);
        }

        .gallery-filter[data-active="true"] {
          color: var(--color-brass-500);
          border-color: var(--color-brass-500);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1rem;
        }

        @media (min-width: 1024px) {
          .gallery-grid {
            gap: 1.5rem;
          }
        }

        .gallery-cell {
          grid-column: span 6;
          padding: 0;
          border: none;
          background: none;
          cursor: pointer;
          overflow: hidden;
          display: block;
        }

        .gallery-cell img {
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          display: block;
          transition: transform 0.7s var(--ease-editorial);
        }

        .gallery-cell:hover img {
          transform: scale(1.035);
        }

        .gallery-cell:focus-visible {
          outline: 2px solid var(--color-brass-500);
          outline-offset: 3px;
        }

        @media (min-width: 768px) {
          .gallery-cell-0 { grid-column: span 4; }
          .gallery-cell-0 img { aspect-ratio: 4 / 5; }
          .gallery-cell-1 { grid-column: span 2; }
          .gallery-cell-1 img { aspect-ratio: 3 / 4; }
          .gallery-cell-2 { grid-column: span 3; }
          .gallery-cell-2 img { aspect-ratio: 1 / 1; }
          .gallery-cell-3 { grid-column: span 3; }
          .gallery-cell-3 img { aspect-ratio: 1 / 1; }
          .gallery-cell-4 { grid-column: span 6; }
          .gallery-cell-4 img { aspect-ratio: 16 / 9; }
        }

        .lightbox {
          position: fixed;
          inset: 0;
          z-index: 100;
          background-color: color-mix(in srgb, var(--color-basalt-950) 96%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-figure {
          margin: 0;
          max-width: 88vw;
          max-height: 82vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .lightbox-figure img {
          max-width: 88vw;
          max-height: 76vh;
          object-fit: contain;
        }

        .lightbox-figure figcaption {
          margin-top: 1rem;
          color: var(--color-stone-300);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .lightbox-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          color: var(--color-stone-200);
          font-family: var(--font-body);
          font-size: 0.8125rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
        }

        .lightbox-close:hover {
          color: var(--color-brass-300);
        }

        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--color-stone-200);
          font-size: 2.5rem;
          line-height: 1;
          cursor: pointer;
          padding: 0.5rem 1rem;
        }

        .lightbox-nav:hover {
          color: var(--color-brass-300);
        }

        .lightbox-prev { left: 0.5rem; }
        .lightbox-next { right: 0.5rem; }

        @media (max-width: 640px) {
          .lightbox-nav { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
