"use client";
import { InfiniteSlider } from "@/components/motion-primitives/infinite-slider";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
	const scrollToSection = (id: string) => {
		const section = document.getElementById(id);
		if (section) {
			section.scrollIntoView({ behavior: "smooth" });
		}
	};
	return (
		<div className=" font-sans min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100">
			<main className="max-w-4xl text-center sm:text-left space-y-6">
				<h1 className="text-4xl font-extrabold text-gray-800 border-b-4 border-gray-300 pb-2">
					About Us
				</h1>

				<div className="relative w-screen  h-[300px] lg:w-full md:w-screen rounded-2xl overflow-hidden shadow-lg ">
					<InfiniteSlider speedOnHover={20} gap={20}>
						<Image
							src="/thimphu.jpeg"
							alt="Buddha"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/dochula.jpg"
							alt="Dochula"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/kajichortoen.jpeg"
							alt="Yung Lean - Stardust"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/taktshang.jpeg"
							alt="paro_taktshang"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/punadzong1.jpeg"
							alt="punadzong"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/punadzongnight.jpeg"
							alt="night_view"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
						<Image
							src="/stupa.jpeg"
							alt="stupa"
							width={300}
							height={300}
							className="aspect-square rounded-[4px]"
						/>
					</InfiniteSlider>
				</div>
				<div className="mx-auto text-left bg-gradient-to-b from-sky-300/20 via-sky-200/20 to-sky-100/20 rounded-lg shadow-lg hover:shadow-xl relative overflow-hidden">
					<p className="text-lg text-gray-700 leading-relaxed p-5">
						<span className="font-bold">Himalayan Sky View Tours</span> was
						founded by an individual with extensive experience in the tourism
						and hospitality industry, having previously worked as a Spa Manager,
						Hotel Operations Manager, and freelance tour guide.
						<br />
						Building on this diverse professional background, the agency aims to
						promote Bhutan to international travelers by offering authentic,
						personalized, and meaningful travel experiences. With practical
						knowledge of hotel operations, guest services, and destination
						guiding, the founder is committed to delivering quality services
						while showcasing Bhutan&apos;s rich culture, traditions, natural
						beauty, and unique way of life.
						<br />
						The agency will focus on creating customized travel experiences,
						providing professional guiding services, and connecting
						international visitors with local communities by exploring Himalayas
						rich culture and serenity.
						<br />
						Beyond business development, the agency&apos;s broader objective is
						to contribute to Bhutan&apos;s tourism industry, support local
						livelihoods, encourage responsible and sustainable tourism, and
						proudly represent Bhutan as a distinctive destination in the
						international market.
					</p>
					<p className="text-lg text-gray-700 leading-relaxed p-5">
						<span className="font-bold">
							In essence, the agency is established with a vision to connect
							Bhutan with the world through quality hospitality, authentic
							experiences, and responsible tourism.
						</span>
					</p>
					<p className="text-lg text-gray-700 leading-relaxed p-5">
						<span className="font-bold ">
							My goal is not only to build a business, but also to become an
							ambassador for my country through tourism.
						</span>
					</p>
					<h1 className="text-gray-700 font-bold text-lg ml-5">Vision </h1>
					<p className="text-lg text-gray-700 leading-relaxed ml-5">
						To become a trusted tourism partner promoting Bhutan to the world
						through authentic, meaningful, and responsible travel experiences.
					</p>
					<div className="absolute top-40 right-20 w-56 h-28 bg-white rounded-full blur-3xl opacity-60" />
					<h3 className="  text-gray-700 font-bold text-lg ml-5 mt-5">
						Mission
					</h3>

					<ul className="list-disc pl-6 space-y-2 text-lg text-gray-700 leading-relaxed ml-5 p-3">
						<li>
							Promote Bhutan&apos;s culture, traditions, nature, and unique
							identity to international travellers.
						</li>
						<li>Deliver personalized and quality travel experiences.</li>
						<li>
							Support local communities, businesses, guides, and tourism
							stakeholders.
						</li>
						<li>
							Contribute to sustainable tourism development and the
							country&apos;s economy.
						</li>
					</ul>
				</div>

				<div className="flex gap-4 pt-4 glow-on-hover ml-2">
					<button
						onClick={() => scrollToSection("contact")}
						className="bg-[#1f455d] text-white px-6 py-3 rounded-full font-bold shadow hover:bg-[#5a8894] hover:text-gray-800 transition"
					>
						Get in Touch
					</button>
					<button
						onClick={() => scrollToSection("home")}
						className=" bg-[#1f455d] px-6 py-3 rounded-full font-bold hover:bg-[#5a8894] hover:text-gray-800 transition"
					>
						Back Home
					</button>
				</div>
			</main>
		</div>
	);
}
