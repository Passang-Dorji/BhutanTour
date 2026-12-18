"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { TextRoll } from "@/components/motion-primitives/text-roll";

export default function HomePage() {
	const images = [
		"/taktshang.jpeg",
		"/punadzong1.jpeg",
		"/dochula.jpg",
		"/punadzongnight.jpeg",
		"/kajichortoen.jpeg",
		"/gasa.jpeg",
	];
	const [index, setIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setIndex((prev) => (prev + 1) % images.length);
		}, 5000);
		return () => clearInterval(interval);
	}, []);

	return (
		<div className="relative h-[100svh] w-full overflow-hidden font-sans">
			<div className="absolute inset-0">
				{images.map((src, i) => (
					<Image
						key={i}
						src={src}
						alt="background"
						fill
						className={`object-cover transition-opacity duration-1000 ${
							i === index ? "opacity-100" : "opacity-0"
						}`}
						priority={i === 0}
					/>
				))}
			</div>

			<div className="absolute inset-0 bg-black/20" />

			<main className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-end gap-4 px-4 pb-8 sm:pb-12 text-center">
				<ul className="font-mono bg-gray-900/50 p-4 text-white">
					<li className="mb-2 text-lg sm:text-2xl font-extrabold">
						<TextRoll>Himalayan Sky View Tours</TextRoll>
					</li>

					<li className="border-t pt-2 text-sm sm:text-xl font-extrabold">
						<TextRoll>Your Gateway to the</TextRoll>
					</li>

					<li className="text-sm sm:text-xl font-extrabold">
						<TextRoll>Kingdom of Happiness!</TextRoll>
					</li>
				</ul>

				<a
					href="mailto:drukkinley1989@gmail.com?subject=Tour%20Booking%20Request"
					className="border-2 border-white rounded-full px-6 py-2 bg-gray-600/60 hover:bg-gray-700/80 transition text-white font-bold"
				>
					BOOK NOW
				</a>
			</main>
		</div>
	);
}
