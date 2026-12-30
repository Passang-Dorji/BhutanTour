import Link from "next/link";
import { tours } from "./tours/tourData";

export default function Tours() {
	return (
		<section id="tours" className="bg-sky-50 py-20">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="mb-12 text-center">
					<h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
						Explore Our Tours
					</h2>
					<p className="text-xl text-gray-600">
						Discover Bhutan with a thoughtfully planned itinerary.
					</p>
				</div>
				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{tours.map((tour) => (
						<article
							key={tour.slug}
							className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg"
						>
							<div
								className="h-60 bg-cover bg-center"
								style={{ backgroundImage: `url(${tour.image})` }}
								aria-hidden="true"
							/>
							<div className="flex flex-1 flex-col p-6">
								<p className="mb-2 text-sm font-semibold uppercase tracking-wider text-sky-700">
									{tour.duration}
								</p>
								<h3 className="mb-3 text-xl font-bold text-[#1f455d]">
									{tour.title}
								</h3>
								<p className="mb-4 flex-1 text-gray-600">{tour.description}</p>
								<p className="mb-5 font-semibold text-[#1f455d]">
									From {tour.prices[0].amount} per person
								</p>
								<Link
									href={`/tours/${tour.slug}`}
									className="rounded-full bg-[#1f455d] px-5 py-3 text-center font-semibold text-white hover:bg-[#5a8894]"
								>
									View itinerary
									<span className="sr-only"> for {tour.title}</span>
								</Link>
							</div>
						</article>
					))}
					<article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg">
						<div
							className="h-60 bg-cover bg-center"
							style={{ backgroundImage: "url(/fest1.jpeg)" }}
							aria-hidden="true"
						/>
						<div className="flex flex-1 flex-col p-6">
							<p className="mb-2 text-sm font-semibold uppercase tracking-wider text-sky-700">
								Flexible itinerary
							</p>
							<h3 className="mb-3 text-xl font-bold text-[#1f455d]">
								Flexible Festival Tour
							</h3>
							<p className="mb-5 flex-1 text-gray-600">
								Experience Bhutanese festivals, cultural heritage and Himalayan
								scenery on a journey tailored to your travel dates.
							</p>
							<Link
								href="/tours/festival-package"
								className="rounded-full bg-[#1f455d] px-5 py-3 text-center font-semibold text-white hover:bg-[#5a8894]"
							>
								View festival package
							</Link>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
