"use client";

import { useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { ImagePlaceholder } from "./ui";

/**
 * Image en remplissage d'un cadre au ratio fixe.
 * Sans image, ou si elle ne se charge pas, affiche le cadre en pointillés de la maquette.
 */
export function Photo({
  src,
  alt,
  placeholder,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  placeholder: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <ImagePlaceholder label={placeholder} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-tint ${className}`}>
      <Image
        src={asset(src)}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
