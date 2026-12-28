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
	{
		slug: "bhutan-introductory-tour-4-days",
		title: "Bhutan Introductory Tour – 4 Days",
		description:
			"Discover Bhutan's Himalayan landscapes, ancient monasteries, traditional architecture and culture, with a special visit to Dochula Pass.",
		duration: "4 days / 3 nights",
		image: "/dochula3.jpg",
		images: [
			{ src: "/dochula3.jpg", alt: "Chortens at Dochula Pass" },
			{
				src: "/taktshang1.jpeg",
				alt: "Tiger's Nest Monastery above Paro Valley",
			},
			{ src: "/bhudda.jpg", alt: "Buddha Dordenma overlooking Thimphu" },
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $800" },
			{ label: "Single traveller", amount: "USD $1,050" },
		],
		nights: "1 night in Thimphu and 2 nights in Paro",
		transport: "Private SUV with a professional driver",
		guide: "Certified English-speaking Bhutanese guide",
		days: [
			{
				title: "Arrival in Paro & Thimphu sightseeing",
				images: [
					{ src: "/bhudda.jpg", alt: "Buddha Dordenma in Thimphu" },
					{ src: "/thimphu.jpeg", alt: " Thimphu" },
					{ src: "/takinpark.jpeg", alt: "Motithang Takin Preserve" },
				],
				activities: [
					"Meet your Himalayan Sky View Tours guide and driver at Paro International Airport, then drive to Thimphu (approximately 1–1.5 hours).",
					"Visit Buddha Dordenma, Motithang Takin Preserve and the National Memorial Chorten.",
					"Explore Tashichho Dzong and visit the local arts and crafts market, subject to opening days.",
				],
				overnight: "Thimphu",
			},
			{
				title: "Dochula Pass & Paro heritage",
				images: [
					{ src: "/dochula3.jpg", alt: "The 108 chortens at Dochula Pass" },
					{ src: "/tadzong.jpg", alt: "Ta Dzong" },
					{ src: "/parodz2.jpg", alt: "Rinpung Dzong in Paro" },
				],
				activities: [
					"After an early breakfast, drive to Dochula Pass (approximately 45 minutes). Explore the 108 Druk Wangyal stupas and visit Druk Wangyal Lhakhang.",
					"Enjoy the mountain atmosphere and panoramic Himalayan views, weather permitting, before returning through Thimphu and continuing to Paro (approximately 2–3 hours).",
					"Explore Paro Valley, visiting Kyichu Lhakhang and Rinpung Dzong. Visit the National Museum at Ta Dzong if time and opening hours permit, then check in at your hotel.",
				],
				overnight: "Paro",
			},
			{
				title: "Tiger's Nest & Paro town",
				images: [
					{ src: "/taktshang2.jpg", alt: "Tiger's Nest Monastery" },
					{ src: "/paroscene.jpg", alt: "Paro Scene" },
					{ src: "/parotown.jpg", alt: "Paro Scene" },
				],
				activities: [
					"After an early breakfast, hike through pine forests to Paro Taktsang (Tiger's Nest Monastery). Allow approximately 4–6 hours for the round trip.",
					"Walk and shop around Paro town before returning to your hotel for leisure time. A traditional Bhutanese hot-stone bath is optional in the evening.",
				],
				overnight: "Paro",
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
		slug: "bhutan-himalayan-explorer-5-days",
		title: "Bhutan Himalayan Explorer",
		description:
			"Explore Thimphu, Punakha and Paro, combining Himalayan scenery, Buddhist culture, traditional architecture and local experiences.",
		duration: "5 days / 4 nights",
		image: "/takinpark.jpeg",
		images: [
			{
				src: "/thimphuscene.jpg",
				alt: "Thimphu Scene",
			},
			{ src: "/bhudda.jpg", alt: "Bhudda" },
			{ src: "/punadz1.jpg", alt: "Takin Park" },
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $1,000" },
			{ label: "Single traveller", amount: "USD $1,300" },
		],
		nights: "1 night in Thimphu, 1 in Punakha and 2 in Paro",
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
					"Meet your Bhutanese guide and driver at Paro International Airport, then drive to Thimphu (approximately 1–1.5 hours).",
					"Visit Buddha Dordenma, Motithang Takin Preserve and the National Memorial Chorten.",
					"Explore Tashichho Dzong in the evening and visit the local arts and crafts market, subject to opening days.",
				],
				overnight: "Thimphu",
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
					"Enjoy the surrounding rice fields and traditional Bhutanese villages.",
				],
				overnight: "Punakha",
			},
			{
				title: "Punakha Valley & return to Paro",
				images: [
					{ src: "/punadz.jpg", alt: "Punakha Dzong" },
					{ src: "/tamchoe.jpg", alt: "Paro Suspension Bridge" },
					{ src: "/parodz2.jpg", alt: "Paro Dzong" },
				],
				activities: [
					"Visit Punakha Dzong at the confluence of the Pho Chhu and Mo Chhu rivers, then walk across Punakha Suspension Bridge and enjoy the river and mountain views.",
					"Enjoy lunch at a local restaurant before driving to Paro via Dochula Pass and Thimphu (approximately 4–5 hours, depending on road conditions and stops).",
					"Check in to your hotel and enjoy the evening at leisure.",
				],
				overnight: "Paro",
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
					"Explore Paro town and its handicraft shops. A traditional Bhutanese hot-stone bath is optional in the evening.",
				],
				overnight: "Paro",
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
		slug: "bhutan-scenic-escape-7-days",
		title: "Bhutan Scenic Escape",
		description:
			"Discover Himalayan landscapes, ancient monasteries, historic fortresses and peaceful valleys on a journey through Thimphu, Punakha, Phobjikha and Paro.",
		duration: "7 days / 6 nights",
		image: "/paroscene1.jpg",
		images: [
			{ src: "/phobjikha1.jpg", alt: "Phobjikha Valley" },
			{ src: "/paroscene1.jpg", alt: "Paro Scene" },
			{
				src: "/tamchoe.jpg",
				alt: "Tamchoe",
			},
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $1,500" },
			{ label: "Single traveller", amount: "USD $1,800" },
		],
		nights: "1 night in Thimphu, 1 in Punakha, 2 in Phobjikha and 2 in Paro",
		transport: "Private SUV with a professional driver",
		guide: "Certified English-speaking Bhutanese guide",
		days: [
			{
				title: "Arrival in Paro & Thimphu",
				images: [
					{ src: "/tamchoe1.jpg", alt: "Tamchoe" },
					{ src: "/bhudda.jpg", alt: "Buddha Dordenma overlooking Thimphu" },
					{ src: "/trashichoedz.jpeg", alt: "Tashichho Dzong in Thimphu" },
				],
				activities: [
					"Meet your Bhutanese guide and driver at Paro International Airport and drive to Thimphu (approximately 1.5 hours).",
					"Visit Tachog Lhakhang and its traditional iron chain bridge on the way, then see Buddha Dordenma and its panoramic views of Thimphu Valley.",
					"Explore Tashichho Dzong if time permits and enjoy an evening stroll around Thimphu town.",
				],
				overnight: "Thimphu",
			},
			{
				title: "Thimphu to Punakha via Dochula Pass",
				images: [
					{ src: "/dochula4.jpg", alt: "Chortens at Dochula Pass" },
					{ src: "/punadz.jpg", alt: "Punakha Dzong" },
					{ src: "/susbridge.jpg", alt: "Punakha Suspension" },
				],
				activities: [
					"After breakfast, drive to Punakha via Dochula Pass (3,100 metres), visiting the 108 Druk Wangyal Chortens and enjoying Himalayan views.",
					"Continue through forests and villages to visit Punakha Dzong and walk across Punakha Suspension Bridge.",
					"Visit Chimi Lhakhang, the Temple of Fertility, if time permits.",
				],
				overnight: "Punakha",
			},
			{
				title: "Punakha to Phobjikha Valley",
				images: [
					{ src: "/wangduedz.jpg", alt: "Wangdue Dzong" },
					{ src: "/rinchengang.jpg", alt: "Rinchengang" },
					{ src: "/gangtey1.jpg", alt: "Gangtey" },
				],
				activities: [
					"After breakfast, drive towards Phobjikha Valley, stopping for sightseeing around Wangdue Phodrang.",
					"Visit Gangtey Goenpa Monastery overlooking the valley and experience the traditional lifestyle and rural surroundings.",
				],
				overnight: "Phobjikha / Gangtey",
			},
			{
				title: "Explore Phobjikha Valley",
				images: [
					{ src: "/phobjikha2.jpg", alt: "Phobjikha " },
					{
						src: "/gangtey.jpg",
						alt: "Gangtey Monastery overlooking the valley",
					},
					{ src: "/crane.jpg", alt: "Crane " },
				],
				activities: [
					"After breakfast, walk the Gangtey nature trail through villages and open countryside, and visit the Black-Necked Crane Information Centre.",
					"Explore Phobjikha Valley, visit local farmhouses, and enjoy photography and relaxation in the Himalayan landscape.",
					"Black-necked cranes are generally present in Phobjikha during the winter season, approximately October to March.",
				],
				overnight: "Phobjikha / Gangtey",
			},
			{
				title: "Phobjikha to Paro",
				images: [
					{ src: "/parodz2.jpg", alt: "Paro Dzong" },
					{ src: "/parotown.jpg", alt: "Paro Town" },
					{ src: "/parotown1.jpg", alt: "Paro Town" },
				],
				activities: [
					"After breakfast, depart Phobjikha for Paro via Wangdue and Dochula Pass, enjoying mountain and countryside views along the way.",
					"Stop for lunch en route, then check in at your Paro hotel and enjoy leisure time.",
				],
				overnight: "Paro",
			},
			{
				title: "Tiger's Nest & Paro heritage",
				images: [
					{ src: "/taktshang2.jpg", alt: "Tiger's Nest Monastery" },
					{ src: "/kyichung.jpg", alt: "Kyichu Lhakhang" },
					{ src: "/drugyeldz.jpg", alt: "Drugyel Dzong" },
				],
				activities: [
					"After an early breakfast, hike through pine forests to Paro Taktsang (Tiger's Nest Monastery). Allow approximately 4–6 hours for the round trip, depending on pace.",
					"Return to Paro and visit Kyichu Lhakhang and Rinpung Dzong, then enjoy leisure time and shopping in town.",
					"A traditional Bhutanese hot-stone bath is optional in the evening.",
				],
				overnight: "Paro",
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
		slug: "bhutan-grand-discovery-10-days",
		title: "Bhutan Grand Discovery",
		description:
			"Explore western and central Bhutan, from Himalayan valleys and historic fortresses to Bumthang's ancient temples, spiritual heritage and village life.",
		duration: "10 days / 9 nights",
		image: "/phobjikha1.jpg",
		images: [
			{
				src: "/scene2.jpg",
				alt: "Scene",
			},
			{ src: "/scene2.jpg", alt: "Scene" },
			{
				src: "/scene3.jpg",
				alt: "Scene",
			},
		],
		prices: [
			{ label: "Per person, 2 or more travellers", amount: "USD $2,100" },
			{ label: "Single traveller", amount: "USD $2,700" },
		],
		nights:
			"1 night in Thimphu, 2 in Punakha, 2 in Bumthang, 2 in Phobjikha and 2 in Paro",
		transport: "Private SUV with a professional driver",
		guide: "Certified English-speaking Bhutanese guide",
		days: [
			{
				title: "Arrival in Paro & Thimphu",
				images: [
					{ src: "/tamchoe.jpg", alt: "Tamchoe" },
					{ src: "/bhudda3.jpg", alt: "Bhudda Statue" },
					{ src: "/chuzom.jpg", alt: "Chuzom" },
				],
				activities: [
					"Meet your Bhutanese guide and driver at Paro International Airport. Visit Tachog Lhakhang and stop at Chuzom, the confluence of the Paro and Thimphu rivers.",
					"Drive to Thimphu, visit Buddha Dordenma if time permits, and enjoy evening sightseeing around town.",
				],
				overnight: "Thimphu",
			},
			{
				title: "Thimphu to Punakha via Dochula Pass",
				images: [
					{ src: "/dochula3.jpg", alt: "Chortens at Dochula Pass" },
					{ src: "/suspension.jpeg", alt: "Bridge" },
					{ src: "/punadz2.jpg", alt: "Puna Dzong" },
				],
				activities: [
					"After breakfast, drive to Punakha via Dochula Pass (3,100 metres), enjoying Himalayan views and visiting the 108 Druk Wangyal Chortens.",
					"Continue to Punakha Valley and visit Chimi Lhakhang, the Temple of Fertility, enjoying the riverside scenery.",
				],
				overnight: "Punakha",
			},
			{
				title: "Explore Punakha Valley",
				images: [
					{ src: "/kynchorton.jpg", alt: "Khamsum Yulley Namgyal Chorten" },
					{ src: "/chimilhakhang.jpg", alt: "Chimi Lhakhang" },
					{ src: "/punavillage.jpg", alt: "Punakha village" },
				],
				activities: [
					"After breakfast, hike to Khamsum Yulley Namgyal Chorten for panoramic valley views, and explore traditional villages and rice fields.",
					"Visit Punakha Dzong and walk across the Punakha Suspension Bridge.",
				],
				overnight: "Punakha",
			},
			{
				title: "Punakha to Bumthang via Trongsa",
				images: [
					{ src: "/trongsastupa.jpg", alt: "Trongsa Stupa" },
					{ src: "/trongsadz1.jpg", alt: "Trongsa Dzong" },
					{ src: "/trongsatadz1.jpg", alt: "Trongsa Ta Dzong" },
				],
				activities: [
					"After an early breakfast, drive through central Bhutan to Trongsa for lunch and a visit to Trongsa Dzong.",
					"Continue to Bumthang via Yotong La Pass (3,460 metres), then check in to your hotel. Driving time is approximately 6–7 hours, excluding sightseeing stops.",
				],
				overnight: "Bumthang",
			},
			{
				title: "Bumthang's spiritual heritage",
				images: [
					{ src: "/jakar1.jpg", alt: "Jakar Dzong" },
					{ src: "/kurjey1.jpg", alt: "Kurjey Lhakhang" },
					{ src: "/jambey1.jpg", alt: "Jambay Lhakhang" },
				],
				activities: [
					"Explore Bumthang Valley and visit Jakar Dzong, Jambay Lhakhang, Kurjey Lhakhang and Tamshing Lhakhang.",
					"Visit the sacred Mebar Tsho (Burning Lake), explore local villages and traditional Yathra weaving, and enjoy Bumthang town.",
				],
				overnight: "Bumthang",
			},
			{
				title: "Bumthang to Phobjikha via Trongsa",
				images: [
					{ src: "/trongsadz1.jpg", alt: " Dzong in Trongsa" },
					{ src: "/chelelascene1.jpg", alt: "Scene" },
					{ src: "/scene4.jpg", alt: "Scene" },
				],
				activities: [
					"After breakfast, depart for Phobjikha. Visit Ta Dzong Royal Heritage Museum and stop for lunch in Trongsa, then visit Chendebji Chorten.",
					"Continue west via Pele La Pass, enjoying mountain scenery and photo stops, before checking in at Gangtey. Driving time is approximately 4–5 hours excluding stops; allow extra time for road conditions.",
				],
				overnight: "Phobjikha / Gangtey",
			},
			{
				title: "Explore Phobjikha Valley",
				images: [
					{ src: "/gangtey.jpg", alt: "Gangtey Monastery" },
					{ src: "/scene2.jpg", alt: "Scene" },
					{ src: "/crane1.jpg", alt: "Crane" },
				],
				activities: [
					"Visit Gangtey Goenpa, walk the Gangtey Nature Trail and explore the Black-Necked Crane Information Centre.",
					"Visit traditional villages, enjoy mountain photography and relax in the valley. In winter, Phobjikha is known for the arrival of endangered black-necked cranes.",
				],
				overnight: "Phobjikha / Gangtey",
			},
			{
				title: "Phobjikha to Paro",
				images: [
					{ src: "/scene5.jpg", alt: "Scene" },
					{ src: "/scene3.jpg", alt: "Scene" },
					{ src: "/scene1.jpg", alt: "Scene" },
				],
				activities: [
					"After breakfast, drive to Paro via Wangdue Phodrang, Dochula Pass and Thimphu, stopping at Dochula for photographs and refreshments. Driving time is approximately 5½–6 hours, excluding stops.",
					"Check in to your Paro hotel and enjoy an evening stroll and local shopping.",
				],
				overnight: "Paro",
			},
			{
				title: "Tiger's Nest & Kyichu Lhakhang",
				images: [
					{ src: "/taktshang4.jpg", alt: "Tiger's Nest Monastery" },
					{ src: "/taktshangway.jpg", alt: "Way to Taktshang" },
					{ src: "/taktshangway1.jpg", alt: "Way to Taktshang" },
				],
				activities: [
					"After an early breakfast, hike to Paro Taktsang (Tiger's Nest Monastery) and explore the sacred site with your guide. Allow approximately 4–6 hours for the round trip, depending on fitness and pace.",
					"Visit Kyichu Lhakhang in the afternoon. A traditional Bhutanese hot-stone bath is optional in the evening.",
				],
				overnight: "Paro",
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
];
export const getTour = (slug: string) =>
	tours.find((tour) => tour.slug === slug);
