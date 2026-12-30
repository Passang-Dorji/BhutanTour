import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Cancellation Policy | Himalayan Sky View Tours",
	description: "Cancellation policy for hotel and tour bookings.",
};

export default function CancellationPage() {
	return (
		<main className="min-h-screen bg-sky-50 text-slate-800">
			<div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
				<Link href="/" className="mb-8 inline-block font-semibold text-[#1f455d] hover:underline">
					← Back to home
				</Link>
				<header className="mb-10">
					<h1 className="mb-4 text-4xl font-bold text-[#1f455d] md:text-5xl">Cancellation Policy</h1>
					<p className="text-lg leading-relaxed text-slate-600">Cancellation policy applicable to all bookings.</p>
				</header>
				<div className="space-y-6">
					<section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
						<h2 className="mb-4 text-2xl font-bold text-[#1f455d]">1. Hotel Bookings</h2>
						<ul className="list-disc space-y-3 pl-5 leading-relaxed text-slate-600">
							<li>Hotel reservations are subject to the respective hotel&apos;s cancellation policy and terms and conditions.</li>
							<li>Any cancellation charges, penalties, or non-refundable amounts will be governed by the hotel&apos;s individual policy.</li>
							<li>Any applicable cancellation fees will be charged accordingly.</li>
						</ul>
					</section>
					<section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
						<h2 className="mb-4 text-2xl font-bold text-[#1f455d]">2. Tour Bookings</h2>
						<ul className="list-disc space-y-3 pl-5 leading-relaxed text-slate-600">
							<li>For all tour packages and related arrangements, cancellation requests must be submitted in writing at least <strong>one (1) month prior to the scheduled tour commencement date</strong>.</li>
							<li>Cancellations received less than one month before the tour start date may be subject to cancellation charges or may be non-refundable, depending on the arrangements and commitments already made.</li>
							<li>Any costs incurred for transportation, guides, permits, activities, or other pre-booked services may be deducted from the refundable amount.</li>
						</ul>
					</section>
					<section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
						<h2 className="mb-4 text-2xl font-bold text-[#1f455d]">3. Cancellation Requests</h2>
						<ul className="list-disc space-y-3 pl-5 leading-relaxed text-slate-600">
							<li>All cancellation requests must be communicated officially in writing via email.</li>
							<li>The cancellation will be considered effective only upon written confirmation.</li>
						</ul>
						<a href="mailto:drukkinley1989@gmail.com?subject=Cancellation%20Request" className="mt-6 inline-block rounded-full bg-[#1f455d] px-6 py-3 font-semibold text-white hover:bg-[#5a8894]">Email a cancellation request</a>
					</section>
				</div>
				<p className="mt-8 text-slate-600">Thank you for your understanding and cooperation.</p>
			</div>
		</main>
	);
}
