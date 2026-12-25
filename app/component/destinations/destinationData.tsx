export type Destination = {
	slug: string;
	name: string;
	description: string;
	introduction: string[];
	attractions: { name: string; description: string }[];
	activities: string[];
	photos: { src: string; alt: string }[];
};

export const destinations: Destination[] = [
	{
		slug: "paro",
		name: "Paro Valley",
		description:
			"Paro Valley is one of the most beautiful, culturally significant, and popular tourist destinations in Bhutan.",
		introduction: [
			"Located in western Bhutan, Paro is a picturesque valley surrounded by green mountains, traditional Bhutanese villages, fertile agricultural land, and the beautiful Paro Chhu (river).",
			"Paro is also home to Bhutan's only international airport, making it the primary gateway for international tourists visiting the country.It is also a combination of natural beauty, cultural heritage, spiritual experiences, adventure, and convenient accessibility. The valley offers beautiful landscapes throughout the year and is especially attractive during spring and autumn",
		],
		attractions: [
			{
				name: "Paro Taktsang (Tiger's Nest)",
				description:
					"This sacred monastery clings to a cliff about 900 metres above the valley floor. The round-trip hike generally takes four to six hours, depending on pace and fitness.",
			},
			{
				name: "Rinpung Dzong",
				description:
					"The Fortress on a Heap of Jewels is a landmark of Bhutanese architecture and a place to learn about religious and administrative traditions.",
			},
			{
				name: "National Museum of Bhutan",
				description:
					"Located in the historic Ta Dzong watchtower, the museum presents Bhutanese history, art, costumes and religious artefacts.",
			},
			{
				name: "Kyichu Lhakhang",
				description:
					"One of Bhutan’s oldest and most sacred temples, Kyichu offers a peaceful setting for cultural and spiritual visitors.",
			},
			{
				name: "Drukgyel Dzong",
				description:
					"This historic fortress in upper Paro offers views towards Mount Jomolhari on clear days.",
			},
		],
		activities: [
			"Visit a traditional farmhouse and try Bhutanese cuisine",
			"Watch or try traditional archery",
			"Explore handicraft shops and experience a hot stone bath",
			"Attend Paro Tshechu when in season",
		],
		photos: [
			{
				src: "/taktshang1.jpeg",
				alt: "Paro Taktsang monastery on the mountainside",
			},
			{ src: "/taktshang.jpeg", alt: "A view of Paro Taktsang" },
		],
	},
	{
		slug: "punakha",
		name: "Punakha Valley",
		description:
			"A warm, fertile valley of rivers, rice fields and historic fortresses.",
		introduction: [
			"Bhutan's former capital is known for its pleasant climate, fertile valleys and rich history. Punakha remains the winter residence of the Central Monastic Body and offers cultural sightseeing, adventure and rural experiences.",
			"Its historic dzong has witnessed major events including the coronation of the first king and the royal wedding in 2011.",
		],
		attractions: [
			{
				name: "Punakha Dzong",
				description:
					"Built in 1637–1638 at the confluence of the Pho Chhu and Mo Chhu, this magnificent dzong houses sacred treasures and showcases traditional Bhutanese architecture.",
			},
			{
				name: "Punakha Suspension Bridge",
				description:
					"Walk above the Pho Chhu for views of the river, mountains and nearby villages.",
			},
			{
				name: "Chimi Lhakhang",
				description:
					"Known as the Temple of Fertility, this pilgrimage site is reached by a pleasant walk through villages and paddy fields.",
			},
			{
				name: "Khamsum Yulley Namgyal Chorten",
				description:
					"A scenic uphill walk leads to this chorten overlooking the valley; allow around two hours for the round trip.",
			},
			{
				name: "Sangchhen Dorji Lhuendrup Nunnery",
				description:
					"This peaceful centre of Buddhist learning overlooks the Punakha and Wangdue valleys.",
			},
			{
				name: "Dochula Pass",
				description:
					"On the route from Thimphu, stop at the 108 Druk Wangyal Chortens and enjoy Himalayan views on clear days.",
			},
		],
		activities: [
			"Raft on the Pho Chhu and Mo Chhu",
			"Walk through villages and rice fields",
			"Visit local markets and enjoy Bhutanese hospitality",
		],
		photos: [
			{ src: "/punadzong1.jpeg", alt: "Punakha Dzong" },
			{ src: "/punadzongnight.jpeg", alt: "Punakha Dzong at night" },
			{ src: "/dochula.jpg", alt: "Chortens at Dochula Pass" },
		],
	},
	{
		slug: "thimphu",
		name: "Thimphu",
		description:
			"Bhutan’s capital blends living traditions, Buddhist heritage and modern life.",
		introduction: [
			"Set in a valley surrounded by mountains and forests, Thimphu brings together traditional architecture and modern city life. Bhutan’s capital is a centre of culture, religion, government and commerce, with monasteries, museums and markets to explore.",
		],
		attractions: [
			{
				name: "Buddha Dordenma",
				description:
					"A towering golden Buddha overlooks the city and offers panoramic views of Thimphu Valley.",
			},
			{
				name: "Tashichho Dzong",
				description:
					"This fortress-monastery beside the Wang Chhu houses government offices and the central monastic body.",
			},
			{
				name: "National Memorial Chorten",
				description:
					"Built in memory of the third king, this prominent monument is a gathering place for prayer and circumambulation.",
			},
			{
				name: "Motithang Takin Preserve",
				description:
					"See Bhutan’s national animal, the takin, in a forest setting.",
			},
			{
				name: "Folk Heritage Museum",
				description:
					"Discover traditional houses, farming tools, food and rural life.",
			},
			{
				name: "National Textile Museum",
				description:
					"Explore Bhutanese weaving, textiles and traditional dress.",
			},
			{
				name: "Simply Bhutan",
				description:
					"This living museum introduces traditional hospitality, activities and cultural performances.",
			},
		],
		activities: [
			"Explore the Centenary Farmers Market and local craft centres",
			"Walk around Kuenselphodrang or hike to Tango and Cheri monasteries",
			"Visit cafés and Clock Tower Square",
		],
		photos: [{ src: "/thimphu.jpeg", alt: "A view of Thimphu" }],
	},
	{
		slug: "wangdue",
		name: "Wangdue Phodrang",
		description:
			"Discover historic dzongs, traditional villages and the serene Phobjikha Valley.",
		introduction: [
			"Wangdue Phodrang lies among rivers, green hills and traditional villages in western-central Bhutan. A gateway to central and eastern Bhutan, the district offers history, nature, village life and peaceful landscapes.",
		],
		attractions: [
			{
				name: "Wangduephodrang Dzong",
				description:
					"This historic dzong stands on a ridge overlooking the meeting of the Punatsangchhu and Dangchhu rivers.",
			},
			{
				name: "Phobjikha Valley",
				description:
					"An open glacial valley known for nature walks and the endangered black-necked cranes that visit in winter.",
			},
			{
				name: "Gangtey Monastery",
				description:
					"An important Nyingma monastery overlooking Phobjikha Valley, known for its spiritual atmosphere and architecture.",
			},
			{
				name: "Rinchengang Village",
				description:
					"Explore a traditional village known for closely arranged stone houses and local craftsmanship.",
			},
			{
				name: "Khotokha Valley",
				description:
					"A quiet highland valley with wetlands, wildlife and opportunities for birdwatching.",
			},
		],
		activities: [
			"Go birdwatching or hiking",
			"Explore villages and local food",
			"Enjoy landscape photography and quiet time in nature",
		],
		photos: [{ src: "/phobjikha.jpg", alt: "Landscape of Phobjikha Valley" }],
	},
	{
		slug: "haa",
		name: "Haa Valley",
		description:
			"A peaceful mountain valley of ancient temples, forests and rural traditions.",
		introduction: [
			"Haa is a quiet western Bhutanese valley surrounded by high mountains, forests and traditional settlements. Opened to international tourism in 2002, it offers visitors a chance to experience village life, sacred temples and mountain scenery.",
		],
		attractions: [
			{
				name: "Lhakhang Karpo",
				description:
					"The White Temple is an important religious landmark traditionally associated with the seventh century and local legends.",
			},
			{
				name: "Lhakhang Nagpo",
				description:
					"The nearby Black Temple is associated with local guardian deities and a sacred underground pool.",
			},
			{
				name: "Chele La Pass",
				description:
					"Connecting Paro and Haa, this high mountain pass offers prayer flags, forest scenery and Himalayan views on clear days.",
			},
			{
				name: "Meri Puensum",
				description:
					"The three sacred hills form a distinctive backdrop to Haa Valley and are associated with wisdom, compassion and power.",
			},
		],
		activities: [
			"Hike and explore village trails",
			"Try traditional food and meet local communities",
			"Enjoy mountain photography and river experiences",
		],
		photos: [],
	},
	{
		slug: "trongsa",
		name: "Trongsa",
		description:
			"A historic mountain town at the heart of Bhutan’s royal heritage.",
		introduction: [
			"Trongsa sits among mountains and deep valleys in central Bhutan. Its history is closely connected with the Wangchuck dynasty: the first and second kings served as governors of Trongsa before becoming monarchs.",
		],
		attractions: [
			{
				name: "Trongsa Dzong",
				description:
					"The largest dzong in Bhutan occupies a ridge above the Mangde Chhu valley and has a strong connection to the monarchy.",
			},
			{
				name: "Ta Dzong (Trongsa Museum)",
				description:
					"The historic watchtower above the dzong houses the Royal Heritage Museum and exhibits royal and religious objects.",
			},
			{
				name: "Chendebji Chorten",
				description:
					"This peaceful stupa on the highway between Trongsa and Wangdue Phodrang draws inspiration from Nepalese architecture.",
			},
		],
		activities: [
			"Hike through the surrounding countryside",
			"Experience village life and local food",
			"Explore handicrafts and seasonal festivals",
		],
		photos: [],
	},
	{
		slug: "bumthang",
		name: "Bumthang",
		description:
			"Explore ancient temples and beautiful valleys in Bhutan’s spiritual heartland.",
		introduction: [
			"Bumthang is known as Bhutan’s spiritual heartland for its ancient temples, monasteries and sacred sites. Its valleys also offer traditional villages, local food, festivals and opportunities for walking and cycling.",
		],
		attractions: [
			{
				name: "Jambay Lhakhang",
				description:
					"One of Bhutan’s oldest temples, it is known for the Jambay Lhakhang Drup festival and its traditional performances.",
			},
			{
				name: "Kurjey Lhakhang",
				description:
					"A sacred pilgrimage site associated with Guru Rinpoche, set in a complex of three temples.",
			},
			{
				name: "Tamshing Lhakhang",
				description:
					"Founded by Pema Lingpa in 1501, this temple is known for its ancient Buddhist paintings and relics.",
			},
			{
				name: "Jakar Dzong",
				description:
					"The Castle of the White Bird overlooks the Choekhor Valley and offers panoramic views.",
			},
			{
				name: "Mebar Tsho (Burning Lake)",
				description:
					"This sacred site is associated with Pema Lingpa and the discovery of religious treasures.",
			},
		],
		activities: [
			"Hike or cycle through the valleys",
			"Experience traditional weaving and farmhouse visits",
			"Try local food and a hot stone bath",
			"Attend a local festival when in season",
		],
		photos: [],
	},
	{
		slug: "gasa",
		name: "Gasa",
		description:
			"A Himalayan district known for hot springs, festivals and spectacular trekking.",
		introduction: [
			"Gasa is known for its hot springs, the Gasa Tshechu festival and access to the challenging Snowman Trek.",
		],
		attractions: [
			{
				name: "Gasa hot springs",
				description: "The hot springs are a popular place to relax.",
			},
		],
		activities: [
			"Experience the Gasa Tshechu festival",
			"Explore the Himalayan trekking routes",
		],
		photos: [{ src: "/gasa.jpeg", alt: "A view of Gasa" }],
	},
	{
		slug: "kabisa",
		name: "Kabisa, Punakha",
		description: "Explore the countryside of Punakha.",
		introduction: [
			"Kabisa is in Punakha, a valley known for its villages, rivers and cultural heritage.",
		],
		attractions: [
			{
				name: "Punakha Valley",
				description:
					"Explore the villages, rice fields and cultural sites of the surrounding valley.",
			},
		],
		activities: [
			"Walk through the countryside",
			"Experience local culture and hospitality",
		],
		photos: [],
	},
];

export function getDestination(slug: string) {
	return destinations.find((destination) => destination.slug === slug);
}
