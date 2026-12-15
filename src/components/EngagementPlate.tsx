"use client";

import Image from "next/image";
import { SystemsBlueprintPlate } from "@/components/SystemsBlueprintPlate";
import type { EngagementPlateType, ImageAssetRef } from "@/types/gvs";

interface EngagementPlateProps {
  plateType: EngagementPlateType;
  coverImage?: ImageAssetRef;
  label?: string;
}

/**
 * Displays tactile 35mm macro photography or live software system schematics.
 */
export function EngagementPlate({
  plateType,
  coverImage,
  label,
}: EngagementPlateProps) {
  if (plateType === "software-systems") {
    return <SystemsBlueprintPlate label={label} />;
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
    <div
      className="relative flex h-full w-full items-center justify-center bg-mist p-6"
      aria-label={label ?? plateType}
    >
      <div className="h-24 w-24 border border-forest/25 bg-pure" />
    </div>
  );
}
