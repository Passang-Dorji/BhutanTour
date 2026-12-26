export type Destination = {
	slug: string;
	name: string;
	description: string;
	introduction: string[];
	attractions: {
		name: string;
		description: string;
		image?: { src: string; alt: string };
	}[];
	activities: {
		name: string;
		description: string[];
	}[];
	photos: { src: string; alt: string }[];
};

export const destinations: Destination[] = [
	{
		slug: "paro",
		name: "Paro Valley",
		description:
			"Paro Valley is one of the most beautiful, culturally significant, and popular tourist destinations in Bhutan.",
		introduction: [
			"Paro Valley is one of the most beautiful, culturally significant, and popular tourist destinations in Bhutan.Located in western Bhutan, Paro is a picturesque valley surrounded by green mountains, traditional Bhutanese villages, fertile agricultural land, and the beautiful Paro Chhu (river).",
			"Paro is also home to Bhutan's only international airport, making it the primary gateway for international tourists visiting the country.It is also a combination of natural beauty, cultural heritage, spiritual experiences, adventure, and convenient accessibility. The valley offers beautiful landscapes throughout the year and is especially attractive during spring and autumn",
			"Paro is not simply a sightseeing destination; it is often the first and last impression visitors have of Bhutan.",
		],
		attractions: [
			{
				name: "Paro Taktsang (Tiger's Nest Monastery)",
				image: {
					src: "/taktshang1.jpeg",
					alt: "Paro Taktsang monastery",
				},
				description:
					"Tiger's Nest is Bhutan's most iconic tourist attraction. It is a sacred Buddhist monastery dramatically located on a cliff approximately 900 metres above the Paro Valley floor.It offers a memorable hiking and spiritual experience. Hike requires approximately 4–6 hours for a round trip, depending on fitness and pace, suitable for travellers interested in culture, spirituality, photography, and adventure.",
			},
			{
				name: "Rinpung Dzong",
				image: {
					src: "/rinpung.jpg",
					alt: "Rinpung Dzong",
				},
				description:
					"Rinpung Dzong, also known as the Fortress on a Heap of Jewels, is one of Paro's most important architectural and cultural landmarks. The dzong is Ideal for cultural sightseeing and photography.Provides insight into Bhutan's religious and administrative traditions. It might take half-day sightseeing program.",
			},
			{
				name: "National Museum of Bhutan",
				image: {
					src: "/tadzong.jpg",
					alt: "National Museum",
				},
				description:
					"The historic Ta Dzong watchtower above Rinpung Dzong, the National Museum showcases Bhutanese history, art, culture, traditional costumes, weapons, and religious artefacts.it is Significant for cultural explorer as it helps visitors take little summery of memories in Bhutan before leaving.",
			},
			{
				name: "Kyichu Lhakhang",
				image: {
					src: "/kyichung.jpg",
					alt: "Paro Kyichu monastery",
				},
				description:
					"Kyichu Lhakhang is one of Bhutan's oldest and most sacred temples, traditionally associated with the introduction of Buddhism to the country.Ideal for spiritual and cultural Lovers, Place Offers a peaceful atmosphere.Suitable for senior travelers and visitors seeking religious experiences.",
			},
			{
				name: "Drukgyel Dzong",
				image: {
					src: "/drugyel.jpeg",
					alt: "Paro Drugyel monastery",
				},
				description:
					"Drukgyel Dzong is a historic fortress located in the upper Paro Valley. It is famous for its historical significance and spectacular views of Mount Jomolhari on clear days.Excellent for history enthusiasts.Offers scenic photography opportunities.A good addition to a full-day Paro excursion.",
			},
		],
		activities: [
			{
				name: "Cultural Experiences in Paro apart from Sightseeing",
				description: [
					"Some recommended cultural activities include visiting traditional Bhutanese farmhouses, experiencing traditional Bhutanese cuisine, watching or participating in traditional archery, exploring local handicraft and souvenir shops, experiencing traditional Bhutanese hot stone baths where available, and attending Paro Tshechu, the famous annual religious festival, if visiting during the festival season.",

					"Paro Tshechu is particularly attractive to international visitors because of its masked dances, religious performances, traditional costumes, and vibrant cultural atmosphere.",
				],
			},
		],
		photos: [
			{
				src: "/taktshang1.jpeg",
				alt: "Paro Taktsang monastery on the mountainside",
			},
		],
	},
	{
		slug: "punakha",
		name: "Punakha Valley",
		description:
			"Punakha is one of the most popular tourist destinations in Bhutan...",
		introduction: [
			"Punakha is one of the most popular tourist destinations in Bhutan, known for its beautiful natural landscapes, rich cultural heritage, historical monuments and pleasant climate. Located in western Bhutan, Punakha was the former capital of Bhutan and served as the seat of government until 1955.",
			"Situated at a relatively lower altitude than Thimphu and Paro, Punakha offers a warmer climate, fertile valleys, green paddy fields and beautiful rivers. The destination provides visitors with a combination of cultural sightseeing, religious experiences, adventure activities and relaxation.",
			"For international tourists, Punakha offers an opportunity to understand Bhutanese history, traditions, religion and rural lifestyles. As Punakha holds a special place in Bhutanese history. It was the former capital and remains the winter residence of the Central Monastic Body.",
			"Important historical events associated with Punakha include:The establishment of Bhutan's dual system of governance.The coronation of the first King of Bhutan in 1907.The convening of Bhutan's first National Assembly.The royal wedding of the Fifth King in 2011.",
			"These historical connections make Punakha an important destination for cultural and heritage tourism.",
		],
		attractions: [
			{
				name: "Punakha Dzong",
				image: { src: "/punadzong1.jpeg", alt: "Punakha Dzong" },
				description:
					"Punakha Dzong, also known as Pungthang Dewa Chhenbi Phodrang, is one of the most magnificent dzongs in Bhutan. It was built in 1637–1638 by Zhabdrung Ngawang Namgyal (Who unified the country).Located at the confluence of Pho Chhu and Mo Chhu rivers known for its traditional Bhutanese architecture.Houses important religious relics and sacred treasures.Offers excellent opportunities for cultural sightseeing and photography.",
			},
			{
				name: "Punakha Suspension Bridge",
				image: { src: "/suspension.jpeg", alt: "Punakha Suspension Bridge" },

				description:
					"The Punakha Suspension Bridge is one of the most famous attractions in the valley. It stretches across the Pho Chhu River and offers beautiful views of the surrounding mountains, rivers and villages.Popular for photography, offers an exciting walking experience and provides beautiful views of the river valley.Attracts adventure-loving tourists.",
			},
			{
				name: "Chimi Lhakhang",
				image: { src: "/chimilhakhang.jpg", alt: "Chimi Lhakhang" },
				description:
					"Chimi Lhakhang is popularly known as the Temple of Fertility. It was built in honour of Lama Drukpa Kunley, popularly known as the Divine Madman. It is Important Buddhist pilgrimage site famous for its fertility blessings.Reached through a pleasant walk across traditional villages and paddy fields. Offers insight into Bhutanese religious beliefs and traditions.",
			},
			{
				name: "Khamsum Yulley Namgyal Chorten",
				image: {
					src: "/khamsumYNC.jpg",
					alt: "Khamsum Yulley Namgyal Chorten",
				},
				description:
					"This beautiful chorten was built under the initiative of Her Majesty the Queen Mother Ashi Tshering Yangdon Wangchuck for the protection and well-being of Bhutan.Located on a hill overlooking the Punakha Valley, requires a scenic uphill Hike approximately 2 hours for a round trip, depending on fitness and pace.Offers panoramic views of the valley and surrounding mountains, represents Bhutanese Buddhist art and architecture.",
			},
			{
				name: "Sangchhen Dorji Lhuendrup Nunnery",
				image: { src: "/nunnery.jpeg", alt: "Chimi Lhakhang" },
				description:
					"This beautiful Buddhist nunnery is situated on a hill overlooking the Punakha and Wangdue valleys.It’s an Important centre for Buddhist learning and meditation.Houses a magnificent bronze statue of Avalokiteshvara.Offers peaceful surroundings and scenic viewpoints.Provides an opportunity to learn about the lives of Buddhist nuns.",
			},
			{
				name: "Dochula Pass",
				image: { src: "/dochula1.jpeg", alt: "Chortens at Dochula Pass" },
				description:
					"Although located on the route between Thimphu and Punakha, Dochula Pass is an important sightseeing stop for tourists travelling to Punakha, famous for its 108 Druk Wangyal Chortens.Offers panoramic Himalayan Mountain views on clear days.Provides excellent photography opportunities.A peaceful place to experience Bhutanese Buddhist culture.",
			},
		],
		activities: [
			{
				name: "Tourist activities in Punakha",
				description: [
					"Apart from visiting historical and religious sites, tourists can enjoy several activities:River rafting on the Pho Chhu and Mo Chhu rivers.Walking through traditional Bhutanese villages.Exploring rice fields and agricultural landscapes.Photography, Experiencing traditional Bhutanese food and hospitality.Visiting local markets and interacting with communities.",
				],
			},
		],
		photos: [{ src: "/punadzongnight.jpeg", alt: "Punakha Dzong at night" }],
	},
	{
		slug: "thimphu",
		name: "Thimphu",
		description:
			"Thimphu is the capital city of the Kingdom of Bhutan and one of the most...",
		introduction: [
			"Thimphu is the capital city of the Kingdom of Bhutan and one of the most interesting tourist destinations in the Eastern Himalayas. Situated in the western part of Bhutan, in the beautiful Thimphu Valley, the city is surrounded by green mountains, forests and the Wang Chhu River. most attractive and culturally significant tourist destinations in Bhutan. It offers a wonderful combination of natural beauty, historical monuments, Buddhist heritage, traditional lifestyles and modern facilities.",
			"Thimphu is unique because it combines traditional Bhutanese culture with modern urban development. Although it is the country's largest city, it has maintained its traditional architecture, religious values and peaceful lifestyle.",
			"The city is an important centre of Bhutanese politics, religion, culture, education and commerce. It is also an ideal destination for tourists who want to experience Bhutan's rich cultural heritage, Buddhist traditions, natural beauty and warm hospitality.",
			"Unlike many modern capital cities, Thimphu offers a peaceful atmosphere, clean surroundings and a close connection with nature. It provides visitors with opportunities to explore monasteries, museums, traditional markets, historical monuments and scenic landscapes.",
		],
		attractions: [
			{
				name: "Buddha Dordenma Statue",
				image: { src: "/bhudda.jpg", alt: "Buddha Dordenma Statue" },
				description:
					"The Buddha Dordenma is one of the most famous landmarks of Thimphu. It is a gigantic golden statue of Lord Buddha situated on a hilltop overlooking the city.It is an important centre of Buddhist faith and spirituality.Visitors can enjoy panoramic views of Thimphu Valley.The peaceful surroundings make it a popular place for meditation, photography and sightseeing.",
			},
			{
				name: "Tashichho Dzong",
				image: { src: "/trashichoedz.jpeg", alt: "Tashichho Dzong" },
				description:
					"Tashichho Dzong is a magnificent fortress-monastery located beside the Wang Chhu River. It is one of the most important historical and religious buildings in Bhutan.It houses important government offices and the central monastic body.It showcases traditional Bhutanese architecture,It’s beautiful courtyards, gardens and impressive structures attract many tourists.",
			},
			{
				name: "National Memorial Chorten",
				image: {
					src: "/nationalMchorton.jpg",
					alt: "National Memorial Chorten",
				},
				description:
					"The National Memorial Chorten is a prominent religious monument in the heart of Thimphu. It was built in memory of Bhutan's third King, Jigme Dorji Wangchuck.It is an important place of Buddhist worship.Local people regularly visit to pray, meditate and circumambulate the monument.It offers visitors an opportunity to observe Bhutanese religious customs and traditions.",
			},
			{
				name: "Motithang Takin Preserve",
				image: { src: "/takinpark.jpeg", alt: " Motithang Takin Preserve" },
				description:
					"Motithang Takin Preserve is a wildlife conservation area dedicated to Bhutan's national animal, the takin.Visitors can observe takins in a natural forest environment.It provides an opportunity to learn about Bhutan's unique wildlife.It is especially interesting for nature lovers and families.",
			},
			{
				name: "Folk Heritage Museum",
				image: { src: "/folkheritage.jpg", alt: "Folk Heritage Museum" },
				description:
					"The Folk Heritage Museum provides an insight into the traditional lifestyle of Bhutanese people.It displays traditional houses, household objects, farming tools and cultural materials.Visitors can learn about traditional food, clothing and rural life.It helps preserve and promote Bhutan's cultural heritage.",
			},
			{
				name: "National Textile Museum",
				image: { src: "/textile.jpeg", alt: "National Textile Museum" },
				description:
					"The National Textile Museum is dedicated to Bhutan's traditional weaving and textile heritage.It displays traditional Bhutanese garments and textiles.Visitors can learn about weaving techniques and traditional designs.It highlights the importance of national dress, including the gho and kira.",
			},
			{
				name: "Simply Bhutan Museum",
				image: { src: "/simplyBhutan.jpeg", alt: "Simply Bhutan Museum" },
				description:
					"Simply Bhutan is a living cultural museum that introduces visitors to the traditional lifestyle of Bhutan.Tourists can experience traditional Bhutanese hospitality;Visitors can enjoy cultural performances and traditional activities.",
			},
		],
		activities: [
			{
				name: "Other Activities Tourists Can Do in Thimphu",
				description: [
					"Apart from visiting major tourist attractions, tourists can enjoy many interesting activities in Thimphu.",
					"Explore Local Markets:Visitors can explore the local markets, especially Ka Ja Throm (Centenary Farmers Market), where they can find fresh vegetables, fruits, local products, traditional foods and handicrafts.",
					"Enjoy Hiking and Nature Walks: Thimphu offers several beautiful hiking and walking opportunities. Tourists can enjoy:Walking through the forest trails around Kuenselphodrang. Hiking to Tango and Cheri monasteries.Exploring the Sangaygang view point.",
					"Shopping for Traditional Handicrafts: Tourists can visit local craft centres to observe traditional Bhutanese skills such as weaving, painting, wood carving, papermaking and incense production. These activities provide a deeper understanding of Bhutan's artistic heritage.",
					"Tourists can purchase traditional Bhutanese souvenirs, including:Handwoven textiles, Wooden carvings.Handmade paper products, Traditional jewelry, Prayer flags and religious souvenirs.",
					"Enjoy Photography and Sightseeing: The city offers excellent opportunities for photography. Visitors can capture mountain landscapes, traditional buildings, monasteries, colorful prayer flags, local markets and everyday Bhutanese life.",
					"Enjoy the Nightlife and Modern City Life: Visitors can explore modern cafés, restaurants, shopping areas and local entertainment venues. Clock Tower Square is a popular meeting point where tourists can enjoy the lively atmosphere of the city.",
				],
			},
		],
		photos: [{ src: "/trashichoedz.jpeg", alt: "A view of Thimphu" }],
	},
	{
		slug: "wangdue",
		name: "Wangdue Phodrang",
		description:
			"Wangduephodrang, commonly known as Wangdue, is one of the beautiful districts of western-central Bhutan.",
		introduction: [
			"Wangduephodrang, commonly known as Wangdue, is one of the beautiful districts of western-central Bhutan. It is situated along the Punatsangchhu River and is surrounded by green hills, mountains, forests and traditional Bhutanese villages, known for its historical significance, religious heritage, natural beauty and rich cultural traditions. It is also an important gateway connecting western Bhutan with central and eastern Bhutan.",
			"The district offers visitors an opportunity to experience Bhutanese culture, explore historical monuments, enjoy peaceful natural surroundings and discover traditional village life.",
			"It is an ideal destination for tourists interested in culture, history, nature, photography, adventure and authentic Bhutanese experiences. It offers a meaningful opportunity to experience Bhutan beyond the usual tourist attractions.",
		],
		attractions: [
			{
				name: "Wangduephodrang Dzong",
				image: { src: "/wangduedz.jpeg", alt: "Wangduephodrang Dzong" },
				description:
					"Wangduephodrang Dzong is one of the most important historical and religious landmarks in the district. It stands on a ridge overlooking the meeting point of the Punatsangchhu and Dangchhu rivers.Offers beautiful views of the surrounding valleys and rivers.Reflects traditional Bhutanese architecture.Holds historical and religious importance.Provides opportunities for sightseeing and photography.",
			},
			{
				name: "Phobjikha Valley",
				image: {
					src: "/phobjikha1.jpeg",
					alt: "Landscape of Phobjikha Valley",
				},
				description:
					"Phobjikha Valley is one of Bhutan's most beautiful natural destinations, located in the Wangduephodrang district.It is especially famous for the endangered black-necked cranes that migrate from Tibet during the winter months.Visitors can enjoy beautiful open landscapes and green meadows.Birdwatching, especially black-necked crane observation in winter.Nature walks and hiking.Experiencing peaceful village life.",
			},
			{
				name: "Gangtey Monastery",
				image: { src: "/gangteyM.jpeg", alt: "Gangtey Monastery" },
				description:
					"Gangtey Monastery is an important Nyingma Buddhist monastery overlooking Phobjikha Valley. It is known for its spiritual atmosphere, traditional architecture and religious significance.Tourists can enjoy the monastery's peaceful surroundings, learn about Buddhist traditions and appreciate panoramic views of the valley.",
			},
			{
				name: "Rinchengang Village",
				image: {
					src: "/rinchengang.jpeg",
					alt: "Rinchengang Village",
				},
				description:
					"Rinchengang is a traditional village famous for its closely arranged stone houses and traditional way of life. Visitors can enjoy:Exploring traditional Bhutanese houses, Observing local lifestyles and customs.Learning about traditional stone craftsmanship, taking photographs of the village and surrounding landscape.",
			},
			{
				name: "Khotokha Valley",
				image: { src: "/khotokha.jpeg", alt: "Khotokha Valley" },
				description:
					"Khotokha is a beautiful highland valley with wetlands, open landscapes and peaceful surroundings. It is also an important habitat for wildlife and migratory birds.Visitors can enjoy nature observation, birdwatching, scenic walks and photography.",
			},
		],
		activities: [
			{
				name: "What Tourists Can Enjoy in Wangduephodrang",
				description: [
					"Wangduephodrang offers a variety of experiences for different types of visitors.Birdwatching and wildlife observation, Hiking and nature walks, Cultural and village experiences, Local food and hospitality, Photography and sightseeing, Relaxation and wellness",
				],
			},
		],
		photos: [{ src: "/wangduedz.jpeg", alt: "Landscape of Phobjikha Valley" }],
	},
	{
		slug: "haa",
		name: "Haa Valley",
		description:
			"Haa is one of the most beautiful, peaceful, and culturally rich destinations in the western part of Bhutan.",
		introduction: [
			"Haa is one of the most beautiful, peaceful, and culturally rich destinations in the western part of Bhutan. It is the administrative centre of Haa Dzongkhag and is located in a picturesque valley surrounded by high mountains, green forests, rivers, and traditional Bhutanese settlements. Haa is situated at an altitude of approximately 2,700 metres above sea level and is known for its cool climate, fresh air, and breathtaking natural scenery.",
			"Haa was opened to international tourism in 2002. Since then, it has gradually developed as an attractive destination for visitors interested in nature, culture, history, adventure, and rural tourism. Compared with some of Bhutan's more popular destinations, Haa is relatively quiet and less crowded, making it suitable for tourists seeking a peaceful and authentic Bhutanese experience.",
			"The valley is also famous for its traditional lifestyle, unique cultural practices, ancient Buddhist temples, beautiful agricultural landscapes, and warm hospitality. Most local people depend on agriculture and livestock farming, particularly potato cultivation, dairy farming, and other traditional farming activities. It is an ideal destination for cultural tourism, eco-tourism, rural tourism, adventure tourism, and nature-based tourism.",
		],
		attractions: [
			{
				name: "Lhakhang Karpo (White Temple)",
				image: { src: "/haavalley.jpeg", alt: "Lhakhang Karpo" },
				description:
					"Lhakhang Karpo is one of the most important religious and historical landmarks in Haa. It is traditionally believed to have been established in the 7th century by Tibetan King SongtsenGampo as part of the 108 temples built across the Himalayan region. According to local legend, a white pigeon selected the location of this temple.The temple is the main seat of Haa's protective deity, Ap Chundu, and houses the district monastic body. Its traditional Bhutanese architecture, religious paintings, sacred statues, and peaceful surroundings attract both pilgrims and tourists.Visitors can explore the temple, observe religious architecture, learn about local beliefs, offer butter lamps, and experience the spiritual atmosphere",
			},
			{
				name: "Lhakhang Nagpo (Black Temple)",
				image: { src: "/lhakhangnapo.jpeg", alt: "Lhakhang Nagpo" },
				description:
					"Lhakhang Nagpo is another ancient and sacred temple located near Lhakhang Karpo. It is also traditionally associated with the 7th century and King SongtsenGampo. According to local legend, a black pigeon selected the location of this temple.The temple is smaller than Lhakhang Karpo but has great religious importance. It is associated with the local guardian deity Da Do Chen and is particularly interesting because of its sacred underground pool.Tourists can explore its historical background, observe traditional Buddhist architecture, learn about local legends, and understand the religious significance of the twin temples.",
			},
			{
				name: "Chele La Pass",
				image: { src: "/chelepass.jpeg", alt: "Chele La Pass" },
				description:
					"Chele La is one of the highest motorable mountain passes in Bhutan, situated at approximately 3,988 metres above sea level. It connects the Paro and Haa valleys and is famous for its breathtaking Himalayan views.The pass is surrounded by dense forests of pine, fir, and rhododendron. Colourful prayer flags are displayed across the mountain landscape, creating a beautiful atmosphere. On clear days, visitors can enjoy spectacular views of Mount Jomolhari and Jichu Drake.Visitors can enjoy sightseeing, photography, short nature walks, snow viewing during winter, birdwatching, and mountain-view experiences.",
			},
			{
				name: "Meri Puensum",
				image: { src: "/haavalley.jpeg", alt: "Meri Puensum" },
				description:
					"Meri Puensum, meaning the Three Brother Hills, is one of the most distinctive natural landmarks of Haa Valley. These three sacred mountains are associated with three important Buddhist qualities: wisdom, compassion, and power.The mountains provide a beautiful backdrop to the valley and hold religious and cultural significance for local communities.Mountain sightseeing, hiking, nature photography, landscape observation, and learning about local religious beliefs.",
			},
		],
		activities: [
			{
				name: "Tourist Activities in Haa",
				description: [
					"Haa offers a wide range of activities for domestic and international tourists. These activities allow visitors to enjoy the natural environment, explore cultural heritage, experience traditional food, and interact with local communities by Hiking and Trekking, Village Walks and Cultural Exploration,Traditional Food and Culinary Experiences, Fishing and River Experiences.",
				],
			},
		],
		photos: [{ src: "/haavalley.jpeg", alt: "Landscape of Phobjikha Valley" }],
	},
	{
		slug: "trongsa",
		name: "Trongsa",
		description:
			"Trongsa is one of the most beautiful and historically significant destinations in central Bhutan",
		introduction: [
			"Trongsa is one of the most beautiful and historically significant destinations in central Bhutan. Located in Trongsa District, it lies along the East-West highway and is surrounded by spectacular mountains, deep valleys, and green forests.",
			"The name Trongsa means “New Village”. The town is famous for its rich cultural heritage, traditional Bhutanese architecture, historical monuments, and scenic natural beauty.",
			"Trongsa is particularly important in Bhutanese history because it is closely associated with the Wangchuck dynasty. The first and second kings of Bhutan served as Trongsa Penlop (governors of Trongsa) before becoming monarchs.",
			"Today, Trongsa is an attractive destination for tourists interested in Bhutanese history, culture, architecture, nature, and rural lifestyles.",
		],
		attractions: [
			{
				name: "Trongsa Dzong",
				image: { src: "/trongsadz.jpeg", alt: "Trongsa Dzong" },
				description:
					"Trongsa Dzong is the largest dzong in Bhutan and one of the country's most impressive historical fortresses. Built on a ridge overlooking the MangdeChhu valley, it offers magnificent views of the surrounding mountains.Important historical and religious center, Traditional Bhutanese architecture, beautiful courtyards, temples, and corridors. And Strong connection with the history of Bhutan's monarchy.",
			},
			{
				name: "Ta Dzong (Trongsa Museum)",
				image: { src: "/trongsatadz.jpeg", alt: "Ta Dzong" },
				description:
					"Ta Dzong is a historic watchtower located above Trongsa Dzong. It has been converted into the Royal Heritage Museum.It displays the history of the Wangchuck dynasty, Exhibits royal possessions, religious objects, and traditional artefacts.Provides information about Bhutanese culture and heritage and offers beautiful views of Trongsa Dzong and the valley.",
			},
			{
				name: "Chendebji Chorten",
				image: { src: "/chendebji.jpeg", alt: "Chendebji Chortoen" },
				description:
					"Chendebji Chorten is a beautiful Buddhist stupa located along the highway between Trongsa and Wangdue Phodrang.Built in Nepalese architectural style.Inspired by the famous Boudhanath Stupa of Nepal.A peaceful place for prayer and meditation.An interesting stop for cultural sightseeing and photography.",
			},
		],
		activities: [
			{
				name: "Other Tourist Activities in Trongsa",
				description: [
					"Trongsa offers several activities beyond visiting historical and religious monuments. Trekking and hiking, Cultural and religious festivals, Experiencing Village and community tourism, Nature and adventure activities, Local food and handicraft experiences.",
				],
			},
		],
		photos: [{ src: "/trongsadz.jpeg", alt: "Landscape of Phobjikha Valley" }],
	},
	{
		slug: "bumthang",
		name: "Bumthang",
		description:
			"Bumthang is one of the most beautiful and culturally significant tourist destinations in Bhutan...",
		introduction: [
			"Bumthang is one of the most beautiful and culturally significant tourist destinations in Bhutan. Located in the central part of the country, it is often regarded as the spiritual heartland of Bhutan because of its many ancient temples, monasteries, sacred sites and rich Buddhist heritage.",
			"Bumthang is a remarkable tourist destination that combines natural beauty, cultural heritage, religious significance and traditional Bhutanese lifestyles. From exploring ancient temples and historical monuments to enjoying beautiful valleys, trekking, cycling, local food and traditional festivals, Bumthang offers a wide range of experiences.",
			"It is not only a destination for sightseeing but also a place where visitors can experience the authentic culture, spirituality and hospitality of Bhutan. Therefore, Bumthang has great potential for cultural tourism, spiritual tourism, rural tourism and sustainable tourism development.",
		],
		attractions: [
			{
				name: "Jambay Lhakhang",
				image: { src: "/jambeylhakhang.jpeg", alt: "Jambey Lhakhang" },
				description:
					"Jambay Lhakhang is one of the oldest temples in Bhutan, believed to have been built in the 7th century by Tibetan King SongtsenGampo. It is an important religious and historical site. The famous Jambay Lhakhang Drup festival, featuring traditional mask dances and cultural performances, attracts many visitors.",
			},
			{
				name: "Kurjey Lhakhang",
				image: { src: "/kurjey.jpeg", alt: "Kurjey Lhakhang" },
				description:
					"Kurjey Lhakhang is one of the most sacred Buddhist pilgrimage sites in Bhutan. It is associated with Guru Rinpoche, who is believed to have meditated here and left his body imprint on a rock. The complex consists of three main temples and is surrounded by beautiful natural scenery.",
			},
			{
				name: "Tamshing Lhakhang",
				image: { src: "/tamshing.jpeg", alt: "Tamshing Lhakhang" },
				description:
					"Tamshing Lhakhang was founded in 1501 by Pema Lingpa, a famous Bhutanese religious treasure discoverer. The temple is well known for its ancient Buddhist paintings, religious relics and historical importance.",
			},
			{
				name: "Jakar Dzong",
				image: { src: "/jakardz.jpeg", alt: "Jakar Dzong" },
				description:
					"Jakar Dzong, also known as the Castle of the White Bird, is an important historical fortress overlooking the Choekhor Valley. It offers beautiful panoramic views of the surrounding landscape and represents Bhutanese traditional architecture.",
			},
			{
				name: "Mebar Tsho (Burning Lake)",
				image: { src: "/bruninglake.jpeg", alt: "Burning lake" },
				description:
					"Mebar Tsho, popularly known as Burning Lake, is a sacred site associated with Terton Pema Lingpa. According to religious history, he discovered sacred treasures from the lake while holding a burning butter lamp. Today, it is an important pilgrimage and sightseeing destination.",
			},
		],
		activities: [
			{
				name: "Other Activities for Tourists in Bumthang",
				description: [
					"Apart from visiting historical and religious sites, tourists can enjoy several interesting activities.Hiking and trekking, Experiencing traditional weaving, Farmhouse visits and hot stone baths, Food and culinary experiences, Festival and cultural experiences.",
				],
			},
		],
		photos: [{ src: "/bruninglake.jpeg", alt: "Bumtang valley" }],
	},
];

export function getDestination(slug: string) {
	return destinations.find((destination) => destination.slug === slug);
}
