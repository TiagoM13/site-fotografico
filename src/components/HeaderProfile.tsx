import Avatar from "./Avatar";

interface HeaderProfileProps {
  name: string;
  src: string;
  alt: string;
}

export default function HeaderProfile({ name, src, alt }: HeaderProfileProps) {
  return (
    <div className="flex flex-col items-center gap-6 bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-amber-100">
      <Avatar src={src} alt={alt} />
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-linear-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
          {name}
        </h1>
        <p className="text-sm text-amber-600 mt-2 tracking-wider uppercase font-medium">
          Influencer Digital
        </p>
      </div>
    </div>
  );
}
