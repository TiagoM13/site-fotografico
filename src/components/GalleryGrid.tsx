import type { Photo } from "../types/photo";
import ImageCard from "./ImageCard";

interface GalleryGridProps {
	photos: Photo[];
}

export default function GalleryGrid({ photos }: GalleryGridProps) {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
			{photos.map((photo) => (
				<ImageCard key={photo.id} photo={photo} />
			))}
		</div>
	);
}
