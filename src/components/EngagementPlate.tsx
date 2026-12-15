"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { SystemsBlueprintPlate } from "@/components/SystemsBlueprintPlate";
import type { EngagementPlateType, ImageAssetRef } from "@/types/gvs";

interface EngagementPlateProps {
  plateType: EngagementPlateType;
  coverImage?: ImageAssetRef;
  label?: string;
  hasHotelVideo?: boolean;
  hasTransportVideo?: boolean;
}

interface ViewportCinemaProps {
  videoSrc: string;
  posterSrc: string;
  ariaLabel: string;
}

/**
 * Plays ambient architectural film only while intersecting the viewport and when
 * reduced-motion is disabled, preserving mobile battery and decode budget.
 */
function ViewportCinema({ videoSrc, posterSrc, ariaLabel }: ViewportCinemaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-mist">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={posterSrc}
        aria-label={ariaLabel}
        className="h-full w-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </div>
  );
}

/**
 * Displays tactile 35mm architectural photography, Google Flow cinema loop
 * (when available), or interactive software product canvas.
 */
export function EngagementPlate({
  plateType,
  coverImage,
  label,
  hasHotelVideo = false,
  hasTransportVideo = false,
}: EngagementPlateProps) {
  const prefersReducedMotion = useReducedMotion();

  if (plateType === "software-systems") {
    return <SystemsBlueprintPlate label={label} />;
  }

  if (!prefersReducedMotion) {
    if (plateType === "hotel-advisory" && hasHotelVideo) {
      return (
        <ViewportCinema
          videoSrc="/videos/hotel-macro.mp4"
          posterSrc={coverImage?.src ?? "/images/editorial-hotel.jpg"}
          ariaLabel={
            coverImage?.alt ??
            "Sunlit Scandinavian boutique hotel reception and lounge with fluted oak counter and deep forest-green seating"
          }
        />
      );
    }

    if (plateType === "transport-operations" && hasTransportVideo) {
      return (
        <ViewportCinema
          videoSrc="/videos/transport-cinema.mp4"
          posterSrc={coverImage?.src ?? "/images/editorial-transport.jpg"}
          ariaLabel={
            coverImage?.alt ??
            "Modern European clean-mobility transport hub with white and deep forest-green electric fleet shuttles in morning daylight"
          }
        />
      );
    }
  }

  if (coverImage) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-mist">
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          width={coverImage.width}
          height={coverImage.height}
          loading="eager"
          sizes="(max-width: 768px) 100vw, 58vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-mist p-6">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-sage">
        {label ?? "Architectural Study"}
      </span>
    </div>
  );
}
