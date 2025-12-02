interface AvatarProps {
  src: string;
  alt: string;
}

export default function Avatar({ src, alt }: AvatarProps) {
  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-full bg-linear-to-br from-amber-400 to-orange-600 blur-md opacity-60" />
      <img
        src={src}
        alt={alt}
        className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl ring-2 ring-amber-200"
      />
    </div>
  );
}
