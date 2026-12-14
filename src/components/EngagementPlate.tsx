"use client";

import Image from "next/image";
import type { EngagementPlateType, ImageAssetRef } from "@/types/gvs";

interface EngagementPlateProps {
  plateType: EngagementPlateType;
  coverImage?: ImageAssetRef;
  label?: string;
}

/**
 * Displays the daylight architectural visual associated with each practice focus area.
 */
export function EngagementPlate({
  plateType,
  coverImage,
  label,
}: EngagementPlateProps) {
  if (coverImage) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-mist">
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          width={coverImage.width}
          height={coverImage.height}
          loading="eager"
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-mint via-pure to-mist p-6"
      aria-label={label ?? plateType}
    >
      <div className="h-24 w-24 rounded-full border border-forest/20 bg-pure/80" />
    </div>
  );
}
