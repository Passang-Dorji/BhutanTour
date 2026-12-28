import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTour, tours } from "@/app/component/tours/tourData";

export function generateStaticParams() {
	return tours.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const tour = getTour((await params).slug);
	return {
		title: tour ? `${tour.title} | Himalayan Sky View Tours` : "Tour not found",
		description: tour?.description,
	};
}
export default async function TourPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const tour = getTour((await params).slug);
	if (!tour) notFound();
	const enquiry = `mailto:drukkinley1989@gmail.com?subject=${encodeURIComponent(`Enquiry: ${tour.title}`)}`;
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
						{tour.duration}
					</p>
					<h1 className="mb-4 text-4xl font-bold text-[#1f455d] md:text-5xl">
						{tour.title}
					</h1>
					<p className="max-w-3xl text-lg leading-relaxed text-slate-600">
						{tour.description}
					</p>
				</header>
				<div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{tour.images.map((image, index) => (
						<div
							key={`${image.src}-${index}`}
							className="relative aspect-[4/3] overflow-hidden rounded-2xl"
						>
							<Image
								src={image.src}
								alt={image.alt}
								fill
								priority={index === 0}
								sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
								className="object-cover"
							/>
						</div>
					))}
				</div>
				<div className="grid gap-10 lg:grid-cols-[1fr_320px]">
					<div className="space-y-12">
						<section>
							<h2 className="mb-4 text-3xl font-bold text-[#1f455d]">
								Tour overview
							</h2>
							<ul className="space-y-2 text-slate-600">
								<li>
									<strong>Overnights:</strong> {tour.nights}
								</li>
								<li>
									<strong>Transport:</strong> {tour.transport}
								</li>
								<li>
									<strong>Guide:</strong> {tour.guide}
								</li>
							</ul>
						</section>
						<section>
							<h2 className="mb-6 text-3xl font-bold text-[#1f455d]">
								Day-by-day itinerary
							</h2>
							<div className="space-y-5">
								{tour.days.map((day, i) => (
									<article
										key={day.title}
										className="rounded-2xl bg-white p-6 shadow-sm"
									>
										<p className="mb-1 text-sm font-bold uppercase tracking-wider text-sky-700">
											Day {i + 1}
										</p>
										<h3 className="mb-3 text-xl font-bold text-[#1f455d]">
											{day.title}
										</h3>
										{day.images && day.images.length > 0 && (
											<div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
												{day.images.map((image, index) => (
													<div
														key={`${image.src}-${index}`}
														className="relative aspect-[4/3] overflow-hidden rounded-xl"
													>
														<Image
															src={image.src}
															alt={image.alt}
															fill
															sizes="(max-width: 640px) 100vw, 400px"
															className="object-cover"
														/>
													</div>
												))}
											</div>
										)}
										<ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
											{day.activities.map((activity) => (
												<li key={activity}>{activity}</li>
											))}
										</ul>
										{day.overnight && (
											<p className="mt-4 font-semibold">
												Overnight: {day.overnight}
											</p>
										)}
									</article>
								))}
							</div>
						</section>
						<section className="grid gap-8 sm:grid-cols-2">
							{[
								{ title: "What's included", items: tour.included },
								{ title: "What's excluded", items: tour.excluded },
							].map((group) => (
								<div key={group.title}>
									<h2 className="mb-4 text-2xl font-bold text-[#1f455d]">
										{group.title}
									</h2>
									<ul className="list-disc space-y-2 pl-5 text-slate-600">
										{group.items.map((item) => (
											<li key={item}>{item}</li>
										))}
									</ul>
								</div>
							))}
						</section>
					</div>
					<aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
						<h2 className="mb-4 text-2xl font-bold text-[#1f455d]">
							Tour prices
						</h2>
						{tour.prices.map((price) => (
							<div key={price.label} className="mb-4">
								<p className="text-2xl font-bold">{price.amount}</p>
								<p className="text-sm text-slate-600">{price.label}</p>
							</div>
						))}
						<a
							href={enquiry}
							className="mt-3 block rounded-full bg-[#1f455d] px-5 py-3 text-center font-semibold text-white hover:bg-[#5a8894]"
						>
							Enquire about this tour
						</a>
					</aside>
				</div>
			</div>
		</main>
	);
}
