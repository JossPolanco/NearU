import { touchHover, tapFeedback, mobileSpring } from "@/utils/motion";
import { MOODS_MALE, MOODS_FEMALE } from "@/utils/getMoods";
import { motion } from "motion/react";
import { useState } from "react";

const ALL_MOODS = [
	...MOODS_MALE.map((mood) => ({ ...mood, gender: "male", key: `male-${mood.title}` })),
	...MOODS_FEMALE.map((mood) => ({ ...mood, gender: "female", key: `female-${mood.title}` })),
];

const FILTERS = [
	{ id: "all", label: "Todos" },
	{ id: "stickers", label: "Solo stickers" },
	{ id: "male", label: "Male" },
	{ id: "female", label: "Female" },
];

export default function MoodStickersGallery() {
	const [filter, setFilter] = useState("all");
	const [selectedKey, setSelectedKey] = useState(null);
	const [brokenImages, setBrokenImages] = useState({});

	const filteredMoods = ALL_MOODS.filter((mood) => {
		if (filter === "stickers") return Boolean(mood.photo);
		if (filter === "male") return mood.gender === "male";
		if (filter === "female") return mood.gender === "female";
		return true;
	});

	const totalStickers = ALL_MOODS.filter((m) => Boolean(m.photo)).length;

	return (
		<div className="space-y-4 p-4 bg-base-100/60 dark:bg-base-900/40 rounded-3xl border border-base-200/90 dark:border-base-800/60 shadow-xs">
			<div className="flex items-center justify-between gap-2">
				<div>
					<p className="text-xs font-bold text-primary uppercase tracking-wider">
						Galería de Moods y Stickers
					</p>
					<p className="text-[11px] text-base-content/60 mt-0.5">
						{filteredMoods.length} mostrados · {totalStickers} con sticker ({ALL_MOODS.length} total)
					</p>
				</div>
			</div>

			{/* Filtros */}
			<div className="flex flex-wrap gap-1.5">
				{FILTERS.map((item) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setFilter(item.id)}
						className={`btn btn-xs rounded-full cursor-pointer ${filter === item.id
							? "btn-primary text-white"
							: "btn-ghost bg-base-200/60 dark:bg-base-800/50 text-base-content/75"
							}`}
					>
						{item.label}
					</button>
				))}
			</div>

			{/* Grid estilo MoodSelector */}
			<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full">
				{filteredMoods.map((mood) => {
					const isSelected = selectedKey === mood.key;
					const isBroken = brokenImages[mood.key];

					return (
						<motion.button
							key={mood.key}
							type="button"
							onClick={() => setSelectedKey(isSelected ? null : mood.key)}
							whileHover={touchHover({ scale: 1.04, y: -2 })}
							whileTap={tapFeedback.card}
							animate={{ scale: isSelected ? 1.02 : 1 }}
							transition={mobileSpring}
							className={`
                                relative flex flex-col items-center justify-center py-3 px-2 rounded-2xl border
                                min-h-32 sm:min-h-36 focus:outline-none cursor-pointer
                                ${isSelected
									? `${mood.className || "border-primary bg-primary/10 text-primary"} ring-2 ring-primary/30 shadow-xs font-bold`
									: "border-base-200/90 dark:border-base-800 bg-base-100/80 dark:bg-base-900/30 text-base-content/75 md:hover:border-base-300 dark:md:hover:border-base-750 md:hover:bg-base-200/40"
								}
                            `}
						>
							{/* Etiqueta de género */}
							<span
								className={`absolute top-2 right-2 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full ${mood.gender === "female"
									? "bg-pink-500/15 text-pink-500 border border-pink-500/25"
									: "bg-sky-500/15 text-sky-500 border border-sky-500/25"
									}`}
							>
								{mood.gender === "female" ? "F" : "M"}
							</span>

							<div className={`w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center mb-1.5 transition-transform duration-200 ${isSelected ? "scale-105" : ""}`}>
								{mood.photo && !isBroken ? (
									<img
										src={mood.photo}
										alt={`${mood.title} (${mood.gender})`}
										onError={() =>
											setBrokenImages((prev) => ({ ...prev, [mood.key]: true }))
										}
										className="w-full h-full object-contain drop-shadow-sm select-none"
									/>
								) : isBroken ? (
									<span className="text-[11px] font-bold text-error text-center px-1">
										Error al cargar
									</span>
								) : (
									<span className="text-4xl sm:text-5xl leading-none select-none" role="img" aria-label={mood.title}>
										{mood.emoji}
									</span>
								)}
							</div>

							<span className={`text-xs sm:text-sm font-semibold tracking-wide text-center truncate w-full px-1 select-none ${isSelected ? "font-bold" : ""}`}>
								{mood.title}
							</span>
						</motion.button>
					);
				})}
			</div>
		</div>
	);
}
