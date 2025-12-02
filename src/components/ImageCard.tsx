import { useState } from "react";
import type { Photo } from "../types/photo";

interface ImageCardProps {
  photo: Photo;
}

export default function ImageCard({ photo }: ImageCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <figure className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-100">
      <div className="relative overflow-hidden aspect-4/3 bg-linear-to-br from-amber-100 to-orange-100">
        {/* Skeleton loading */}
        {!isLoaded && (
          <div className="absolute inset-0 animate-pulse bg-linear-to-br from-amber-200 to-orange-200" />
        )}

        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isLoaded ? "opacity-100 group-hover:scale-110" : "opacity-0"
          }`}
          style={{ willChange: "transform" }}
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-white text-sm font-medium">{photo.alt}</p>
        </div>
      </div>
      {photo.title && (
        <figcaption className="p-4 bg-linear-to-r from-amber-50 to-orange-50">
          <p className="text-sm font-semibold text-amber-900">{photo.title}</p>
          {photo.year && (
            <p className="text-xs text-amber-700 mt-1">{photo.year}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
