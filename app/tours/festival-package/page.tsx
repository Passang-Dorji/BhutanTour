import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Flexible Festival Tour | Himalayan Sky View Tours",
	description:
		"Explore Bhutan's festivals, cultural heritage and Himalayan landscapes on a flexible festival tour.",
};

const festivals = [
	["Punakha Dromchoe", "Punakha Dzong, Punakha", "13–15 February"],
	["Punakha Tshechu", "Punakha Dzong, Punakha", "16–18 February"],
	["Talo Tshechu", "Talo Gonpa, Punakha", "16–18 March"],
	[
		"Paro Tshechu",
		"Rinpung Dzong, Paro",
		"18–22 March · Thongdral on the last day",
	],
	["Rhododendron Festival", "Lamperi Botanical Park, Thimphu", "22–23 April"],
	["Thimphu Drubchen", "Tashi Chhodzong, Thimphu", "5 October"],
	["Wangdue Tshechu", "Wangduephodrang", "8–10 October"],
	["Thimphu Tshechu", "Tashi Chhodzong, Thimphu", "10–12 October"],
	[
		"Gangtey Tshechu",
		"Gangtey Gonpa, Wangduephodrang",
		"13–15 October · Thongdral on the last day",
	],
	["Jakar Tshechu", "Jakar Dzong, Choekhor, Bumthang", "6–9 November"],
	["Haa Tshechu", "Lhakhang Karpo, Haa", "6–8 November"],
	["Dechenphu Tshechu", "Dechenphu Lhakhang, Thimphu", "8 November"],
	[
		"Black Necked Crane Festival",
		"Gangtey Gonpa, Phobjikha, Wangduephodrang",
		"11 November",
	],
	["Druk Wangyel Tshechu", "Dochula, Thimphu", "13 December"],
];

const images = [
	{ src: "/fest1.jpeg", alt: "festivals" },
	{ src: "/fest2.jpeg", alt: "festivals" },
	{ src: "/parofestival.jpeg", alt: "festivals" },
];

export default function FestivalPackagePage() {
	return (
		<main className="min-h-screen bg-sky-50 text-slate-800">
			<div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
				<Link
					href="/#tours"
					className="mb-8 inline-block font-semibold text-[#1f455d] hover:underline"
				>
					← Back to tours
				</Link>
				<header className="mb-8">
					<p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-700">
						A journey shaped around you
					</p>
					<h1 className="mb-4 text-4xl font-bold text-[#1f455d] md:text-5xl">
						Flexible Festival Tour
					</h1>
					<p className="max-w-3xl text-lg leading-relaxed text-slate-600">
						Culture, festivals, heritage &amp; Himalayan beauty
					</p>
				</header>
				<div className="mb-12 grid gap-4 sm:grid-cols-3">
					{images.map((image, index) => (
						<div
							key={image.src}
							className="relative aspect-[4/3] overflow-hidden rounded-2xl"
						>
							<Image
								src={image.src}
								alt={image.alt}
								fill
								priority={index === 0}
								sizes="(max-width: 640px) 100vw, 33vw"
								className="object-cover"
							/>
						</div>
					))}
				</div>
				<div className="grid gap-10 lg:grid-cols-[1fr_320px]">
					<div className="space-y-12">
						<section>
							<h2 className="mb-4 text-3xl font-bold text-[#1f455d]">
								A festival tour, your way
							</h2>
							<div className="space-y-4 leading-relaxed text-slate-600">
								<p>
									Choose a festival to suit your travel dates and interests. We
									can build dedicated festival time into your itinerary while
									maintaining the main sightseeing experience.
								</p>
								<p>
									This flexible cultural and festival tour can be arranged
									throughout the year, with adjustments according to the
									festival calendar.
								</p>
								<p>
									<strong className="text-slate-800">Places covered:</strong>{" "}
									According to your choice of festival.
								</p>
							</div>
						</section>
						<section>
							<h2 className="mb-4 text-3xl font-bold text-[#1f455d]">
								Tour highlights
							</h2>
							<ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
								<li>Traditional Bhutanese festival celebrations.</li>
								<li>Thimphu city sightseeing.</li>
								<li>Paro cultural sightseeing.</li>
								<li>Punakha scenic exploration.</li>
								<li>Traditional mask dances and religious ceremonies.</li>
								<li>Himalayan landscapes and local experiences.</li>
							</ul>
						</section>
					</div>
					<aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
						<h2 className="mb-3 text-2xl font-bold text-[#1f455d]">
							Plan your festival tour
						</h2>
						<p className="mb-5 leading-relaxed text-slate-600">
							Tell us your travel dates and the festivals you are interested in,
							and we can help plan your journey.
						</p>
						<a
							href="mailto:drukkinley1989@gmail.com?subject=Flexible%20Festival%20Tour%20Enquiry"
							className="block rounded-full bg-[#1f455d] px-5 py-3 text-center font-semibold text-white hover:bg-[#5a8894]"
						>
							Enquire about this tour
						</a>
					</aside>
				</div>
				<section className="mt-16">
					<p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-700">
						Tentative festival dates · 2027
					</p>
					<h2 className="mb-4 text-3xl font-bold text-[#1f455d]">
						Bhutan Festival Calendar
					</h2>
					<p className="mb-6 text-slate-600">
						Arranged chronologically by festival start date. Dates are
						tentative.
					</p>
					<div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
						<table className="w-full min-w-[640px] text-left text-sm sm:text-base">
							<thead className="bg-[#1f455d] text-white">
								<tr>
									<th scope="col" className="px-4 py-4">
										No.
									</th>
									<th scope="col" className="px-4 py-4">
										Festival
									</th>
									<th scope="col" className="px-4 py-4">
										Place
									</th>
									<th scope="col" className="px-4 py-4">
										Date
									</th>
								</tr>
							</thead>
							<tbody>
								{festivals.map(([name, place, date], index) => (
									<tr
										key={name}
										className="border-b border-slate-100 last:border-0"
									>
										<td className="px-4 py-4 text-slate-600">{index + 1}</td>
										<th
											scope="row"
											className="px-4 py-4 font-semibold text-[#1f455d]"
										>
											{name}
										</th>
										<td className="px-4 py-4 text-slate-600">{place}</td>
										<td className="px-4 py-4 text-slate-600">{date}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>
			</div>
		</main>
	);
}
