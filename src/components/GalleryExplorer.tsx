"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GALLERY_CATEGORIES, REPRESENTATIVE_GALLERY_ITEMS } from "@/data/foundation";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  mediaUrl: string;
  mediaType?: "image" | "video";
  isRepresentative?: boolean;
}

export default function GalleryExplorer() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [dbItems, setDbItems] = useState<GalleryItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.items?.length) setDbItems(data.items);
      })
      .catch(() => {});
  }, []);

  const allItems: GalleryItem[] = useMemo(
    () => [
      ...dbItems.slice().reverse(),
      ...REPRESENTATIVE_GALLERY_ITEMS.map((item) => ({
        ...item,
        mediaType: "image" as const,
        isRepresentative: true,
      })),
    ],
    [dbItems]
  );

  const visibleItems = useMemo(
    () =>
      selectedCat === "All"
        ? allItems
        : allItems.filter((item) => item.category === selectedCat),
    [allItems, selectedCat]
  );

  const imageItems = useMemo(
    () => visibleItems.filter((i) => i.mediaType !== "video"),
    [visibleItems]
  );

  const openLightbox = (item: GalleryItem) => {
    const idx = imageItems.findIndex((i) => i.mediaUrl === item.mediaUrl && i.title === item.title);
    if (idx >= 0) {
      setActiveIndex(idx);
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    }
  };

  const closeLightbox = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setActiveIndex(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null || !dialogRef.current?.open) return;
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + imageItems.length) % imageItems.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % imageItems.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, imageItems.length]);

  const activeItem = activeIndex !== null ? imageItems[activeIndex] : null;

  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-5 rounded-xl bg-[#EAF0E9] border border-[#087D58]/20 text-sm text-[#123C32]">
        <strong>Editorial Transparency:</strong> Items marked{" "}
        <em>Representative Thematic Visual</em> illustrate the foundation&apos;s charitable focus
        areas and do not depict past completed projects.
      </div>

      <div role="region" aria-label="Gallery category filters" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={selectedCat === "All"}
          onClick={() => setSelectedCat("All")}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-bold ${
            selectedCat === "All"
              ? "bg-[#123C32] text-white"
              : "bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/12 hover:bg-[#EAF0E9]"
          }`}
        >
          All Categories
        </button>
        {GALLERY_CATEGORIES.map((c) => {
          const active = selectedCat === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCat(c)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold ${
                active
                  ? "bg-[#123C32] text-white"
                  : "bg-[#F8F7F2] text-[#123C32] border border-[#123C32]/12 hover:bg-[#EAF0E9]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F7F2] border border-[#123C32]/15 p-12 text-center">
          <h2 className="font-display font-bold text-xl text-[#123C32]">
            No Published Media in This Category Yet
          </h2>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item) => (
            <figure
              key={`${item.id}-${item.title}`}
              className="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#123C32]/12 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative bg-[#123C32]">
                {item.mediaType === "video" ? (
                  <video
                    src={item.mediaUrl}
                    controls
                    preload="metadata"
                    className="w-full h-[260px] object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    aria-label={`View full-screen image: ${item.title}`}
                    className="block w-full text-left relative overflow-hidden cursor-zoom-in"
                  >
                    <img
                      src={item.mediaUrl}
                      alt={item.caption || item.title}
                      loading="lazy"
                      className="w-full h-[260px] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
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
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClose={() => setActiveIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        className="m-auto max-w-5xl w-[94vw] rounded-3xl bg-white text-[#252B29] border border-[#C6A052]/40 p-0 overflow-hidden shadow-2xl"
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
                className="w-10 h-10 rounded-lg bg-white border border-[#123C32]/15 text-[#123C32]"
              >
                &times;
              </button>
            </div>
            <div className="relative bg-[#F8F7F2] flex items-center justify-center max-h-[68vh]">
              <img
                src={activeItem.mediaUrl}
                alt={activeItem.caption || activeItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + imageItems.length) % imageItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32]"
              >
                &lsaquo;
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % imageItems.length))
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#123C32]/20 text-[#123C32]"
              >
                &rsaquo;
              </button>
            </div>
            <div className="px-6 py-4 bg-white border-t border-[#123C32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#252B29]/80">
              <p>{activeItem.caption}</p>
              <span className="font-mono font-bold text-[#087D58] shrink-0">
                {(activeIndex ?? 0) + 1} / {imageItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
