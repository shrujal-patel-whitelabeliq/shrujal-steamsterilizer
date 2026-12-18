"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { observeOnce } from "@/lib/observe";

export function GallerySection() {
  // Only true once the video has actually played, so the big play button stays
  // available if the browser refuses to autoplay.
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  /**
   * Starts itself when it scrolls into view rather than using the autoplay
   * attribute: the file is 13 MB, and autoplay would download it for every
   * visitor, including those who never scroll this far. Reduced-motion visitors
   * get the first frame and the play button instead.
   */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return observeOnce(video, () => {
      // Refused autoplay (some mobile/data-saver settings) leaves the play button up
      video.play().catch(() => {});
    });
  }, []);

  const playVideo = () => videoRef.current?.play();

  return (
    <section id="gallery" aria-label="JB Brothers company video" className="relative bg-indigo-950">
      {/* Full-width company video from the live homepage gallery */}
      <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-[clamp(540px,85vh,940px)]">
        <video
          ref={videoRef}
          /* Decorative: silent, no controls, and it ignores the pointer entirely, so
             there is nothing to click, right-click or download from. */
          className="pointer-events-none absolute inset-0 size-full object-cover"
          src="/media/jb-brothers.mp4"
          poster="/media/jb-brothers-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setStarted(true)}
          aria-label="JB Brothers company video"
        />
        {!started && (
          <button
            type="button"
            onClick={playVideo}
            className="group absolute inset-0 flex items-center justify-center bg-indigo-950/40 transition-colors hover:bg-indigo-950/20"
            aria-label="Play JB Brothers company video"
          >
            <span className="relative flex size-24 items-center justify-center rounded-full bg-brand-cyan text-white transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 sm:size-28">
              <span aria-hidden="true" className="absolute inset-0 rounded-full border border-white/50 transition-transform duration-700 group-hover:scale-125" />
              <Play aria-hidden="true" className="ml-1 size-9 fill-current" />
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
