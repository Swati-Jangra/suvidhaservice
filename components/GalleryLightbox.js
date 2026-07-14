"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/content";

export default function GalleryLightbox() {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="gallery-grid">
        {galleryImages.map(([alt, src]) => (
          <button className="gallery-item" key={src} type="button" onClick={() => setActive({ alt, src })}>
            <Image src={src} alt={alt} width={900} height={620} />
          </button>
        ))}
      </div>
      {active ? (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Gallery image preview" onClick={() => setActive(null)}>
          <button type="button" aria-label="Close gallery preview" onClick={() => setActive(null)}>×</button>
          <Image src={active.src} alt={active.alt} width={1400} height={900} onClick={(event) => event.stopPropagation()} />
        </div>
      ) : null}
    </>
  );
}
