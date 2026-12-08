"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FilterChip } from "@/components/site/filter-chip";
import type { GalleryCategory, GalleryItem } from "@/content/types";

const filters: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "talks", label: "Leader talks" },
  { value: "battles", label: "Debates and battles" },
  { value: "videos", label: "Reels and clips" },
  { value: "workshops", label: "Workshops and meetups" },
];

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [openItem, setOpenItem] = useState<GalleryItem | null>(null);
  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter the gallery" className="flex flex-wrap gap-2">
        {filters.map((option) => {
          const active = option.value === filter;
          return (
            <FilterChip key={option.value} active={active} onClick={() => setFilter(option.value)}>
              {option.label}
            </FilterChip>
          );
        })}
      </div>

      <ul className="mt-6 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {visible.map((item) => (
          <li key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpenItem(item)}
              className="group block h-auto w-full overflow-hidden rounded-2xl bg-card p-0 text-left font-normal whitespace-normal ring-1 ring-border transition-shadow hover:bg-card hover:shadow-md"
            >
              <span className="relative block bg-muted">
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt=""
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full"
                  />
                ) : (
                  <>
                    <video src={`${item.src}#t=0.5`} preload="metadata" muted playsInline className="aspect-[9/16] w-full object-cover" aria-hidden />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-12 place-items-center rounded-full bg-background/90 shadow">
                        <Play className="size-5 translate-x-0.5" aria-hidden />
                      </span>
                    </span>
                  </>
                )}
              </span>
              <span className="block p-3">
                <span className="block text-sm font-semibold">{item.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{item.type === "video" ? "Video" : "Poster"}</span>
              </span>
            </Button>
          </li>
        ))}
      </ul>

      <Dialog open={openItem !== null} onOpenChange={(open) => !open && setOpenItem(null)}>
        <DialogContent className="sm:max-w-2xl">
          {openItem && (
            <>
              {openItem.type === "image" ? (
                <Image
                  src={openItem.src}
                  alt={openItem.title}
                  width={openItem.width}
                  height={openItem.height}
                  sizes="(min-width: 640px) 640px, 100vw"
                  className="mx-auto size-auto max-h-[60vh] rounded-lg"
                />
              ) : (
                <video src={openItem.src} controls autoPlay playsInline className="mx-auto max-h-[60vh] rounded-lg bg-foreground" />
              )}
              <DialogTitle className="text-lg font-semibold">{openItem.title}</DialogTitle>
              <DialogDescription>{openItem.body}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
