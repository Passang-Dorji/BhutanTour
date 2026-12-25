"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { destinations } from "./destinations/destinationData";

export default function Destinations() {
	const [visibleCount, setVisibleCount] = useState(3);
	const isAllVisible = visibleCount >= destinations.length;

	return (
		<section className="py-20 bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16">
					<h2 className="text-2xl md:text-5xl lg:text-4xl font-bold text-gray-900 mb-4">
						Popular Destinations
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Discover our most sought-after destinations that offer unforgettable
						experiences
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{destinations.slice(0, visibleCount).map((destination) => (
						<article
							key={destination.slug}
							className="group flex flex-col bg-white/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
						>
							<div
								className="h-64 bg-[#1f455d] bg-cover bg-center"
								style={
									destination.photos[0]
										? { backgroundImage: `url(${destination.photos[0].src})` }
										: undefined
								}
								aria-hidden="true"
							/>
							<div className="p-6 flex flex-col flex-1">
								<div className="flex items-center gap-2 mb-3">
									<MapPin className="h-4 w-4 text-blue-600" />
									<h3 className="text-xl font-semibold text-gray-900">
										{destination.name}
									</h3>
								</div>
								<p className="text-gray-600 mb-6 leading-relaxed flex-1">
									{destination.description}
								</p>
								<Link
									href={`/destinations/${destination.slug}`}
									className="block text-center w-full bg-[#1f455d] text-white py-3 rounded-full font-semibold hover:bg-[#5a8894] hover:text-black transition-colors"
								>
									Learn More{" "}
									<span className="sr-only">about {destination.name}</span>
								</Link>
							</div>
						</article>
					))}
				</div>
				<div className="text-center mt-12">
					<button
						onClick={() =>
							setVisibleCount(
								isAllVisible
									? 3
									: Math.min(visibleCount + 3, destinations.length),
							)
						}
						className="bg-[#1f455d] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#5a8894] hover:text-black transition-colors"
					>
						{isAllVisible ? "View Less" : "View More Destinations"}
					</button>
				</div>
			</div>
		</section>
	);
}
