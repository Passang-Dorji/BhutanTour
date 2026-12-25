import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
	destinations,
	getDestination,
} from "@/app/component/destinations/destinationData";

export function generateStaticParams() {
	return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const destination = getDestination((await params).slug);
	return {
		title: destination
			? `${destination.name} | Himalayan Sky View Tours`
			: "Destination not found",
		description: destination?.description,
	};
}

export default async function DestinationPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const destination = getDestination((await params).slug);
	if (!destination) notFound();

	return (
		<main className="bg-sky-50 text-slate-800 min-h-screen">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
				<Link
					href="/#destinations"
					className="inline-block text-[#1f455d] font-semibold mb-8 hover:underline"
				>
					← Back to destinations
				</Link>
				<header className="mb-10">
					<p className="uppercase tracking-widest text-sm font-semibold text-sky-700 mb-3">
						Discover Bhutan
					</p>
					<h1 className="text-4xl md:text-6xl font-bold text-[#1f455d] mb-5">
						{destination.name}
					</h1>
				</header>
				{destination.photos.length > 0 && (
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
						{destination.photos.map((photo, index) => (
							<div
								key={photo.src}
								className={`overflow-hidden rounded-2xl ${index === 0 ? "sm:col-span-2" : ""}`}
							>
								<div
									className={`relative w-full ${
										index === 0 ? "h-72 md:h-[28rem]" : "h-64"
									}`}
								>
									<Image
										src={photo.src}
										alt={photo.alt}
										fill
										className="object-cover"
									/>
								</div>
							</div>
						))}
					</div>
				)}
				<div className="max-w-4xl space-y-12">
					<section>
						<h2 className="text-3xl font-bold text-[#1f455d] mb-5">
							About {destination.name}
						</h2>
						<div className="space-y-4 leading-relaxed text-lg text-slate-600">
							{destination.introduction.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</section>
					<section>
						<h2 className="text-3xl font-bold text-[#1f455d] mb-6">
							Places to visit
						</h2>
						<div className="grid md:grid-cols-2 gap-5">
							{destination.attractions.map((attraction) => (
								<article
									key={attraction.name}
									className="bg-white rounded-2xl overflow-hidden shadow-sm"
								>
									{attraction.image && (
										<div className="relative w-full h-56">
											<Image
												src={attraction.image.src}
												alt={attraction.image.alt}
												fill
												sizes="(max-width: 768px) 100vw, 50vw"
												className="object-cover"
											/>
										</div>
									)}
									<div className="p-6">
										<h3 className="text-xl font-semibold mb-2">
											{attraction.name}
										</h3>
										<p className="text-slate-600 leading-relaxed">
											{attraction.description}
										</p>
									</div>
								</article>
							))}
						</div>
					</section>
					<section>
						<div className="pl-6 text-lg text-slate-600">
							{destination.activities.map((activity, index) => (
								<div key={index}>
									<h2 className="text-3xl font-bold text-[#1f455d] mb-5">
										{activity.name}
									</h2>

									<div className="space-y-4">
										{activity.description.map((paragraph, i) => (
											<p key={i}>{paragraph}</p>
										))}
									</div>
								</div>
							))}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
