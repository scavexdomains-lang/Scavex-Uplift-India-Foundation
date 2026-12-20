"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Info, X } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/data/foundation";

export interface GalleryDisplayItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  isRepresentative: boolean;
  aspect?: "landscape" | "portrait" | "square" | "wide";
}

export function GalleryExperience({
  initialItems,
}: {
  initialItems: GalleryDisplayItem[];
}) {
  const [items, setItems] = useState<GalleryDisplayItem[]>(initialItems);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/gallery")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.items?.length) return;
        const dynamicItems: GalleryDisplayItem[] = data.items.map(
          (item: {
            id: number;
            title: string;
            category: string;
            caption: string;
            mediaUrl: string;
            mediaType: "image" | "video";
            isRepresentative: boolean;
          }) => ({
            id: `db-${item.id}`,
            title: item.title,
            category: item.category,
            caption: item.caption,
            mediaUrl: item.mediaUrl,
            mediaType: item.mediaType,
            isRepresentative: item.isRepresentative,
            aspect: "landscape",
          })
        );
        setItems([...dynamicItems, ...initialItems]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialItems]);

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeLightbox = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setActiveIndex(null);
  };

  const goPrev = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (activeIndex === null || filtered.length === 0) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="space-y-10">
      {/* Transparency Banner */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#EAF0E9] border border-[#087D58]/20 flex items-start gap-3 text-sm text-[#123C32]">
        <Info className="w-5 h-5 text-[#087D58] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Editorial Transparency:</strong> Items marked{" "}
          <em>Representative Thematic Visual</em> illustrate the foundation&apos;s charitable
          focus areas and do not depict past completed projects. Verified photographs and videos from
          foundation activities are published directly through the foundation&apos;s media archive.
        </p>
      </div>

      {/* Category Filter Strip */}
      <div role="region" aria-label="Gallery category filters" className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory("All");
            setActiveIndex(null);
          }}
          aria-pressed={selectedCategory === "All"}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-colors ${
            selectedCategory === "All"
              ? "bg-[#123C32] text-white"
              : "bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/15 hover:bg-[#EAF0E9]"
          }`}
        >
          All Categories ({items.length})
        </button>

        {GALLERY_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              aria-pressed={active}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#087D58] text-white"
                  : "bg-[#F8F7F2] text-[#252B29] border border-[#123C32]/12 hover:bg-[#EAF0E9] hover:text-[#123C32]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Masonry Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-12 text-center space-y-3">
          <h2 className="font-display font-bold text-xl text-[#123C32]">
            No Published Media in This Category Yet
          </h2>
          <p className="text-sm text-[#252B29]/75 max-w-md mx-auto">
            Authentic photographs and videos for {selectedCategory} will appear here as foundation
            activities are documented and published.
          </p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => {
            const heightClass =
              item.aspect === "portrait"
                ? "h-[340px]"
                : item.aspect === "wide"
                  ? "h-[230px]"
                  : item.aspect === "square"
                    ? "h-[290px]"
                    : "h-[260px]";

            return (
              <figure
                key={item.id}
                className="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative bg-[#123C32]">
                  {item.mediaType === "video" ? (
                    <video
                      src={item.mediaUrl}
                      controls
                      preload="metadata"
                      className={`w-full ${heightClass} object-cover`}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => openLightbox(idx)}
                      aria-label={`View full-screen image: ${item.title}`}
                      className="block w-full text-left relative overflow-hidden cursor-zoom-in"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.mediaUrl}
                        alt={`${item.title} — ${item.caption}`}
                        loading="lazy"
                        className={`w-full ${heightClass} object-cover group-hover:scale-[1.03] transition-transform duration-500`}
                      />
                      <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#123C32]/80 text-white flex items-center justify-center opacity-90 group-hover:bg-[#C6A052] group-hover:text-[#123C32] transition-colors">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>
                  )}

                  <span
                    className={`absolute bottom-3 left-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      item.isRepresentative
                        ? "bg-[#123C32]/85 text-[#E9D8AE] border border-[#C6A052]/40"
                        : "bg-[#087D58] text-white"
                    }`}
                  >
                    {item.isRepresentative ? "Representative Thematic Visual" : "Foundation Archive"}
                  </span>
                </div>

                <figcaption className="p-5 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#087D58]">
                    {item.category}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#123C32]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#252B29]/80 leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {/* Native <dialog> Full-Screen Lightbox (Light Editorial Frame) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        className="m-auto max-w-5xl w-[94vw] rounded-3xl bg-white text-[#252B29] border border-[#C6A052]/40 p-0 overflow-hidden shadow-2xl backdrop:bg-[#123C32]/50 backdrop:backdrop-blur-md"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 bg-[#F8F7F2] border-b border-[#123C32]/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#087D58]">
                  {activeItem.category}
                </p>
                <h2 id="lightbox-title" className="font-display font-bold text-lg text-[#123C32]">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close image viewer"
                className="w-10 h-10 rounded-lg bg-white border border-[#123C32]/15 hover:bg-[#EAF0E9] flex items-center justify-center text-[#123C32]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F8F7F2] flex items-center justify-center max-h-[68vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.mediaUrl}
                alt={`${activeItem.title} — ${activeItem.caption}`}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32] hover:bg-[#087D58] hover:text-white flex items-center justify-center shadow transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32] hover:bg-[#087D58] hover:text-white flex items-center justify-center shadow transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#252B29]/80">
              <p className="leading-relaxed">{activeItem.caption}</p>
              <span className="font-mono font-bold text-[#087D58] shrink-0">
                {(activeIndex ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
