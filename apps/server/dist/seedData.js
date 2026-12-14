const wikiCiezkowice = 'https://pl.wikipedia.org/wiki/Ci%C4%99%C5%BCkowice';
const wikiSkamieniale = 'https://pl.wikipedia.org/wiki/Rezerwat_przyrody_Skamienia%C5%82e_Miasto';
const wikiKasna = 'https://pl.wikipedia.org/wiki/K%C4%85%C5%9Bna_Dolna';
export const seedPlaces = [
    {
        pl: {
            id: 1,
            slug: 'skamieniale-miasto',
            name: 'Rezerwat przyrody Skamieniałe Miasto',
            category: 'nature',
            shortDescription: 'Najbardziej rozpoznawalna atrakcja Ciężkowic — rezerwat z fantazyjnymi skałami piaskowcowymi.',
            description: `Skamieniałe Miasto to rezerwat przyrody nieożywionej położony na Pogórzu Ciężkowickim. Na obszarze rezerwatu znajdują się liczne ostańce piaskowcowe, w którym każdy z nich ma poszczególną nazwę:
- Czarownica - według jednej z legend to kobieta, która została zamieniona w skałę za złorzeczenie księdzu spieszącemu z Najświętszym Sakramentem do chorego;
- Ratusz -  znajduje się w bezpośrednim sąsiedztwie Czarownicy. Najbezpieczniej jest dostać się do niej przechodząc wiszącą nad drogą kładką. Ma on kształt ambony, a jego najwyższa ściana osiąga wysokość 12 m;
- Grunwald - ma kształt baszty i jest najrozleglejszą skałką w rezerwacie, jej maksymalna wysokość wynosi 17 metrów. Znajduje się tuż obok znajdującego się przed wejściem do rezerwatu parkingu;
- Warownia Dolna i Górna - Warownie to dwie baszty skalne, które są pozostałością po działającym w tym miejscu w XIX wieku kamieniołomie, z którego pozyskiwano piaskowiec do budowy okolicznych domów, a także do budowy linii kolejowej;
- Borsuk -  Stanowi platformę skalną ograniczoną progami i rozczłonkowaną szczelinami i urozmaicenie terenu. Według legendy rycerz został zamieniony w borsuka i tak po dzień dzisiejszy śpi pilnując swoich schowanych w skale kosztowności;
- Piramidy - Według legendy egipski kronikarz zawitał do Skamieniałego Miasta, gdzie kształty skał bardzo mu się spodobały. Kiedy zmarł faraon wybrano rysunki kronikarza do projektu jego grobowca;
- Pustelnia - Jest to skałka samotnie stojąca, nieco powyżej Piramid i Lisiego Wąwozu. Legenda głosi, że dawno temu poza murami miasta w małym domku mieszkał pobożny i dobry pustelnik, który wiódł skromne życie z dala od zgiełku;
- Baszta Paderewskiego - Nazwano skałę na cześć Ignacego Jana Paderewskiego, który był mocno związany z Ciężkowicami. Wmurowano na niej tablicę pamiątkową w 125 rocznicę jego urodzin;
- Skałka z Krzyżem - Ma ona kształt baszty, której ściany sięgają 9 metrów wysokości. Z góry przy dobrej pogodzie podziwiać można rozległą panoramę na okoliczne wzgórza, dolinę rzeki Białej i położone u naszych stóp Ciężkowice.`,
            latitude: 49.776389,
            longitude: 20.966667,
            address: 'Ciężkowice, okolice drogi wojewódzkiej nr 977',
            openingHours: 'teren dostępny sezonowo zgodnie z regulaminem rezerwatu',
            ticketInfo: 'informacje o biletach należy sprawdzić przed wizytą',
            website: 'https://muzeum.ciezkowice.pl/skamieniale-miasto/',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8761-1',
            sourceLabel: 'Wikipedia — Rezerwat przyrody Skamieniałe Miasto',
            sourceUrl: wikiSkamieniale,
            tags: ['skały', 'rezerwat', 'przyroda', 'szlak'],
            isFeatured: true,
            funFact: 'Nazwa rezerwatu wiąże się z legendą o mieście zamienionym w kamień za występne życie mieszkańców.'
        },
        en: {
            id: 1,
            name: 'The Petrified City Nature Reserve',
            shortDescription: 'The most recognizable attraction in Ciężkowice—a nature reserve featuring fanciful sandstone formations.',
            description: 'The Petrified City is a nature reserve dedicated to inanimate natural features, located in the Ciężkowice Foothills. The reserve contains numerous sandstone outcrops, including Czarownica, Ratusz, Grunwald, Grzybek, and Skałka z Krzyżem. The site combines natural, scenic, and educational values.',
            openingHours: 'The area is open seasonally in accordance with the reserve\'s regulations',
            ticketInfo: 'The area is open seasonally in accordance with the reserve\'s regulations',
            tags: ["rocks", "nature reserve", "nature", "trail"],
            funFact: 'The name of the reserve is linked to a legend about a city that was turned to stone because of the wicked life of their people.'
        }
    },
    {
        pl: {
            id: 2,
            slug: 'wodospad-czarownic',
            name: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
            category: 'nature',
            shortDescription: 'Malowniczy wąwóz w pobliżu Skamieniałego Miasta, zakończony wodospadem.',
            description: 'Wąwóz Ciężkowicki, nazywany także Wąwozem Czarownic, stanowi naturalne uzupełnienie zwiedzania Skamieniałego Miasta. Według źródeł obiekt objęto ochroną jako pomnik przyrody „Wodospad”. Trasa jest atrakcyjna szczególnie dla osób zainteresowanych geologią i krajobrazem Pogórza.',
            latitude: 49.7779,
            longitude: 20.9785,
            address: 'okolice rezerwatu Skamieniałe Miasto, Ciężkowice',
            openingHours: 'teren dostępny sezonowo, zależnie od warunków pogodowych',
            ticketInfo: 'informacje lokalne do uzupełnienia',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8827-1',
            sourceLabel: 'Wikipedia — Rezerwat przyrody Skamieniałe Miasto',
            sourceUrl: wikiSkamieniale,
            tags: ['wąwóz', 'wodospad', 'przyroda', 'spacer'],
            isFeatured: true,
            funFact: 'W pobliżu rezerwatu wymienia się jeden z najgłębszych wąwozów na polskim Pogórzu.'
        },
        en: {
            id: 2,
            name: 'The Ciężkowicki Gorge and the Witches\' Waterfall',
            shortDescription: 'A picturesque gorge near the Petrified City, ending in a waterfall.',
            description: 'The Ciężkowicki Gorge, also known as the Witches’ Gorge, is a natural complement to a visit to the Petrified City. According to guides, the site has been designated a protected natural monument called “Waterfall.” The trail is particularly appealing to those interested in the geology and landscape of the Pogórze region.',
            openingHours: 'The area is open seasonally, depending on weather conditions',
            ticketInfo: 'The area is open seasonally, depending on weather conditions',
            tags: ["gorge", "waterfall", "nature", "hike"],
            funFact: 'One of the deepest gorges in the Polish Foothills is located near the nature reserve.'
        }
    },
    {
        pl: {
            id: 3,
            slug: 'muzeum-przyrodnicze',
            name: 'Muzeum Przyrodnicze im. Krystyny i Włodzimierza Tomków',
            category: 'museum',
            shortDescription: 'Muzeum prezentujące walory przyrodnicze Ziemi Ciężkowickiej.',
            description: 'Muzeum Przyrodnicze w Ciężkowicach przybliża świat pogórzańskiej fauny i przyrody. Jest ważnym punktem edukacyjnym oraz dobrym uzupełnieniem zwiedzania Skamieniałego Miasta.',
            latitude: 49.790672,
            longitude: 20.97315,
            address: 'ul. 3-go Maja 34, 33-190 Ciężkowice',
            openingHours: 'pon.-czw. 8:00–16:00, pt. 8:00–18:00, sob.-niedz. 10:00–18:00 (wg strony muzeum)',
            ticketInfo: 'cennik do sprawdzenia na stronie muzeum',
            website: 'https://muzeum.ciezkowice.pl/',
            phone: '+48 14 67 67 664',
            imageUrl: 'https://muzeum.ciezkowice.pl/wp-content/uploads/2022/02/home_004.jpg',
            sourceLabel: 'Muzeum Przyrodnicze w Ciężkowicach — strona oficjalna',
            sourceUrl: 'https://muzeum.ciezkowice.pl/',
            tags: ['muzeum', 'edukacja', 'przyroda'],
            isFeatured: true,
            funFact: 'Muzeum działa jako centrum wiedzy o przyrodzie i legendach Pogórza Ciężkowickiego.'
        },
        en: {
            id: 3,
            name: 'The Tomków Natural History Museum',
            shortDescription: 'A museum showcasing the natural beauty of the Ciężkowice region.',
            description: 'The Natural History Museum in Ciężkowice offers a glimpse into the world of the foothills’ fauna and nature. It is an important educational destination and a great complement to a visit to the Petrified City.',
            openingHours: 'mon.-thu. 8 AM – 4 PM, fri. 8 AM – 6 PM, sat.-sun. 10 AM – 6 PM (via museum’s website)',
            ticketInfo: 'Check the price list on the museum\'s website',
            tags: ["museum", "education", "nature"],
            funFact: 'Ciężkowice was granted city rights in 1348, lost them in 1934, and regained them in 1998.'
        }
    },
    {
        pl: {
            id: 4,
            slug: 'rynek-ratusz',
            name: 'Rynek i ratusz w Ciężkowicach',
            category: 'monument',
            shortDescription: 'Historyczne centrum miasta z klasycystycznym ratuszem i dawną zabudową.',
            description: 'Rynek w Ciężkowicach zachował historyczny układ urbanistyczny. W jego obrębie znajdują się obiekty ważne dla lokalnej tożsamości: ratusz, pomnik św. Floriana, ławka Paderewskiego oraz charakterystyczna zabudowa.',
            latitude: 49.786389,
            longitude: 20.974167,
            address: 'Rynek, 33-190 Ciężkowice',
            openingHours: 'przestrzeń publiczna',
            ticketInfo: 'bezpłatnie',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/4efa6f8d-1022-4b0d-8b70-3be372e24272',
            sourceLabel: 'Wikipedia — Ciężkowice',
            sourceUrl: wikiCiezkowice,
            tags: ['rynek', 'ratusz', 'zabytek', 'spacer'],
            isFeatured: true,
            funFact: 'Ciężkowice uzyskały prawa miejskie w 1348 roku, utraciły je w 1934 roku i odzyskały w 1998 roku.'
        },
        en: {
            id: 4,
            name: 'The Market Square and Town Hall in Ciężkowice',
            shortDescription: 'The historic city center with its Neoclassical town hall and historic buildings.',
            description: 'The market square in Ciężkowice has retained its historic urban layout. Within its boundaries are landmarks important to the local identity: the town hall, the statue of St. Florian, Paderewski’s bench, and distinctive buildings.',
            openingHours: 'public space',
            ticketInfo: 'free',
            tags: ["market", "city hall", "historic site", "walk"],
            funFact: 'Nazwa rezerwatu wiąże się z legendą o mieście zamienionym w kamień za występne życie mieszkańców.'
        }
    },
    {
        pl: {
            id: 5,
            slug: 'kosciol-sw-andrzeja',
            name: 'Kościół św. Andrzeja Apostoła',
            category: 'monument',
            shortDescription: 'Neogotycki kościół związany z historią parafii i miasta.',
            description: 'Kościół pw. Pana Jezusa Miłosiernego i św. Andrzeja Apostoła w Ciężkowicach jest ważnym zabytkiem sakralnym. Według źródeł obiekt z początku XX wieku zaprojektował Jan Sas-Zubrzycki.',
            latitude: 49.787038,
            longitude: 20.972117,
            address: 'okolice rynku, Ciężkowice',
            openingHours: 'według porządku parafii',
            ticketInfo: 'bezpłatnie',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/770e2f76-83f8-4ae8-941c-b4ad0c298b53',
            sourceLabel: 'Wikipedia — Ciężkowice',
            sourceUrl: wikiCiezkowice,
            tags: ['kościół', 'zabytek', 'sakralne'],
            isFeatured: false,
            funFact: 'W opisie turystycznym Ciężkowic świątynia jest wymieniana jako jeden z najciekawszych obiektów miasta.'
        },
        en: {
            id: 5,
            name: 'Church of St. Andrew the Apostle',
            shortDescription: 'A Neo-Gothic church linked to the history of the parish and the city.',
            description: 'The Church of the Merciful Jesus and St. Andrew the Apostle in Ciężkowice is an important religious landmark. According to sources, the building, dating from the early 20th century, was designed by Jan Sas-Zubrzycki.',
            openingHours: 'according to the parish schedule',
            ticketInfo: 'free',
            tags: ["church", "historic site", "religious"],
            funFact: 'In the tourist guide to Ciężkowice, the temple is listed as one of the town\'s most interesting sites.'
        }
    },
    {
        pl: {
            id: 6,
            slug: 'park-zdrojowy',
            name: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
            category: 'attraction',
            shortDescription: 'Nowoczesna przestrzeń rekreacyjna związana z wypoczynkiem i hydroterapią.',
            description: 'Park Zdrojowy w Ciężkowicach to współczesna atrakcja rekreacyjna miasta. Według źródeł został otwarty w 2021 roku i wykorzystuje elementy hydroterapii inspirowanej metodą księdza Sebastiana Kneippa.',
            latitude: 49.780582,
            longitude: 20.977072,
            address: 'Ciężkowice',
            openingHours: 'przestrzeń rekreacyjna — godziny do weryfikacji',
            ticketInfo: 'do uzupełnienia',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/16b93079-225e-470e-ad7b-c19c54b390be',
            sourceLabel: 'Wikipedia — Ciężkowice',
            sourceUrl: wikiCiezkowice,
            tags: ['park', 'rekreacja', 'rodzina'],
            isFeatured: false,
            funFact: 'Park pokazuje, że przewodnik obejmuje nie tylko historię, ale też nowe inwestycje turystyczne.'
        },
        en: {
            id: 6,
            name: 'Zbigniew Jurkiewicz Spa Park',
            shortDescription: 'A modern recreational space dedicated to relaxation and hydrotherapy.',
            description: 'The Spa Park in Ciężkowice is a modern recreational attraction in the city. According to sources, it opened in 2021 and incorporates elements of hydrotherapy inspired by Father Sebastian Kneipp’s method.',
            openingHours: 'hours to be verified',
            ticketInfo: 'prices to be verified',
            tags: ["park", "recreation", "family"],
            funFact: 'The park demonstrates that the guide covers not only history but also new tourism projects.'
        }
    },
    {
        pl: {
            id: 7,
            slug: 'sciezka-w-koronach-drzew',
            name: 'Ścieżka w koronach drzew',
            category: 'attraction',
            shortDescription: 'Nowa atrakcja w przysiółku Rakutowa z trasą edukacyjną ponad poziomem terenu.',
            description: 'Ścieżka edukacyjna w koronach drzew w Ciężkowicach została wskazana w źródłach jako atrakcja powstała w 2023 roku. To dobry punkt dla rodzin i osób chcących poznać przyrodę z innej perspektywy.',
            latitude: 49.786892,
            longitude: 21.004747,
            address: 'Rakutowa, Ciężkowice',
            openingHours: 'godziny należy sprawdzić przed wizytą',
            ticketInfo: 'cennik do uzupełnienia',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8782-1',
            sourceLabel: 'Wikipedia — Ciężkowice',
            sourceUrl: wikiCiezkowice,
            tags: ['ścieżka', 'edukacja', 'przyroda', 'rodzina'],
            isFeatured: true,
            funFact: 'Według źródeł ścieżka ma ponad 1 km długości.'
        },
        en: {
            id: 7,
            name: 'The Tree-Top Trail',
            shortDescription: 'A new attraction near Rakutowo featuring an elevated educational trail.',
            description: 'The tree-top educational trail in Ciężkowice is listed in the sources as an attraction built in 2023. It’s a great spot for families and anyone looking to experience nature from a different perspective.',
            openingHours: 'check the hours before your visit',
            ticketInfo: 'prices to be verified',
            tags: ["trail", "education", "nature", "family"],
            funFact: 'According to sources, the trail is over 1 km long.'
        }
    },
    {
        pl: {
            id: 8,
            slug: 'dwor-paderewskiego-kasna-dolna',
            name: 'Dwór Ignacego Jana Paderewskiego w Kąśnej Dolnej',
            category: 'monument',
            shortDescription: 'Zespół dworski związany z Ignacym Janem Paderewskim.',
            description: 'Dwór Paderewskiego w Kąśnej Dolnej to jedno z najważniejszych miejsc kultury w gminie Ciężkowice. W zespole dworskim działa muzeum i Centrum Paderewskiego, organizujące koncerty oraz wydarzenia muzyczne.',
            latitude: 49.7788,
            longitude: 20.9518,
            address: 'Kąśna Dolna 17, 33-190 Ciężkowice',
            openingHours: 'według informacji Centrum Paderewskiego',
            ticketInfo: 'bilety i zwiedzanie według strony Centrum',
            website: 'https://centrumpaderewskiego.pl/',
            phone: '+48 14 600 00 16',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/4d9c4d5e-49e7-4481-9e67-9f028e7991ca',
            sourceLabel: 'Centrum Paderewskiego w Kąśnej Dolnej — strona oficjalna',
            sourceUrl: 'https://centrumpaderewskiego.pl/',
            tags: ['Paderewski', 'muzyka', 'dwór', 'zabytek'],
            isFeatured: true,
            funFact: 'Centrum Paderewskiego organizuje m.in. koncerty i festiwale poświęcone muzyce klasycznej.'
        },
        en: {
            id: 8,
            name: 'Ignacy Jan Paderewski\'s Manor in Kąśna Dolna',
            shortDescription: 'The court ensemble associated with Ignacy Jan Paderewski.',
            description: 'The Paderewski Manor in Kąśna Dolna is one of the most important cultural sites in the municipality of Ciężkowice. The manor complex houses a museum and the Paderewski Center, which organizes concerts and musical events.',
            openingHours: 'according to information from the Paderewski Center',
            ticketInfo: 'Tickets and tours, as listed on the Center\'s website',
            tags: ["Paderewski", "music", "manor", "historic site"],
            funFact: 'The Paderewski Center organizes, among other things, concerts and festivals dedicated to classical music.'
        }
    },
    {
        pl: {
            id: 9,
            slug: 'cmentarz-wojenny-137',
            name: 'Cmentarz wojenny nr 137',
            category: 'history',
            shortDescription: 'Miejsce pamięci z okresu I wojny światowej.',
            description: 'W okolicach Ciężkowic znajdują się cmentarze wojenne z okresu I wojny światowej. Cmentarz nr 137 jest jednym z obiektów przypominających o walkach toczonych w regionie w latach 1914–1915.',
            latitude: 49.786646,
            longitude: 20.969026,
            address: 'Ciężkowice',
            openingHours: 'teren pamięci — dostęp do weryfikacji lokalnej',
            ticketInfo: 'bezpłatnie',
            imageUrl: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/5e43b0c4-237c-4f88-a40b-e9b5f97ca740',
            sourceLabel: 'Wikipedia — Ciężkowice',
            sourceUrl: wikiCiezkowice,
            tags: ['historia', 'I wojna światowa', 'pamięć'],
            isFeatured: false,
            funFact: 'W źródłach wymieniono kilka cmentarzy wojennych w gminie: nr 137, 138, 139, 140 i 141.'
        },
        en: {
            id: 9,
            name: 'War Cemetery nr 137',
            shortDescription: 'A World War I memorial site.',
            description: 'There are World War I military cemeteries in the vicinity of Ciężkowice. Cemetery No. 137 is one of the sites commemorating the battles fought in the region in 1914–1915.',
            openingHours: undefined,
            ticketInfo: 'free',
            tags: ["history", "world war I", "remembrance"],
            funFact: 'The sources list several war cemeteries in the region: nr 137, 138, 139, 140 i 141.'
        }
    },
    {
        pl: {
            id: 10,
            slug: 'maestro-cafe',
            name: 'Kawiarnia Maestro',
            category: 'restaurant',
            shortDescription: 'Kawiarnia działająca przy Centrum Paderewskiego w Kąśnej Dolnej.',
            description: 'Kawiarnia Maestro jest elementem oferty Centrum Paderewskiego. W aplikacji pełni przykładowy rekord kategorii gastronomicznej, który można później rozszerzyć o lokalne restauracje z Ciężkowic.',
            latitude: 49.77882,
            longitude: 20.95182,
            address: 'Kąśna Dolna 17, 33-190 Ciężkowice',
            openingHours: 'według informacji Centrum Paderewskiego',
            ticketInfo: 'nie dotyczy',
            website: 'https://centrumpaderewskiego.pl/kawiarnia-maestro.html',
            imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
            sourceLabel: 'Centrum Paderewskiego — Kawiarnia Maestro',
            sourceUrl: 'https://centrumpaderewskiego.pl/kawiarnia-maestro.html',
            tags: ['kawiarnia', 'gastronomia', 'Paderewski'],
            isFeatured: false,
            funFact: 'To miejsce dobrze pasuje jako przerwa podczas zwiedzania dworku i parku.'
        },
        en: {
            id: 10,
            name: 'Maestro Café',
            shortDescription: 'A café located at the Paderewski Center in Kąśna Dolna.',
            description: 'Maestro Café is part of the Paderewski Center\'s offerings. In the app, it serves as a sample entry for the dining category, which can later be expanded to include local restaurants in Ciężkowice.',
            openingHours: 'according to information from the Paderewski Center',
            ticketInfo: 'not included',
            tags: ["coffee", "dining", "Paderewski"],
            funFact: 'This place is a great spot to take a break while touring the manor house and the park.'
        }
    },
    {
        pl: {
            id: 11,
            slug: 'noclegi-centrum-paderewskiego',
            name: 'Noclegi w Centrum Paderewskiego',
            category: 'lodging',
            shortDescription: 'Przykład bazy noclegowej w gminie Ciężkowice.',
            description: 'Centrum Paderewskiego udostępnia informacje o noclegach w ramach Domu Pracy Twórczej. Rekord pokazuje, jak aplikacja będzie prezentować miejsca noclegowe razem z danymi kontaktowymi i źródłami.',
            latitude: 49.778873,
            longitude: 20.951823,
            address: 'Kąśna Dolna 17, 33-190 Ciężkowice',
            openingHours: 'rezerwacja według zasad obiektu',
            ticketInfo: 'ceny do sprawdzenia na stronie obiektu',
            website: 'https://centrumpaderewskiego.pl/noclegi.html',
            phone: '+48 14 600 00 16',
            imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
            sourceLabel: 'Centrum Paderewskiego — Noclegi',
            sourceUrl: 'https://centrumpaderewskiego.pl/noclegi.html',
            tags: ['nocleg', 'Kąśna Dolna', 'turystyka'],
            isFeatured: false,
            funFact: 'W dalszym etapie można dodać agroturystyki i pensjonaty z całej gminy.'
        },
        en: {
            id: 11,
            name: 'Lodgings in the Paderewski Center',
            shortDescription: 'Accommodations in Ciężkowice.',
            description: 'The Paderewski Center provides information about accommodations through the Creative Work House. The screenshot shows how the app will display accommodation options along with contact information and sources.',
            openingHours: 'Reservation times are within property\'s policies',
            ticketInfo: 'Prices on the property\'s website',
            tags: ['skały', 'rezerwat', 'przyroda', 'szlak'],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 12,
            slug: 'zielona-osada-ciezkowice',
            name: 'Zielona Osada Ciężkowice',
            category: 'lodging',
            shortDescription: 'Wyjątkowy kompleks domków wypoczynkowych w niezwykłe urokliwej miejscowości.',
            description: 'Zielona Osada to kompleks 9 nowo powstałych, całorocznych domków położonych w Ciężkowicach w województwie małopolskim. Czyste powietrze, piękna okolica, cisza - to wszystko czego potrzeba aby odpocząć. Utrzymane w skandynawskim klimacie działają kojąco na zmysły, a przez swoją prostotę nie odwracają uwagi od tego, co widać za oknem.',
            latitude: 49.7845,
            longitude: 21.00502,
            address: 'ul. Partyzantów 102, 33-190 Ciężkowice',
            openingHours: undefined,
            ticketInfo: undefined,
            website: 'https://zielonaosada.eu/',
            imageUrl: 'https://zielonaosada.eu/wp-content/uploads/2023/07/IMG_9642.jpg',
            sourceLabel: 'Zielona Osada',
            sourceUrl: 'https://zielonaosada.eu/',
            tags: ["domki", "sauna", "basen"],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 12,
            name: 'Zielona Osada Lodgings',
            shortDescription: 'A unique complex of vacation cottages in an exceptionally charming town.',
            description: 'Zielona Osada is a complex of 9 newly built, year-round cottages located in Ciężkowice in the Lesser Poland Voivodeship. Fresh air, beautiful surroundings, and peace and quiet—that’s all you need to relax. Designed in a Scandinavian style, they soothe the senses, and their simplicity ensures they don’t distract from the view outside the window.',
            openingHours: undefined,
            ticketInfo: undefined,
            tags: ["cottages", "sauna", "swimming pool"],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 13,
            slug: 'burgerownia-ciezkowice',
            name: 'Burgerownia Ciężkowice',
            category: 'restaurant',
            shortDescription: 'Mała restauracja serwująca nie tylko burgery, ale także steki, pizze, zapiekanki i napoje.',
            description: 'Cudowna atmosfera, walentynkowy wystrój, który tworzy naprawdę fajny klimat. Obsługa też jak najbardziej na plus, pełen profesjonalizm i bardzo miłe podejście do klienta.',
            latitude: 49.785265,
            longitude: 20.967168,
            address: 'ul. Cieszki 2, 33-190 Ciężkowice',
            openingHours: '12:00 - 20:00',
            ticketInfo: undefined,
            website: 'https://www.facebook.com/burgerowniaciezkowice/',
            imageUrl: 'https://scontent.fktw4-1.fna.fbcdn.net/v/t1.6435-9/206094095_340319850862070_2687073827674498137_n.jpg?stp=dst-jpg_tt6&cstp=mx728x960&ctp=s728x960&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=3DbmBfCP8bEQ7kNvwFz3SpM&_nc_oc=AdrMwis0z6PrXiVMSVfY5bm2E2s_8RaFsWyvJaOPMWjiwkqWI7AGTqEywmgvfJlUEfg&_nc_zt=23&_nc_ht=scontent.fktw4-1.fna&_nc_gid=wg-rLzGX6OLZyIlsVrf2RA&_nc_ss=7b389&oh=00_AQX7C2dqfW6Yat4jWNvVgMR2H7B3aEycbtXil7WJ2T0pAg&oe=6B34E6BD',
            sourceLabel: 'Burgerownia Ciężkowice',
            sourceUrl: 'https://www.facebook.com/burgerowniaciezkowice/',
            tags: ["bar", "burger", "pizza"],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 13,
            name: 'Ciężkowice Burger Joint',
            shortDescription: 'A small restaurant that serves not only burgers, but also steaks, pizzas, casseroles, and drinks.',
            description: 'A wonderful atmosphere, Valentine\'s Day decorations that create a really nice vibe. The service was also top-notch—completely professional and with a very friendly attitude toward customers.',
            openingHours: '12 AM – 8 PM',
            ticketInfo: '12 AM – 8 PM',
            tags: ["bar", "burger", "pizza"],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 14,
            slug: 'u-kazika',
            name: 'U Kazika',
            category: 'lodging',
            shortDescription: 'Oferowanie noclegów w komfortowo urządzonych i wyposażonych pokojach.',
            description: 'Gospodarstwo Agroturystyczne "U Kazika" w Ciężkowicach to kameralny i urokliwy ośrodek. Ulokoway w okolicy atrakcyjnej turystycznej, zapewnia swoim gościom komfortowe warunki wypoczynku.',
            latitude: 49.784484,
            longitude: 20.980617,
            address: 'ul. Stawicka 28, 33-190 Ciężkowice',
            openingHours: undefined,
            ticketInfo: undefined,
            website: 'https://www.nocowanie.pl/rezerwuj/1572845-agroturystyka-u-kazika-ciezkowice/',
            imageUrl: 'https://i.wpimg.pl/2400x1600/i.szalas.hu/hotels/1572845/original/41241457.webp',
            sourceLabel: 'U Kazika',
            sourceUrl: 'https://www.nocowanie.pl/rezerwuj/1572845-agroturystyka-u-kazika-ciezkowice/',
            tags: ["Baseny", "pokoje dwu - trzy osobowe", "każdy pokój posiada prywatną łazienkę."],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 14,
            name: 'Agritourism Farm  "U Kazika"',
            shortDescription: 'Offering accommodations in comfortably furnished and equipped rooms.',
            description: 'The "U Kazika" Agritourism Farm in Ciężkowice is an intimate and charming resort. Located in a popular tourist area, it offers its guests a comfortable place to relax.',
            openingHours: undefined,
            ticketInfo: undefined,
            tags: ["rooms", "pools", "private bathroom"],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 15,
            slug: 'osrodek-wypoczynkowy-pod-skamienialym-miastem',
            name: 'Ośrodek Wypoczynkowy "Pod Skamieniałym Miastem"',
            category: 'lodging',
            shortDescription: 'Ośrodek Wypoczynkowy „Pod Skamieniałym” w Ciężkowicach to Kemping Małopolskie z polem namiotowym i domkami letniskowymi.',
            description: 'Na terenie campingu czeka wiele atrakcji: basen zewnętrzny, strefa SPA oraz strefa sportowa (boisko typu Orlik, kort tenisowy, boisko do siatkówki i koszykówki). Do dyspozycji gości są także: bilard, dart, ping-pong, piłkarzyki i cymbergaj. Tuż obok kempingu płynie rzeka – prowadzi do niej bezpośrednie wyjście furtką z terenu obiektu.',
            latitude: 49.790698,
            longitude: 20.975797,
            address: 'ul. Okrężna 1, 33-190 Ciężkowice',
            openingHours: undefined,
            ticketInfo: undefined,
            website: 'https://www.podskamienialym.pl/',
            imageUrl: 'https://www.podskamienialym.pl/wp-content/uploads/2025/03/4a.jpg',
            sourceLabel: 'Ośrodek Wypoczynkowy " Pod Skamieniałym Miastem"',
            sourceUrl: 'https://centrumpaderewskiego.pl/kawiarnia-maestro.html',
            tags: ["Ośrodek posiada domki", "basen zewnętrzny", "strefę SPA oraz strefę sportową"],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 15,
            name: '"Pod Skamieniałym Miastem" Vacation Resort',
            shortDescription: 'This Vacation Resort has a campground with a tent site and vacation cabins.',
            description: 'There are many attractions on the campground grounds: an outdoor pool, a spa area, and a sports area (an Orlik-style soccer field, a tennis court, and volleyball and basketball courts). Guests can also enjoy billiards, darts, ping-pong, foosball, and air hockey. A river flows right next to the campground—there’s direct access to it through a gate on the campground grounds.',
            openingHours: undefined,
            ticketInfo: undefined,
            tags: ["camping", "outdoor pool", "spa area", "sports area"],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 16,
            slug: 'restauracja-pod-wodospadem',
            name: 'Restauracja pod Wodospadem',
            category: 'restaurant',
            shortDescription: 'Bardzo przyjemne miejsce z pięknym wystrojem i świetną, bardzo miłą obsługą. Czuć fajny klimat już od wejścia.',
            description: 'Restauracja Pod Wodospadem mieści się w Ciężkowicach i charakteryzuje się przytulnym wystrojem oraz klimatyczną atmosferą, która sprzyja spotkaniom rodzinnym i towarzyskim. Lokal słynie z szerokiego wyboru dań, obejmującego zarówno klasyczne placki po węgiersku i burgery, jak i popularny ramen. W ofercie dostępne są także aromatyczna kawa oraz zimowa wersja rozgrzewającej herbaty.',
            latitude: 49.784570,
            longitude: 20.973594,
            address: 'ul. Tysiąclecia 10A, 33-190 Ciężkowice',
            openingHours: '11:00 - 19:00',
            ticketInfo: undefined,
            website: 'https://www.orlygastronomii.pl/profile-660822-restauracja-pod-wodospadem',
            imageUrl: 'https://scontent.fktw1-1.fna.fbcdn.net/v/t39.30808-6/886167527_4453734461542298_2893426434892015437_n.avif?stp=dst-jpg_tt6&cstp=mx1496x1496&ctp=s1496x1496&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=J9NmQ4azRNYQ7kNvwHxMtU8&_nc_oc=AdqwReEErAULjmBWDifww4Q518nQKn1S4V_q5Lh9oK2hrOIXRqTxdbsqw16t0DeCpiY&_nc_zt=23&_nc_ht=scontent.fktw1-1.fna&_nc_gid=10R1qWYYnc5D3OesCkJhoQ&_nc_ss=7b3a8&oh=00_AQWUsMPDb8gFj4DsZP9GPhNTGiltw-IzOcEG8KrRqPJxpg&oe=6B13610D',
            sourceLabel: 'Restauracja pod Wodospadem',
            sourceUrl: 'https://www.orlygastronomii.pl/profile-660822-restauracja-pod-wodospadem',
            tags: [],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 16,
            name: 'The Restaurant Under the Waterfall',
            shortDescription: 'A very pleasant place with beautiful decor and great, very friendly service. You can feel the cool vibe as soon as you walk in.',
            description: 'The Pod Wodospadem restaurant is located in Ciężkowice and features a cozy interior and a charming atmosphere that’s perfect for family gatherings and social events. The restaurant is known for its wide selection of dishes, ranging from classic Hungarian-style pancakes and burgers to the popular ramen. The menu also features aromatic coffee and a winter version of warming tea.',
            openingHours: '11 AM – 7 PM',
            ticketInfo: undefined,
            tags: [],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 17,
            slug: 'spizarnia-w-ratuszu-ciezkowice',
            name: 'Spiżarnia w Ratuszu Ciężkowice',
            category: 'restaurant',
            shortDescription: 'W porze obiadowej w weekend trzeba liczyć się z nieco dłuższym czasem oczekiwania, ale obsługa uczciwie informuje o tym od razu. Warto uzbroić się w cierpliwość – fasolka po bretońsku była znakomita.',
            description: 'Pyszna, domowa kuchnia w klimatycznym wnętrzu sprawia, że wizyta w Restauracji Spiżarnia w Ratuszu zostaje w pamięci na długo.',
            latitude: 49.786217,
            longitude: 20.973857,
            address: 'Rynek 1, 33-190 Ciężkowice',
            openingHours: '9:00 - 19:00',
            ticketInfo: undefined,
            website: 'https://www.zlotafirma.pl/company/restauracja-spizarnia-w-ratuszu-5393632',
            imageUrl: 'https://scontent.fktw4-1.fna.fbcdn.net/v/t39.30808-6/897676545_122231085926482786_4594391729025617721_n.avif?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=5QLBzqLi_mcQ7kNvwGipmjC&_nc_oc=AdpCBxnsBKlaGBG0LsTZSNuJpaWo78NbEc8UvSks6UsDijk4UmXgqQDNmRn4pSIVU5I&_nc_zt=23&_nc_ht=scontent.fktw4-1.fna&_nc_gid=oX5n3zqFRTcWhH5VjDby7g&_nc_ss=7b3a8&oh=00_AQV0bhoypzFy1Os1qVDS2FqvG6kPJCHEwdxeg1W7Yl-VuQ&oe=6B137D6C',
            sourceLabel: 'Spiżarnia w Ratuszu',
            sourceUrl: 'https://www.zlotafirma.pl/company/restauracja-spizarnia-w-ratuszu-5393632',
            tags: [],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 17,
            name: 'The Pantry at the Ciężkowice Town Hall',
            shortDescription: 'During lunch hours on the weekend, you should expect a slightly longer wait, but the staff honestly lets you know right away. It’s worth being patient—the baked beans were excellent.',
            description: 'Delicious, home-style cuisine served in an atmospheric setting makes a visit to the Spiżarnia Restaurant in the Town Hall a memorable experience.',
            openingHours: '9 AM – 7 PM',
            ticketInfo: undefined,
            tags: [],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 18,
            slug: 'bar-pod-grunwaldem',
            name: 'Bar pod Grunwaldem',
            category: 'restaurant',
            shortDescription: 'Smaczny placek po węgiersku, pyszne pierogi z jagodami (mięciutkie ciasto). Miła obsługa.',
            description: 'Bar pod Grunwaldem znajduje się w pobliżu rezerwatu przyrody Skamieniałe miasto w Ciężkowicach. Oferuje dania typu fast food np. kebaby.',
            latitude: 49.776530,
            longitude: 20.964380,
            address: 'ul. Krynicka 79, 33-190 Ciężkowice',
            openingHours: '10:00 - 18:30',
            ticketInfo: undefined,
            website: 'https://skamienialemiasto.pl/strefa-turysty/gastronomia/',
            imageUrl: 'https://fotopolska.eu/3031/3031600/843/Ciezkowice_Bar_pod_Grunwaldem.webp',
            sourceLabel: 'Bar pod Grunwaldem',
            sourceUrl: 'https://skamienialemiasto.pl/strefa-turysty/gastronomia/',
            tags: [],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 18,
            name: 'The Bar at Grunwald',
            shortDescription: 'A tasty Hungarian-style cake, delicious blueberry dumplings (with super soft dough). Friendly service.',
            description: 'The Bar pod Grunwaldem is located near the "Petrified City" nature reserve in Ciężkowice. It offers fast food, such as kebabs.',
            openingHours: '10 AM – 6:30 PM',
            ticketInfo: undefined,
            tags: [],
            funFact: undefined
        }
    },
    {
        pl: {
            id: 19,
            slug: 'zajazd-relax',
            name: 'Zajazd Relax',
            category: 'restaurant',
            shortDescription: 'Jedzenie bardzo dobre, obsługa miła.',
            description: 'Obiekt wypoczynkowo rozrywkowy  usytuowany w pięknym zakątku Pogórza Ciężkowickiego w pobliżu Skamieniałego Miasta. Zajazd oferuje Państwu przemiłą atmosferę, fachową obsługę i wyśmienitą kuchnię.',
            latitude: 49.784831,
            longitude: 20.962690,
            address: 'Jana Brońka 6, 33-190 Ciężkowice',
            openingHours: '11:00 - 19:00',
            ticketInfo: undefined,
            website: 'https://www.zajazdrelax.pl/',
            imageUrl: 'https://www.zajazdrelax.pl/wp-content/uploads/2024/06/447410945_1122224489429680_1698406189953550425_n-1.jpg',
            sourceLabel: 'Zajazd Relax',
            sourceUrl: 'https://www.zajazdrelax.pl/',
            tags: [],
            isFeatured: false,
            funFact: undefined
        },
        en: {
            id: 19,
            name: 'Relax Inn',
            shortDescription: 'The food is very good, and the service is friendly.',
            description: 'A leisure and entertainment facility located in a beautiful corner of the Ciężkowice Foothills, near the Petrified City. The inn offers you a warm and welcoming atmosphere, professional service, and delicious cuisine.',
            openingHours: '11 AM – 7 PM',
            ticketInfo: undefined,
            tags: [],
            funFact: undefined
        }
    }
];
export const seedPlacePhotos = [
    {
        placeSlug: 'skamieniale-miasto',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8761-1',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8701',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8693',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8696',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8665',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/DSCF6106',
                caption: 'Rezerwat przyrody Skamieniałe Miasto',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
        ]
    },
    {
        placeSlug: 'wodospad-czarownic',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8827-1',
                caption: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8831-1',
                caption: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/DSCF6190-1',
                caption: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/DSCF6192-1',
                caption: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/DSCF6195-1',
                caption: 'Wąwóz Ciężkowicki i Wodospad Czarownic',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'muzeum-przyrodnicze',
        photos: [
            {
                url: 'https://muzeum.ciezkowice.pl/wp-content/uploads/2022/02/home_004.jpg',
                caption: 'Muzeum Przyrodnicze im. Krystyny i Włodzimierza Tomków',
                sourceLabel: 'Muzeum Przyrodnicze w Ciężkowicach — strona oficjalna',
                sourceUrl: 'https://muzeum.ciezkowice.pl/',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'rynek-ratusz',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/4efa6f8d-1022-4b0d-8b70-3be372e24272',
                caption: 'Rynek i ratusz w Ciężkowicach',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/0ca70f06-c283-42c3-a778-2a97088e31b6',
                caption: 'Rynek i ratusz w Ciężkowicach',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/1ef328b9-2858-42bc-b7d0-fe50a8b67065',
                caption: 'Rynek i ratusz w Ciężkowicach',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/6db2c2c4-f1ee-460a-86ba-18b62405b8fe',
                caption: 'Rynek i ratusz w Ciężkowicach',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/7e3145e6-f096-48e6-a293-b0d17dfc8e99',
                caption: 'Rynek i ratusz w Ciężkowicach',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'kosciol-sw-andrzeja',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/770e2f76-83f8-4ae8-941c-b4ad0c298b53',
                caption: 'Kościół św. Andrzeja Apostoła',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/df537a67-3ee8-472b-844d-545143650eef',
                caption: 'Kościół św. Andrzeja Apostoła',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
        ]
    },
    {
        placeSlug: 'park-zdrojowy',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/16b93079-225e-470e-ad7b-c19c54b390be',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/23ae64f3-f32e-4518-8205-99b230717b42',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/be3113fe-badd-4495-8d3e-d73b7af2f242',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/74a9acf4-fd8f-451d-8f62-b15c41f5687f',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/71f73af2-a550-4b1c-b1a5-106bffdbc58c',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/2fd26204-61d4-4fc3-bd3c-5accae2c311b',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/7aeb9902-15f1-4d96-9637-e3965a360bf6',
                caption: 'Park Zdrojowy im. Zbigniewa Jurkiewicza',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'sciezka-w-koronach-drzew',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8782-1',
                caption: 'Ścieżka w koronach drzew',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8781-1',
                caption: 'Ścieżka w koronach drzew',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8824',
                caption: 'Ścieżka w koronach drzew',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8819-1',
                caption: 'Ścieżka w koronach drzew',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'dwor-paderewskiego-kasna-dolna',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/4d9c4d5e-49e7-4481-9e67-9f028e7991ca',
                caption: 'Dwór Ignacego Jana Paderewskiego w Kąśnej Dolnej',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/083a9bc0-1a87-4d8b-8bef-75e2fb8cf59d',
                caption: 'Dwór Ignacego Jana Paderewskiego w Kąśnej Dolnej',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/53862c22-9232-4878-87ca-ad046d940c87',
                caption: 'Dwór Ignacego Jana Paderewskiego w Kąśnej Dolnej',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/100_8748',
                caption: 'Dwór Ignacego Jana Paderewskiego w Kąśnej Dolnej',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
        ]
    },
    {
        placeSlug: 'cmentarz-wojenny-137',
        photos: [
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/5e43b0c4-237c-4f88-a40b-e9b5f97ca740',
                caption: 'Cmentarz wojenny nr 137',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: true
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/7f8df604-c0be-4bac-9558-31e2e0050608',
                caption: 'Cmentarz wojenny nr 137',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            },
            {
                url: 'https://res.cloudinary.com/yliymd6f/image/upload/f_auto,q_auto/e1946af6-5502-4740-a4e7-bd7331b4620e',
                caption: 'Cmentarz wojenny nr 137',
                sourceLabel: 'fot. Robert Wilk',
                sourceUrl: 'materiał własny',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'maestro-cafe',
        photos: [
            {
                url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
                caption: 'Kawiarnia Maestro',
                sourceLabel: 'Centrum Paderewskiego — Kawiarnia Maestro',
                sourceUrl: 'https://centrumpaderewskiego.pl/kawiarnia-maestro.html',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'noclegi-centrum-paderewskiego',
        photos: [
            {
                url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
                caption: 'Noclegi w Centrum Paderewskiego',
                sourceLabel: 'Centrum Paderewskiego — Noclegi',
                sourceUrl: 'https://centrumpaderewskiego.pl/noclegi.html',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'zielona-osada-ciezkowice',
        photos: [
            {
                url: 'https://zielonaosada.eu/wp-content/uploads/2023/07/IMG_9642.jpg',
                caption: 'Zielona Osada',
                sourceLabel: 'Zielona Osada',
                sourceUrl: 'https://zielonaosada.eu/',
                isMain: true
            },
            {
                url: 'https://zielonaosada.eu/wp-content/uploads/2023/02/IMG_8246.jpg',
                caption: 'Zielona Osada',
                sourceLabel: 'Zielona Osada',
                sourceUrl: 'https://zielonaosada.eu/',
                isMain: false
            },
            {
                url: 'https://zielonaosada.eu/wp-content/uploads/2023/05/IMG_8267.jpg',
                caption: 'Zielona Osada',
                sourceLabel: 'Zielona Osada',
                sourceUrl: 'https://zielonaosada.eu/',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'burgerownia-ciezkowice',
        photos: [
            {
                url: 'https://scontent.fktw4-1.fna.fbcdn.net/v/t1.6435-9/206094095_340319850862070_2687073827674498137_n.jpg?stp=dst-jpg_tt6&cstp=mx728x960&ctp=s728x960&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=3DbmBfCP8bEQ7kNvwFz3SpM&_nc_oc=AdrMwis0z6PrXiVMSVfY5bm2E2s_8RaFsWyvJaOPMWjiwkqWI7AGTqEywmgvfJlUEfg&_nc_zt=23&_nc_ht=scontent.fktw4-1.fna&_nc_gid=wg-rLzGX6OLZyIlsVrf2RA&_nc_ss=7b389&oh=00_AQX7C2dqfW6Yat4jWNvVgMR2H7B3aEycbtXil7WJ2T0pAg&oe=6B34E6BD',
                caption: 'Burgerownia Ciężkowice',
                sourceLabel: 'Burgerownia Ciężkowice',
                sourceUrl: 'https://www.facebook.com/burgerowniaciezkowice/',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'u-kazika',
        photos: [
            {
                url: 'https://i.wpimg.pl/2400x1600/i.szalas.hu/hotels/1572845/original/41241457.webp',
                caption: 'U Kazika',
                sourceLabel: 'U Kazika',
                sourceUrl: 'https://www.nocowanie.pl/rezerwuj/1572845-agroturystyka-u-kazika-ciezkowice/',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'osrodek-wypoczynkowy-pod-skamienialym-miastem',
        photos: [
            {
                url: 'https://www.podskamienialym.pl/wp-content/uploads/2025/03/4a.jpg',
                caption: 'Ośrodek Wypoczynkowy "Pod Skamieniałym Miastem"',
                sourceLabel: 'Ośrodek Wypoczynkowy "Pod Skamieniałym Miastem"',
                sourceUrl: 'https://www.podskamienialym.pl/',
                isMain: true
            },
            {
                url: 'https://www.podskamienialym.pl/wp-content/uploads/2026/07/WhatsAppImage2026-07-01at11.34.46.jpeg',
                caption: 'Ośrodek Wypoczynkowy "Pod Skamieniałym Miastem"',
                sourceLabel: 'Ośrodek Wypoczynkowy "Pod Skamieniałym Miastem"',
                sourceUrl: 'https://www.podskamienialym.pl/',
                isMain: false
            }
        ]
    },
    {
        placeSlug: 'restauracja-pod-wodospadem',
        photos: [
            {
                url: 'https://scontent.fktw1-1.fna.fbcdn.net/v/t39.30808-6/886167527_4453734461542298_2893426434892015437_n.avif?stp=dst-jpg_tt6&cstp=mx1496x1496&ctp=s1496x1496&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=J9NmQ4azRNYQ7kNvwHxMtU8&_nc_oc=AdqwReEErAULjmBWDifww4Q518nQKn1S4V_q5Lh9oK2hrOIXRqTxdbsqw16t0DeCpiY&_nc_zt=23&_nc_ht=scontent.fktw1-1.fna&_nc_gid=10R1qWYYnc5D3OesCkJhoQ&_nc_ss=7b3a8&oh=00_AQWUsMPDb8gFj4DsZP9GPhNTGiltw-IzOcEG8KrRqPJxpg&oe=6B13610D',
                caption: 'Restauracja pod Wodospadem Ciężkowice',
                sourceLabel: 'Restauracja pod Wodospadem Ciężkowice',
                sourceUrl: 'https://www.orlygastronomii.pl/profile-660822-restauracja-pod-wodospadem',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'spizarnia-w-ratuszu-ciezkowice',
        photos: [
            {
                url: 'https://scontent.fktw4-1.fna.fbcdn.net/v/t39.30808-6/897676545_122231085926482786_4594391729025617721_n.avif?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=5QLBzqLi_mcQ7kNvwGipmjC&_nc_oc=AdpCBxnsBKlaGBG0LsTZSNuJpaWo78NbEc8UvSks6UsDijk4UmXgqQDNmRn4pSIVU5I&_nc_zt=23&_nc_ht=scontent.fktw4-1.fna&_nc_gid=oX5n3zqFRTcWhH5VjDby7g&_nc_ss=7b3a8&oh=00_AQV0bhoypzFy1Os1qVDS2FqvG6kPJCHEwdxeg1W7Yl-VuQ&oe=6B137D6C',
                caption: 'Restauracja w Ratuszu Ciężkowice',
                sourceLabel: 'Restauracja w Ratuszu Ciężkowice',
                sourceUrl: 'https://www.zlotafirma.pl/company/restauracja-spizarnia-w-ratuszu-5393632',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'bar-pod-grunwaldem',
        photos: [
            {
                url: 'https://fotopolska.eu/3031/3031600/843/Ciezkowice_Bar_pod_Grunwaldem.webp',
                caption: 'Bar pod Grunwaldem',
                sourceLabel: 'Bar pod Grunwaldem',
                sourceUrl: 'https://skamienialemiasto.pl/strefa-turysty/gastronomia/',
                isMain: true
            }
        ]
    },
    {
        placeSlug: 'zajazd-relax',
        photos: [
            {
                url: 'https://www.zajazdrelax.pl/wp-content/uploads/2024/06/447410945_1122224489429680_1698406189953550425_n-1.jpg',
                caption: 'Zajazd Relax',
                sourceLabel: 'Zajazd Relax',
                sourceUrl: 'https://www.zajazdrelax.pl/',
                isMain: true
            }
        ]
    }
];
export const seedRoutes = [
    {
        pl: {
            id: 1,
            slug: 'trasa-rynek-skamieniale-miasto',
            title: 'Spacer: rynek — Muzeum — Skamieniałe Miasto',
            type: 'walking',
            distanceKm: 4.2,
            duration: '2,5–3,5 godziny',
            difficulty: 'łatwa',
            description: 'Propozycja krótkiego spaceru łączącego centrum Ciężkowic, Muzeum Przyrodnicze i rezerwat Skamieniałe Miasto. Trasa jest dobra jako podstawa wycieczki 1-dniowej.',
            points: [
                { name: 'Rynek i ratusz', latitude: 49.786389, longitude: 20.974167 },
                { name: 'Muzeum Przyrodnicze', latitude: 49.7878, longitude: 20.9742 },
                { name: 'Skamieniałe Miasto', latitude: 49.776389, longitude: 20.966667 },
                { name: 'Wodospad Czarownic', latitude: 49.7779, longitude: 20.9785 }
            ],
            sourceLabel: 'Wikipedia — Ciężkowice / Skamieniałe Miasto',
            sourceUrl: wikiCiezkowice
        },
        en: {
            id: 1,
            title: 'Walk: Market Square — Museum — Petrified City',
            duration: '2,5–3,5 hours',
            description: 'Here’s a suggestion for a short walk connecting the center of Ciężkowice, the Natural History Museum, and the Skamieniałe Miasto Nature Reserve. The route is a good starting point for a beginner trip.',
            points: [{ "name": "Market Square and City Hall", "latitude": 49.786389, "longitude": 20.974167 }, { "name": "Natural History Museum", "latitude": 49.7878, "longitude": 20.9742 }, { "name": "The Petrified City", "latitude": 49.776389, "longitude": 20.966667 }, { "name": "The Tree-Top Trail", "latitude": 49.786892, "longitude": 21.004747 }]
        }
    },
    {
        pl: {
            id: 2,
            slug: 'trasa-kultura-paderewski',
            title: 'Szlak kultury: Ciężkowice — Kąśna Dolna',
            type: 'trail',
            distanceKm: 7.5,
            duration: 'pół dnia',
            difficulty: 'średnia',
            description: 'Trasa łącząca centrum Ciężkowic z Kąśną Dolną i Dworem Ignacego Jana Paderewskiego. Dobra propozycja na drugi dzień zwiedzania.',
            points: [
                { name: 'Rynek w Ciężkowicach', latitude: 49.786389, longitude: 20.974167 },
                { name: 'Park Zdrojowy', latitude: 49.7912, longitude: 20.9765 },
                { name: 'Dwór Paderewskiego', latitude: 49.781944, longitude: 20.945833 }
            ],
            sourceLabel: 'Centrum Paderewskiego / Wikipedia — Kąśna Dolna',
            sourceUrl: 'https://centrumpaderewskiego.pl/'
        },
        en: {
            id: 2,
            title: 'Cultural Trail: Ciężkowice — Kąśna Dolna',
            duration: 'half a day',
            description: 'A route connecting the center of Ciężkowice with Kąśna Dolna and Ignacy Jan Paderewski’s manor. A good option for the second day of sightseeing.',
            points: [{ "name": "Market Square in Ciężkowice", "latitude": 49.786389, "longitude": 20.974167 }, { "name": "Spa Park", "latitude": 49.7912, "longitude": 20.9765 }, { "name": "Paderewski's Manor", "latitude": 49.781944, "longitude": 20.945833 }]
        }
    }
];
export const seedItineraries = [
    {
        pl: {
            id: 1,
            slug: 'wycieczka-1-dniowa',
            title: 'Wycieczka 1-dniowa po Ciężkowicach',
            type: 'one_day',
            description: 'Plan dla osoby, która chce w jeden dzień zobaczyć najważniejsze atrakcje miasta i okolicy.',
            days: [
                {
                    day: 1,
                    title: 'Ciężkowice w pigułce',
                    summary: 'Rynek, muzeum, Skamieniałe Miasto, Wodospad Czarownic i odpoczynek w parku.',
                    items: [
                        { time: '09:00', title: 'Start na rynku', description: 'Krótki spacer po centrum, ratusz i zabudowa rynku.', placeSlug: 'rynek-ratusz' },
                        { time: '10:00', title: 'Muzeum Przyrodnicze', description: 'Wprowadzenie do przyrody Pogórza Ciężkowickiego.', placeSlug: 'muzeum-przyrodnicze' },
                        { time: '12:00', title: 'Skamieniałe Miasto', description: 'Przejście przez najważniejsze formacje skalne.', placeSlug: 'skamieniale-miasto' },
                        { time: '14:30', title: 'Wąwóz i Wodospad Czarownic', description: 'Krótka trasa przyrodnicza po rezerwacie.', placeSlug: 'wodospad-czarownic' },
                        { time: '16:00', title: 'Park Zdrojowy', description: 'Odpoczynek i zakończenie zwiedzania.', placeSlug: 'park-zdrojowy' }
                    ]
                }
            ]
        },
        en: {
            id: 1,
            title: 'A 1-Day Tour of Ciężkowice',
            description: 'An itinerary for anyone who wants to see the top attractions in the city and the surrounding area in a single day.',
            days: [
                {
                    "day": 1,
                    "title": "Ciężkowice at a Glance",
                    "summary": "The market, the museum, the Petrified City, the Witches' Waterfall, and some downtime in the park.",
                    "items": [
                        { "time": "09:00", "title": "Start in Market Square", "description": "A short walk through downtown, past City Hall and the buildings surrounding the market.", "placeSlug": "rynek-ratusz" },
                        { "time": "10:00", "title": "Natural History Museum", "description": "An Introduction to the Natural Environment of the Ciężkowice Foothills.", "placeSlug": "muzeum-przyrodnicze" },
                        { "time": "12:00", "title": "The Petrified City", "description": "A hike through the most important rock formations.", "placeSlug": "skamieniale-miasto" },
                        { "time": "14:00", "title": "The Witches' Gorge and Waterfall", "description": "A short nature trail through the reserve.", "placeSlug": "wodospad-czarownic" },
                        { "time": "16:00", "title": "Spa Park Ciężkowice", "description": "A break and the end of the tour.", "placeSlug": "park-zdrojowy" }
                    ]
                }
            ]
        }
    },
    {
        pl: {
            id: 2,
            slug: 'wycieczka-2-dniowa',
            title: 'Wycieczka 2-dniowa: przyroda i kultura',
            type: 'two_day',
            description: 'Plan rozbudowany o Kąśną Dolną, Dwór Paderewskiego i ścieżkę w koronach drzew.',
            days: [
                {
                    day: 1,
                    title: 'Przyroda Ciężkowic',
                    summary: 'Dzień przeznaczony na centrum miasta, muzeum i Skamieniałe Miasto.',
                    items: [
                        { time: '09:00', title: 'Rynek i ratusz', description: 'Wprowadzenie historyczne do miasta.', placeSlug: 'rynek-ratusz' },
                        { time: '10:00', title: 'Muzeum Przyrodnicze', description: 'Poznanie przyrody regionu.', placeSlug: 'muzeum-przyrodnicze' },
                        { time: '12:00', title: 'Skamieniałe Miasto', description: 'Najważniejszy punkt przyrodniczy aplikacji.', placeSlug: 'skamieniale-miasto' },
                        { time: '15:00', title: 'Wodospad Czarownic', description: 'Uzupełnienie trasy przyrodniczej.', placeSlug: 'wodospad-czarownic' }
                    ]
                },
                {
                    day: 2,
                    title: 'Kultura i rekreacja',
                    summary: 'Dzień związany z Paderewskim, rekreacją i współczesnymi atrakcjami.',
                    items: [
                        { time: '09:30', title: 'Dwór Paderewskiego', description: 'Zwiedzanie miejsca związanego z kompozytorem.', placeSlug: 'dwor-paderewskiego-kasna-dolna' },
                        { time: '12:00', title: 'Kawiarnia Maestro', description: 'Przerwa kawowa przy Centrum Paderewskiego.', placeSlug: 'maestro-cafe' },
                        { time: '14:00', title: 'Ścieżka w koronach drzew', description: 'Nowoczesna atrakcja edukacyjna.', placeSlug: 'sciezka-w-koronach-drzew' },
                        { time: '16:30', title: 'Park Zdrojowy', description: 'Zakończenie wyjazdu spacerem rekreacyjnym.', placeSlug: 'park-zdrojowy' }
                    ]
                }
            ]
        },
        en: {
            id: 2,
            title: '2-Day Tour: Nature and Culture',
            description: 'The itinerary has been expanded to include Kąśna Dolna, Paderewski Manor, and the treetop trail.',
            days: [{ "day": 1, "title": "Nature in Ciężkowice", "summary": "A day set aside for the city center, the museum, and the Petrified City.", "items": [{ "time": "09:00", "title": "Market Square and City Hall", "description": "A Historical Introduction to the City.", "placeSlug": "rynek-ratusz" }, { "time": "10:00", "title": "Natural History Museum", "description": "Exploring the region's natural environment.", "placeSlug": "muzeum-przyrodnicze" }, { "time": "12:00", "title": "The Petrified City", "description": "The most important nature-related point of the app.", "placeSlug": "skamieniale-miasto" }, { "time": "15:00", "title": "Witches' Waterfall", "description": "An extension of the nature trail.", "placeSlug": "wodospad-czarownic" }] }, { "day": 2, "title": "Culture and Recreation", "summary": "A day dedicated to Paderewski, recreation, and modern attractions.", "items": [{ "time": "09:30", "title": "Paderewski's Manor", "description": "A tour of a site associated with the composer.", "placeSlug": "dwor-paderewskiego-kasna-dolna" }, { "time": "12:00", "title": "Maestro Café", "description": "Coffee break at the Paderewski Center.", "placeSlug": "maestro-cafe" }, { "time": "14:00", "title": "The Tree-Top Trail", "description": "A modern educational attraction.", "placeSlug": "sciezka-w-koronach-drzew" }, { "time": "16:30", "title": "Spa Park", "description": "End the trip with a leisurely walk.", "placeSlug": "park-zdrojowy" }] }]
        }
    }
];
