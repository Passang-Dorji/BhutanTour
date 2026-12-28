export type TourImage = { src: string; alt: string };

export type Tour = {
	slug: string;
	title: string;
	description: string;
	duration: string;
	image: string;
	images: TourImage[];
	prices: { label: string; amount: string }[];
	nights: string;
	transport: string;
	guide: string;
	days: {
		title: string;
		activities: string[];
		images?: TourImage[];
		overnight?: string;
	}[];
	included: string[];
	excluded: string[];
};

// Add another object here to publish another tour using the same listing and detail pages.
export const tours: Tour[] = [
	{
		slug: "himalayan-cultural-nature-discovery",
		title: "Bhutan Himalayan Cultural & Nature Discovery Tour",
		description:
			"Discover Bhutan's Himalayan landscapes, ancient monasteries, traditional architecture and living culture across Thimphu, Punakha, Paro and Haa.",
		duration: "6 days / 5 nights",
		image: "/thimphuscene.jpg",
		images: [
			{
				src: "/thimphuscene.jpg",
				alt: "Thimphu Scene",
			},
			{ src: "/bhudda.jpg", alt: "Bhudda" },
			{ src: "/takinpark.jpeg", alt: "Takin Park" },
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $1,200" },
			{ label: "Single traveller", amount: "USD $1,600" },
		],
		nights: "1 night in Thimphu, 1 in Punakha and 3 in Paro",
		transport: "Private SUV with a professional driver",
		guide: "Certified English-speaking Bhutanese guide",
		days: [
			{
				title: "Arrival in Paro & Thimphu",
				images: [
					{ src: "/airport.jpg", alt: "Air Port" },
					{ src: "/bhudda.jpg", alt: "Buddha Dordenma in Thimphu" },
					{ src: "/mstupa1.jpg", alt: "stupa" },
				],
				activities: [
					"Meet your guide and driver at Paro International Airport and drive to Thimphu (approximately 1–1.5 hours).",
					"Visit Buddha Dordenma, Motithang Takin Preserve and the National Memorial Chorten.",
					"Explore Tashichho Dzong in the evening and visit the local arts and crafts market, subject to opening days.",
				],
				overnight: "Thimphu (first night)",
			},
			{
				title: "Thimphu to Punakha via Dochula Pass",
				images: [
					{ src: "/dochula2.jpg", alt: " Dochula Pass" },
					{ src: "/susbridge.jpg", alt: " Suspension Bridge" },
					{ src: "/chimilhakhang.jpg", alt: "Chimi Lhakhang" },
				],
				activities: [
					"After breakfast, drive to Punakha via Dochula Pass (3,100 metres), with its 108 memorial chortens and Himalayan views.",
					"Continue through forests and villages to Chimi Lhakhang, the fertility temple associated with Lama Drukpa Kunley.",
					"Enjoy the surrounding rice fields and traditional villages.",
				],
				overnight: "Punakha(second night)",
			},
			{
				title: "Punakha Valley & return to Paro",
				images: [
					{ src: "/punadz.jpg", alt: "Punakha Dzong" },
					{ src: "/tamchoe.jpg", alt: "Paro Suspension Bridge" },
					{ src: "/parodz2.jpg", alt: "Paro Dzong" },
				],
				activities: [
					"Visit Punakha Dzong at the confluence of the Pho Chhu and Mo Chhu rivers, then walk across Punakha Suspension Bridge.",
					"Enjoy lunch at a local restaurant before driving to Paro via Dochula Pass and Thimphu (approximately 4–5 hours, depending on road conditions and stops).",
					"Check in to your hotel and enjoy the evening at leisure.",
				],
				overnight: "Paro(third night)",
			},
			{
				title: "Tiger's Nest & Paro",
				images: [
					{ src: "/taktshang2.jpg", alt: "Tiger’s Nest Monastery" },
					{ src: "/kyichu.jpg", alt: "Kyichu Lhakhang" },
					{ src: "/tadzong1.jpg", alt: "Ta Dzong" },
				],
				activities: [
					"Hike to Paro Taktsang (Tiger's Nest Monastery), overlooking Paro Valley. Allow approximately 4–6 hours for the round trip, depending on fitness and pace.",
					"Visit Kyichu Lhakhang, the National Museum of Bhutan and Rinpung Dzong, subject to opening hours.",
					"Explore Paro town and its handicraft shops. A traditional hot-stone bath is optional in the evening.",
				],
				overnight: "Paro(forth night)",
			},
			{
				title: "Chele La Pass & Haa Valley",
				images: [
					{ src: "/chelelascene.jpg", alt: "Chele La Pass" },
					{ src: "/lhakhangnapo1.jpg", alt: "Haa Lhakhang" },
					{ src: "/haalhakhang.jpg", alt: "Haa lhakhang" },
				],
				activities: [
					"After an early breakfast, drive over Chele La Pass (approximately 3,988 metres), with views of Mount Jomolhari and other mountains when weather permits.",
					"Continue to Haa Valley to visit Lhakhang Karpo (White Temple) and Lhakhang Nagpo (Black Temple), and explore Haa town.",
					"Enjoy lunch at a local restaurant before returning to Paro via Chele La Pass.",
				],
				overnight: "Paro(fifth night)",
			},
			{
				title: "Departure",
				images: [],
				activities: [
					"Enjoy breakfast and free time depending on your flight schedule.",
					"Transfer to Paro International Airport for your departure. Tashi Delek!",
				],
			},
		],
		included: [
			"Sustainable Development Fee (USD $100 per person per night)",
			"All meals and daily mineral water",
			"Minimum 3-star accommodation on a twin-sharing basis; 4- and 5-star hotels may require an additional premium",
			"English-speaking guide",
			"Comfortable SUV with a skilled driver",
			"Monument entrance fees as per itinerary",
		],
		excluded: [
			"International and domestic airfare",
			"Travel insurance",
			"Personal shopping",
			"Laundry",
			"Tips for guide and driver",
			"Beverages",
		],
	},
	{
		slug: "bhutan-introductory-tour",
		title: "Bhutan Introductory Tour",
		description:
			"This short Bhutan tour is designed to offer visitors a wonderful combination of cultural sightseeing, Himalayan scenery, local experiences and the unforgettable Tiger’s Nest hike. ",
		duration: "3 days / 2 nights",
		image: "/parovillage.jpg",
		images: [
			{
				src: "/parovillage.jpg",
				alt: " Paro Village",
			},
			{ src: "/prayerwheel.jpg", alt: "Prayer Wheel" },
			{ src: "/parodz1.jpg", alt: " Paro Dzong" },
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $600" },
			{ label: "Single traveller", amount: "USD $800" },
		],
		nights: "2 nights in Paro",
		transport: "Private SUV with a professional driver",
		guide: "Certified English-speaking Bhutanese guide",
		days: [
			{
				title: "Arrival in Paro & Thimphu excursion",
				images: [
					{ src: "/bhudda.jpg", alt: "Buddha Dordenma in Thimphu" },
					{ src: "/trashichoedz.jpeg", alt: "Tashichho Dzong in Thimphu" },
					{ src: "/mstupa.jpg", alt: "Tashichho Dzong in Thimphu" },
				],
				activities: [
					"Meet your Bhutanese guide and driver at Paro International Airport, then enjoy a scenic drive to Thimphu (approximately 1.5 hours).",
					"Visit Buddha Dordenma, overlooking Thimphu Valley. Visit the National Memorial Chorten or optionally the Motithang Takin Preserve.",
					"View Tashichho Dzong and walk around Thimphu town before driving back to Paro in the evening.",
					"Check in at your hotel and relax.",
				],
				overnight: "Paro (first night)",
			},
			{
				title: "Tiger's Nest & Paro heritage",
				images: [
					{ src: "/taktshang2.jpg", alt: "Tiger's Nest Monastery" },
					{ src: "/paroscene.jpg", alt: "National Museum of Bhutan in Paro" },
					{ src: "/parotown.jpg", alt: "National Museum of Bhutan in Paro" },
				],
				activities: [
					"After an early breakfast, hike through pine forests to Paro Taktsang (Tiger's Nest Monastery). Allow approximately 4–6 hours for the round trip.",
					"After lunch in Paro town, visit the National Museum of Bhutan (Ta Dzong) and Rinpung Dzong if time permits.",
					"Enjoy shopping and a walk around Paro town before returning to your hotel for leisure time. A traditional Bhutanese hot-stone bath is optional in the evening.",
				],
				overnight: "Paro (second night)",
			},
			{
				title: "Departure",
				images: [],
				activities: [
					"Enjoy breakfast and free time or remaining sightseeing depending on your flight schedule.",
					"Transfer to Paro International Airport for your departure. Tashi Delek!",
				],
			},
		],
		included: [
			"Sustainable Development Fee (USD $100 per person per night)",
			"All meals and daily mineral water",
			"Minimum 3-star accommodation on a twin-sharing basis; 4- and 5-star hotels may require an additional premium",
			"English-speaking guide",
			"Comfortable SUV with a skilled driver",
			"Monument entrance fees as per itinerary",
		],
		excluded: [
			"International and domestic airfare",
			"Travel insurance",
			"Personal shopping",
			"Laundry",
			"Tips for guide and driver",
			"Beverages",
		],
	},
];
export const getTour = (slug: string) =>
	tours.find((tour) => tour.slug === slug);
