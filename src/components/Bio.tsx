interface BioProps {
	text: string;
}

export default function Bio({ text }: BioProps) {
	return (
		<div className="max-w-2xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-md border border-stone-200">
			<p className="text-center text-gray-700 leading-relaxed text-lg">
				{text}
			</p>
			<div className="flex gap-2 justify-center mt-4">
				<span className="w-2 h-2 rounded-full bg-amber-500" />
				<span className="w-2 h-2 rounded-full bg-orange-500" />
				<span className="w-2 h-2 rounded-full bg-amber-600" />
			</div>
		</div>
	);
}
