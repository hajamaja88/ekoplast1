let currentLanguage = "EN";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const products = [
  {
    id: 1,
    category: "paper",
    nameEN: "Paper Bag 12.5 x 5 x 21 cm",
    namePL: "Torebka papierowa 12,5 x 5 x 21 cm",
    descEN: "White folded paper bags made from semi-pergamin paper 30g. Perfect for bread, sandwiches, sweets and bakery products. Food-safe product. Approximate capacity 0.5 kg.",
    descPL: "Białe torebki papierowe wykonane z półpergaminu 30g. Idealne do pieczywa, kanapek, słodyczy i wyrobów piekarniczych. Produkt dopuszczony do kontaktu z żywnością. Pojemność około 0,5 kg.",
    price: 5.50,
    image: "images/TORBY TOREBKI.png"
},

{
    id: 2,
    category: "paper",
    nameEN: "Paper Bag 14 x 5 x 25.5 cm",
    namePL: "Torebka papierowa 14 x 5 x 25,5 cm",
    descEN: "Folded white paper bags made from 30g semi-pergamin paper. Suitable for bakery and food packaging. Approximate capacity 1 kg.",
    descPL: "Białe torebki papierowe fałdowe wykonane z półpergaminu 30g. Odpowiednie do pakowania pieczywa i żywności. Pojemność około 1 kg.",
    price: 20.50,
    image: "images/TORBY TOREBKI.png"
},

{
    id: 3,
    category: "paper",
    nameEN: "Paper Bag 17 x 6 x 29.5 cm",
    namePL: "Torebka papierowa 17 x 6 x 29,5 cm",
    descEN: "Strong folded paper bags made from food-safe semi-pergamin paper. Ideal for sandwiches, bread and sweets. Approximate capacity 1.5 kg.",
    descPL: "Mocne torebki papierowe wykonane z półpergaminu dopuszczonego do kontaktu z żywnością. Idealne do pieczywa, kanapek i słodyczy. Pojemność około 1,5 kg.",
    price: 25.00,
    image: "images/TORBY TOREBKI.png"
},

{
    id: 4,
    category: "paper",
    nameEN: "Paper Bag 17 x 6 x 37.5 cm",
    namePL: "Torebka papierowa 17 x 6 x 37,5 cm",
    descEN: "Large folded paper bags suitable for bakery products and food packaging. Approximate capacity 2.5 kg.",
    descPL: "Duże torebki papierowe odpowiednie do produktów piekarniczych i pakowania żywności. Pojemność około 2,5 kg.",
    price: 31.00,
    image: "images/TORBY TOREBKI.png"
},

{
    id: 5,
    category: "paper",
    nameEN: "Paper Bag 18 x 6 x 29 cm",
    namePL: "Torebka papierowa 18 x 6 x 29 cm",
    descEN: "Folded paper bags, pack of 1000. Excellent for bread, sweets and bakery products. Food-safe packaging solution.",
    descPL: "Torebki papierowe fałdowe, opakowanie 1000 sztuk. Idealne do pieczywa, słodyczy i wyrobów piekarniczych. Bezpieczne do kontaktu z żywnością.",
    price: 90.00,
    image: "images/torby 1000.png"
},

{
    id: 6,
    category: "bubble",
    nameEN: "Bubble Wrap 30 cm 100 m",
    namePL: "Folia bąbelkowa 30 cm 100 m",
    descEN: "Strong protective bubble wrap with large bubbles. Ideal for packaging, transport and storage. Protects products from shocks, scratches and moisture.",
    descPL: "Mocna folia bąbelkowa z dużymi pęcherzykami. Idealna do pakowania, transportu i przechowywania. Chroni produkty przed wstrząsami, zarysowaniami i wilgocią.",
    price: 39.95,
    image: "images/bomble/bomble30.2.png"
},

{
    id: 7,
    category: "bubble",
    nameEN: "Bubble Wrap 40 cm 100 m",
    namePL: "Folia bąbelkowa 40 cm 100 m",
    descEN: "Protective bubble wrap roll 40 cm wide and 100 meters long. Flexible and durable packaging protection.",
    descPL: "Ochronna folia bąbelkowa o szerokości 40 cm i długości 100 metrów. Elastyczna i trwała ochrona do pakowania.",
    price: 38.00,
    image: "images/bomble/bomble40.png"
},

{
    id: 8,
    category: "bubble",
    nameEN: "Bubble Wrap 50 cm 100 m",
    namePL: "Folia bąbelkowa 50 cm 100 m",
    descEN: "Strong transparent bubble wrap resistant to tearing and moisture. Excellent for protecting fragile products during transport.",
    descPL: "Mocna przezroczysta folia bąbelkowa odporna na rozdarcia i wilgoć. Doskonała do ochrony delikatnych produktów podczas transportu.",
    price: 57.99,
    image: "images/bomble/bomble50.png"
},

{
    id: 9,
    category: "bucket",
    nameEN: "Plastic Bucket 3L",
    namePL: "Wiaderko plastikowe 3L",
    descEN: "Transparent 3L bucket with lid. Suitable for food, liquids, paints and storage. Airtight and reusable.",
    descPL: "Przezroczyste wiaderko 3L z pokrywką. Odpowiednie do żywności, płynów, farb i przechowywania. Szczelne i wielokrotnego użytku.",
    price: 3.50,
    image: "images/bucket/bucket 3.png"
},

{
    id: 10,
    category: "bucket",
    nameEN: "Plastic Bucket 1.2L",
    namePL: "Wiaderko plastikowe 1,2L",
    descEN: "Transparent 1.2L bucket with lid and food-safe certification. Perfect for sauces, dips and storage.",
    descPL: "Przezroczyste wiaderko 1,2L z pokrywką i atestem spożywczym. Idealne do sosów, dipów i przechowywania.",
    price: 1.75,
    image: "images/bucket/bucket 1.png"
},

{
    id: 11,
    category: "bucket",
    nameEN: "Plastic Bucket 5L",
    namePL: "Wiaderko plastikowe 5L",
    descEN: "Large transparent 5L bucket with lid. Strong and airtight container suitable for industrial and food applications.",
    descPL: "Duże przezroczyste wiaderko 5L z pokrywką. Mocny i szczelny pojemnik odpowiedni do zastosowań przemysłowych i spożywczych.",
    price: 113.75,
    image: "images/bucket/bucket 5.png"
},

{
    id: 12,
    category: "chemical",
    nameEN: "Oven Cleaner 1L",
    namePL: "Oven Cleaner 1L",
    descEN: "Professional foam cleaner for ovens, grills and cookers. Removes burnt grease and proteins without scrubbing.",
    descPL: "Profesjonalna pianka do mycia piekarników, grillów i pieców. Usuwa przypalony tłuszcz i białka bez szorowania.",
    price: 21.00,
    image: "images/spray/oven cleaner.png"
},

{
    id: 13,
    category: "chemical",
    nameEN: "Glass Shine 1L",
    namePL: "Glass Shine 1L",
    descEN: "Alcohol-based cleaner for windows, mirrors and glass surfaces. Leaves a streak-free shine.",
    descPL: "Płyn na bazie alkoholu do szyb, luster i powierzchni szklanych. Pozostawia połysk bez smug.",
    price: 14.50,
    image: "images/spray/glass shine.png"
},

{
    id: 14,
    category: "chemical",
    nameEN: "Sanit Shine 1L",
    namePL: "Sanit Shine 1L",
    descEN: "Foam cleaner for sanitary surfaces. Removes limescale, rust, soap residue and water stains.",
    descPL: "Pianka do czyszczenia powierzchni sanitarnych. Usuwa kamień, rdzę, osady z mydła i zacieki.",
    price: 18.00,
    image: "images/spray/sanit.png"
},

{
    id: 15,
    category: "chemical",
    nameEN: "Smart Foam 1L",
    namePL: "Smart Foam 1L",
    descEN: "Active cleaning foam for grease, oils and dirt. Suitable for kitchens, garages and workshops.",
    descPL: "Aktywna pianka czyszcząca do tłuszczu, olejów i zabrudzeń. Odpowiednia do kuchni, garaży i warsztatów.",
    price: 19.00,
    image: "images/spray/smart foam .png"
},

{
    id: 16,
    category: "chemical",
    nameEN: "Floor Orange 1L",
    namePL: "Floor Orange 1L",
    descEN: "Orange scented floor cleaner for manual and machine cleaning. Suitable for PVC, tiles and wood floors.",
    descPL: "Płyn do podłóg o zapachu pomarańczy do mycia ręcznego i maszynowego. Odpowiedni do PVC, płytek i podłóg drewnianych.",
    price: 18.50,
    image: "images/spray/orangeCleaner.png"
},

{
    id: 17,
    category: "chemical",
    nameEN: "Floor Sept 1L",
    namePL: "Floor Sept 1L",
    descEN: "Chlorine floor cleaner for difficult organic dirt and hygienic cleaning of public areas.",
    descPL: "Płyn z aktywnym chlorem do trudnych zabrudzeń organicznych i higienicznego czyszczenia powierzchni.",
    price: 18.00,
    image: "images/spray/floor.png"
},

{
    id: 18,
    category: "chemical",
    nameEN: "Multishine 1L",
    namePL: "Multishine 1L",
    descEN: "Universal cleaner for glass, mirrors, furniture, kitchen surfaces and plastics.",
    descPL: "Uniwersalny środek do szkła, luster, mebli, powierzchni kuchennych i plastiku.",
    price: 13.50,
    image: "images/spray/multishine.png"
},

{
    id: 19,
    category: "chemical",
    nameEN: "Toilet Sept 750ml",
    namePL: "Toilet Sept 750ml",
    descEN: "Sanitary foam cleaner for toilets, sinks, showers and bathroom surfaces.",
    descPL: "Pianka do czyszczenia toalet, umywalek, pryszniców i powierzchni łazienkowych.",
    price: 13.25,
    image: "images/spray/toilet.png"

    
},

{
    id: 20,
    category: "chemical",
    nameEN: "Oven Cleaner 5L",
    namePL: "Oven Cleaner 5L",
    descEN: "Professional foam cleaner for ovens, grills and cookers. Removes burnt grease and proteins without scrubbing. Suitable for stainless steel and enamel surfaces.",
    descPL: "Profesjonalny środek czyszczący w pianie do piekarników, grilli i kuchenek. Usuwa przypalony tłuszcz i osady białkowe bez szorowania. Nadaje się do powierzchni ze stali nierdzewnej i emalii."
,
    price: 88.00,
    image: "images/5L/FloorCare5.png"
},

{
    id: 21,
    category: "chemical",
    nameEN: "Floor Orange 5L",
    namePL: "Floor Orange 5L",
    descEN: "Orange scented floor cleaner for manual and machine cleaning. Suitable for PVC, tiles, wood and industrial floors. Anti-slip certified.",
    descPL: "Płyn do podłóg o zapachu pomarańczy do mycia ręcznego i maszynowego. Odpowiedni do PVC, płytek, drewna i posadzek przemysłowych. Certyfikat antypoślizgowy.",
    price: 82.00,
    image: "images/5L/floorOrange5.png"
},

{
    id: 22,
    category: "chemical",
    nameEN: "Floor Care 5L",
    namePL: "Floor Care 5L",
    descEN: "Floor cleaning and maintenance liquid with wax emulsion. Restores shine and protects polymer-coated floors.",
    descPL: "Preparat do mycia, pielęgnacji i odnawiania podłóg z emulsją woskową. Przywraca połysk i chroni podłogi pokryte polimerami.",
    price: 79.00,
    image: "images/5L/FloorCare5.png"
},

{
    id: 23,
    category: "chemical",
    nameEN: "Sanit Shine 5L",
    namePL: "Sanit Shine 5L",
    descEN: "Foam descaling cleaner for bathrooms and sanitary surfaces. Removes limescale, rust, soap residue and water stains.",
    descPL: "Pianka odkamieniająca do łazienek i powierzchni sanitarnych. Usuwa kamień, rdzę, osady z mydła i zacieki wodne.",
    price: 62.24,
    image: "images/5L/SANITSHINE5.png"
},

{
    id: 24,
    category: "chemical",
    nameEN: "Hard Floor 5L",
    namePL: "Hard Floor 5L",
    descEN: "Concentrated cleaner for heavily soiled and greasy industrial floors. Suitable for tiles, gres, granite and concrete surfaces.",
    descPL: "Skoncentrowany preparat do mycia silnie zabrudzonych i zaolejonych posadzek przemysłowych. Odpowiedni do gresu, granitu i powierzchni betonowych.",
    price: 85.00,
    image: "images/5L/hard floor.png"
},

{
    id: 25,
    category: "chemical",
    nameEN: "Polymer Shine 5L",
    namePL: "Polymer Shine 5L",
    descEN: "Anti-slip polymer coating for floors with high gloss effect and strong resistance to wear and dirt.",
    descPL: "Antypoślizgowy polimer do podłóg zapewniający wysoki połysk oraz dużą odporność na ścieranie i zabrudzenia.",
    price: 238.00,
    image: "images/5L/polymer.png"
},

{
    id: 26,
    category: "chemical",
    nameEN: "Stripram 5L",
    namePL: "Stripram 5L",
    descEN: "Alkaline concentrated cleaner for removing polymer, wax and acrylic floor coatings. Suitable for manual and machine cleaning.",
    descPL: "Alkaliczny koncentrat do usuwania powłok polimerowych, woskowych i akrylowych z podłóg. Odpowiedni do mycia ręcznego i maszynowego.",
    price: 89.00,
    image: "images/5L/stripram.png"
},

{
    id: 27,
    category: "chemical",
    nameEN: "Floor Shine 5L",
    namePL: "Floor Shine 5L",
    descEN: "Concentrated floor cleaning liquid with fresh fruity scent. Removes dirt without streaks and leaves long-lasting freshness.",
    descPL: "Skoncentrowany płyn do mycia podłóg o świeżym owocowym zapachu. Usuwa zabrudzenia bez smug i pozostawia długotrważą świeżość.",
    price: 74.00,
    image: "images/5L/floorShine.png"
},

{
    id: 28,
    category: "plasticBag",
    nameEN: "Plastic Bag 25 x 45 cm 30 Microns",
    namePL: "Reklamówki foliowe 25 x 45 cm 30 mikronów",
    descEN: "Strong plastic shopping bags with handles. Thickness 30 microns. Ideal for shops and supermarkets. Pack of 100 pcs. PZH certified.",
    descPL: "Mocne reklamówki foliowe z uszami o grubości 30 mikronów. Idealne do sklepów i supermarketów. Opakowanie 100 sztuk. Produkt posiada atest PZH.",
    price: 22.00,
    image: "images/reklamowki.jpg"
},

{
    id: 29,
    category: "plasticBag",
    nameEN: "Plastic Bag 30 x 55 cm 40 Microns",
    namePL: "Reklamówki foliowe 30 x 55 cm 40 mikronów",
    descEN: "Extra thick plastic bags with handles and hanging support. Durable and strong for heavier shopping loads. Pack of 100 pcs.",
    descPL: "Grube reklamówki foliowe z uszami i uchwytem do zawieszenia. Trwałe i mocne do cięższych zakupów. Opakowanie 100 sztuk.",
    price: 39.90,
    image: "images/reklamowki.jpg"
},

{
    id: 30,
    category: "plasticBag",
    nameEN: "Plastic Bag 43 x 80 cm 52 Microns",
    namePL: "Reklamówki foliowe 43 x 80 cm 52 mikrony",
    descEN: "Heavy-duty plastic bags with reinforced thickness above 50 microns. Suitable for large and heavy products. Pack of 90 pcs.",
    descPL: "Bardzo wytrzymałe reklamówki foliowe o grubości ponad 50 mikronów. Odpowiednie do dużych i ciężkich produktów. Opakowanie 90 sztuk.",
    price: 86.50,
    image: "images/reklamowki.jpg"
},

{
    id: 31,
    category: "plasticBag",
    nameEN: "HDPE Plastic Bag 30 x 55 cm",
    namePL: "Reklamówki jednorazowe HDPE 30 x 55 cm",
    descEN: "Disposable HDPE shopping bags with handles. Can hold up to 10 kg. Ideal for grocery stores and supermarkets. Pack of 150 pcs.",
    descPL: "Jednorazowe reklamówki HDPE z uszami. Wytrzymują do 10 kg produktów. Idealne do sklepów spożywczych i supermarketów. Opakowanie 150 sztuk.",
    price: 16.00,
    image: "images/rekla.png"
},

{
    id: 32,
    category: "plasticBag",
    nameEN: "HDPE Plastic Bag 25 x 45 cm",
    namePL: "Reklamówki jednorazowe HDPE 25 x 45 cm",
    descEN: "Strong disposable HDPE bags with handles and 9 micron thickness. Suitable for daily shopping and packaging. Pack of 150 pcs.",
    descPL: "Mocne jednorazowe reklamówki HDPE z uszami o grubości 9 mikronów. Odpowiednie do codziennych zakupów i pakowania. Opakowanie 150 sztuk.",
    price: 8.00,
    image: "images/rekla.png"
},

{
    id: 33,
    category: "cups",
    nameEN: "Plastic Cups 200ml 100 pcs",
    namePL: "Kubki plastikowe 200ml 100 szt",
    descEN: "Reusable white polypropylene cups for hot and cold drinks (-10°C to +80°C). SUP-free product. Pack of 100 pcs.",
    descPL: "Wielorazowe białe kubki polipropylenowe do napojów zimnych i gorących (-10°C do +80°C). Produkt bez opłaty SUP. Opakowanie 100 sztuk.",
    price: 5.70,
    image: "images/kubki/plastic cup.png"
},

{
    id: 34,
    category: "cups",
    nameEN: "Sugarcane Cups 250ml 50 pcs",
    namePL: "Kubki trzcinowe 250ml 50 szt",
    descEN: "100% biodegradable sugarcane cups without plastic. Compostable and SUP-free. Suitable for hot and cold drinks.",
    descPL: "Kubki z trzciny cukrowej 100% BIO bez plastiku. Kompostowalne i bez opłaty SUP. Odpowiednie do napojów gorących i zimnych.",
    price: 18.00,
    image: "images/kubki/KUBKI TRZCINOWE .png"
},

{
    id: 35,
    category: "cups",
    nameEN: "Sugarcane Cups 300ml 50 pcs",
    namePL: "Kubki trzcinowe 300ml 50 szt",
    descEN: "Eco-friendly sugarcane cups made from natural fibers. Plastic-free and compostable. Capacity up to 350ml.",
    descPL: "Ekologiczne kubki z trzciny cukrowej wykonane z naturalnych włókien. Bez plastiku i kompostowalne. Pojemność do 350 ml.",
    price: 22.00,
    image: "images/kubki/KUBKI TRZCINOWE 300ml .png"
},

{
    id: 36,
    category: "cups",
    nameEN: "Paper Cups 250ml 50 pcs",
    namePL: "Kubki papierowe 250ml 50 szt",
    descEN: "Printed paper cups for hot and cold beverages. Mixed designs in one package. Pack of 50 pcs.",
    descPL: "Kubki papierowe z nadrukiem do napojów gorących i zimnych. Mix wzorów w opakowaniu. Opakowanie 50 sztuk.",
    price: 12.00,
    image: "images/kubki/KUBKI PAPIEROWE.png"
},

{
    id: 37,
    category: "cups",
    nameEN: "Beer Cups 500ml 50 pcs",
    namePL: "Kubki do piwa 500ml 50 szt",
    descEN: "Transparent reusable polypropylene beer cups for cold drinks. Durable and food-safe.",
    descPL: "Przezroczyste wielorazowe kubki polipropylenowe do zimnych napojów. Trwałe i bezpieczne do kontaktu z żywnością.",
    price: 13.00,
    image: "images/kubki/KUFLE NA PIWO .png"
},

{
    id: 38,
    category: "cups",
    nameEN: "Paper Cups 300ml 50 pcs",
    namePL: "Kubki papierowe 300ml 50 szt",
    descEN: "100% paper eco cups without plastic. Compostable and SUP-free. Suitable for hot drinks.",
    descPL: "Kubki ekologiczne 100% papierowe bez plastiku. Kompostowalne i bez opłaty SUP. Odpowiednie do gorących napojów.",
    price: 20.00,
    image: "images/kubki/KUBKI PAPIEROWE 300ml .png"
},

{
    id: 39,
    category: "cups",
    nameEN: "Eco Paper Cups 300ml 50 pcs",
    namePL: "Ekologiczne kubki papierowe 300ml 50 szt",
    descEN: "Grey eco paper cups for hot and cold drinks up to 95°C. Sustainable and food-safe packaging solution.",
    descPL: "Szare ekologiczne kubki papierowe do napojów gorących i zimnych do 95°C. Ekologiczne i bezpieczne rozwiązanie do gastronomii.",
    price: 25.00,
    image: "images/kubki/ekologicznne kubki.png"
},

{
    id: 40,
    category: "cups",
    nameEN: "Sugarcane Lids 250ml 50 pcs",
    namePL: "Wieczka trzcinowe do kubków 250ml 50 szt",
    descEN: "White sugarcane lids with drinking hole for 250ml cups. Compostable and SUP-free.",
    descPL: "Białe wieczka z trzciny cukrowej z ustnikiem do kubków 250 ml. Kompostowalne i bez opłaty SUP.",
    price: 14.00,
    image: "images/kubki/TRZCINY CUKROWEJ .png"
},

{
    id: 41,
    category: "cups",
    nameEN: "Sugarcane Lids 300ml 50 pcs",
    namePL: "Wieczka trzcinowe do kubków 300ml 50 szt",
    descEN: "Eco-friendly sugarcane lids with drinking hole for 300ml paper cups.",
    descPL: "Ekologiczne wieczka z trzciny cukrowej z ustnikiem do kubków papierowych 300 ml.",
    price: 18.00,
    image: "images/kubki/trzcina 300.png"
},

{
    id: 42,
    category: "cups",
    nameEN: "Plastic Lids for Paper Cups 300ml",
    namePL: "Wieczka plastikowe do kubków papierowych 300ml",
    descEN: "White plastic lids with drinking hole for 300ml paper cups. Pack of 100 pcs.",
    descPL: "Białe plastikowe wieczka z ustnikiem do kubków papierowych 300 ml. Opakowanie 100 sztuk.",
    price: 15.00,
    image: "images/kubki/WIECZKA przykrywki .png"
},

{
    id: 43,
    category: "foodContainers",
    nameEN: "Food Containers with Lids 1000ml",
    namePL: "Pojemniki z wieczkami 1000ml",
    descEN: "Transparent polypropylene food containers with lids. Airtight and durable, suitable for sauces, salads and takeaway food. Pack of 50 pcs.",
    descPL: "Przezroczyste pojemniki polipropylenowe z wieczkami. Szczelne i wytrzymałe, idealne do sosów, surówek i dań na wynos. Opakowanie 50 sztuk.",
    price: 46.00,
    image: "images/pojemniki/pojemnikiWieczko.png"
},

{
    id: 44,
    category: "foodContainers",
    nameEN: "PP Sealing Tray Black 227x178x40mm",
    namePL: "Pojemnik PP do zgrzewu czarny 227x178x40mm",
    descEN: "Reusable black polypropylene sealing tray suitable for takeaway meals and microwave use. Pack of 80 pcs.",
    descPL: "Czarny pojemnik PP do zgrzewu wielokrotnego użytku, odpowiedni do dań na wynos i mikrofalówki. Opakowanie 80 sztuk.",
    price: 34.64,
    image: "images/pojemniki/czarny.png"
},

{
    id: 45,
    category: "foodContainers",
    nameEN: "PP Two-Compartment Tray 227x178x40mm",
    namePL: "Pojemnik dwudzielny PP 227x178x40mm",
    descEN: "Black reusable two-compartment tray for meal separation and takeaway food packaging. Microwave safe.",
    descPL: "Czarny pojemnik dwudzielny wielokrotnego użytku do oddzielania posiłków i pakowania dań na wynos. Nadaje się do mikrofalówki.",
    price: 34.64,
    image: "images/pojemniki/czarny2.png"
},

{
    id: 46,
    category: "foodContainers",
    nameEN: "PP Two-Compartment Tray 227x178x50mm",
    namePL: "Pojemnik dwudzielny PP 227x178x50mm",
    descEN: "Deep black polypropylene takeaway tray with two compartments. Durable and microwave safe.",
    descPL: "Głęboki czarny pojemnik PP z dwiema komorami do dań na wynos. Wytrzymały i odpowiedni do mikrofalówki.",
    price: 43.20,
    image: "images/pojemniki/czarny1.png"
},

{
    id: 47,
    category: "foodContainers",
    nameEN: "Foam Menubox Single Compartment",
    namePL: "Menubox styropianowy niedzielony",
    descEN: "White foam takeaway box for meals, cakes and fast food. Lightweight and insulating. Pack of 125 pcs.",
    descPL: "Biały styropianowy menubox do dań na wynos, ciast i fast foodów. Lekki i dobrze izolujący. Opakowanie 125 sztuk.",
    price: 75.00,
    image: "images/pojemniki/menubox.png"
},

{
    id: 48,
    category: "foodContainers",
    nameEN: "Foam Menubox Two Compartments",
    namePL: "Menubox styropianowy dwudzielny",
    descEN: "White two-compartment foam takeaway box for separating meals. Pack of 125 pcs.",
    descPL: "Biały dwudzielny menubox styropianowy do oddzielania posiłków. Opakowanie 125 sztuk.",
    price: 75.00,
    image: "images/pojemniki/menubox2.png"
},

{
    id: 49,
    category: "foodContainers",
    nameEN: "Lunchbox Half Meal Foam Box",
    namePL: "Lunchbox półobiad styropianowy",
    descEN: "Compact foam lunchbox for smaller takeaway meals and desserts. Pack of 140 pcs.",
    descPL: "Kompaktowy styropianowy lunchbox do mniejszych dań na wynos i deserów. Opakowanie 140 sztuk.",
    price: 68.60,
    image: "images/pojemniki/lunchbox.png"
},

{
    id: 50,
    category: "foodContainers",
    nameEN: "Food Containers with Lids 500ml",
    namePL: "Pojemniki z wieczkami 500ml",
    descEN: "Transparent airtight polypropylene containers with lids. Suitable for sauces, salads and takeaway food. Pack of 100 pcs.",
    descPL: "Przezroczyste szczelne pojemniki polipropylenowe z wieczkami. Idealne do sosów, surówek i dań na wynos. Opakowanie 100 sztuk.",
    price: 32.50,
    image: "images/pojemniki/pojemnik500.png"
},

{
    id: 51,
    category: "foodContainers",
    nameEN: "Food Containers with Lids 250ml",
    namePL: "Pojemniki z wieczkami 250ml",
    descEN: "Small transparent food containers with lids made from durable polypropylene. Pack of 100 pcs.",
    descPL: "Małe przezroczyste pojemniki z wieczkami wykonane z wytrzymałego polipropylenu. Opakowanie 100 sztuk.",
    price: 25.50,
    image: "images/pojemniki/pojemnik250.png"
},

{
    id: 52,
    category: "foodContainers",
    nameEN: "Food Containers with Lids 300ml",
    namePL: "Pojemniki z wieczkami 300ml",
    descEN: "Strong transparent polypropylene containers with lids. Food-safe and temperature resistant. Pack of 100 pcs.",
    descPL: "Mocne przezroczyste pojemniki polipropylenowe z wieczkami. Bezpieczne do kontaktu z żywnością i odporne na temperatury. Opakowanie 100 sztuk.",
    price: 26.90,
    image: "images/pojemniki/pojemnik250.png"
},

{
    id: 53,
    category: "foodContainers",
    nameEN: "Soup Containers 570-680ml",
    namePL: "Pojemniki na zupę 570-680ml",
    descEN: "Eco-friendly black soup containers with transparent lids. Microwave safe takeaway packaging. Pack of 50 pcs.",
    descPL: "Ekologiczne czarne pojemniki na zupę z przezroczystymi pokrywkami. Nadają się do mikrofalówki. Opakowanie 50 sztuk.",
    price: 42.00,
    image: "images/zupa/zupaBig.png"
},

{
    id: 54,
    category: "foodContainers",
    nameEN: "Soup Containers 460-560ml",
    namePL: "Pojemniki na zupę 460-560ml",
    descEN: "Takeaway soup containers with lids made from durable PP material. Microwave safe. Pack of 50 pcs.",
    descPL: "Pojemniki na zupę z pokrywkami wykonane z trwałego PP. Nadają się do podgrzewania w mikrofalówce. Opakowanie 50 sztuk.",
    price: 38.50,
    image: "images/zupa/zupa.png"
},

{
    id: 55,
    category: "foodContainers",
    nameEN: "Soup Tray 500ml for Sealing Machines",
    namePL: "Flaczarka 500ml do zgrzewu",
    descEN: "Black PP soup tray designed for sealing machines. Ideal for takeaway soups and hot meals. Pack of 50 pcs.",
    descPL: "Czarna flaczarka PP do zgrzewarek. Idealna do zup i gorących dań na wynos. Opakowanie 50 sztuk.",
    price: 17.50,
    image: "images/zupa/zupaMala.png"
},

{
    id: 56,
    category: "foodContainers",
    nameEN: "Soup Containers 340-460ml",
    namePL: "Pojemniki na zupę 340-460ml",
    descEN: "Compact eco soup containers with transparent lids. Perfect for takeaway soups and sauces. Pack of 50 pcs.",
    descPL: "Kompaktowe ekologiczne pojemniki na zupę z przezroczystymi pokrywkami. Idealne do zup i sosów na wynos. Opakowanie 50 sztuk.",
    price: 37.00,
    image: "images/zupa/zupaMedium.png"
}


];

function renderProducts(category = "all") {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = "";

    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const name = currentLanguage === "EN" ? product.nameEN : product.namePL;
        const desc = currentLanguage === "EN" ? product.descEN : product.descPL;

        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${name}">
                <h3>${name}</h3>
                <p>${desc}</p>
                <p class="price">${product.price.toFixed(2)} zł</p>
                <button onclick="openProduct(${product.id})">
                    ${currentLanguage === "EN" ? "View Details" : "Zobacz szczegóły"}
                </button>
                <button onclick="addToCart(${product.id})">
                    ${currentLanguage === "EN" ? "Add to Cart" : "Dodaj do koszyka"}
                </button>
            </div>
        `;
    });
}

function filterProducts(category) {
    renderProducts(category);
}

// Adds the selected product to the shopping cart
function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            nameEN: product.nameEN,
            namePL: product.namePL,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const name = currentLanguage === "EN" ? item.nameEN : item.namePL;
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p><strong>${name}</strong></p>
                <p>${item.price.toFixed(2)} zł x ${item.quantity}</p>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">
                    ${currentLanguage === "EN" ? "Remove" : "Usuń"}
                </button>
            </div>
        `;
    });

    cartTotal.textContent = total.toFixed(2);
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

function openProduct(productId) {
    const product = products.find(item => item.id === productId);

    const name = currentLanguage === "EN" ? product.nameEN : product.namePL;
    const desc = currentLanguage === "EN" ? product.descEN : product.descPL;

    document.getElementById("product-modal").style.display = "block";
    document.getElementById("modal-title").textContent = name;
    document.getElementById("modal-description").textContent = desc;
    document.getElementById("modal-price").textContent = product.price.toFixed(2);
    document.getElementById("modal-image").src = product.image;

    document.getElementById("modal-cart-btn").onclick = function () {
        addToCart(product.id);
        closeProduct();
    };
}

function closeProduct() {
    document.getElementById("product-modal").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert(currentLanguage === "EN" ? "Your cart is empty." : "Twój koszyk jest pusty.");
    } else {
        document.getElementById("checkout-modal").style.display = "block";
    }
}

function closeCheckout() {
    document.getElementById("checkout-modal").style.display = "none";
}

function selectPayment(method) {

    if(method === "PayPal"){
        window.open("https://www.paypal.com", "_blank");
    }

    else if(method === "Przelewy24"){
        window.open("https://www.przelewy24.pl", "_blank");
    }

    else if(method === "Credit Card"){
        document.getElementById("card-form").style.display = "block";
    }
}

function confirmOrder() {
    alert(currentLanguage === "EN" ? "Thank you. Your order has been placed." : "Dziękujemy. Zamówienie zostało złożone.");
    cart = [];
    saveCart();
    updateCart();
    closeCheckout();
}

function switchLanguage() {
    const flag = document.getElementById("flag");
    const langText = document.getElementById("lang-text");

    if (currentLanguage === "EN") {
        currentLanguage = "PL";

        if (flag) flag.textContent = "🇬🇧";
        if (langText) langText.textContent = "EN";
    } else {
        currentLanguage = "EN";

        if (flag) flag.textContent = "🇵🇱";
        if (langText) langText.textContent = "PL";
    }

    updateLanguage();
}

function updateLanguage() {
    document.querySelectorAll("[data-en]").forEach(el => {
        const text = el.getAttribute(
            currentLanguage === "EN" ? "data-en" : "data-pl"
        );

        if (text) el.innerHTML = text;
    });

    document.querySelectorAll("[data-en-placeholder]").forEach(el => {
        const text = el.getAttribute(
            currentLanguage === "EN"
                ? "data-en-placeholder"
                : "data-pl-placeholder"
        );

        if (text) el.placeholder = text;
    });

    renderProducts();
    updateCart();
}

function openLogin() {
    document.getElementById("login-modal").style.display = "block";
}

function closeLogin() {
    document.getElementById("login-modal").style.display = "none";
}

function loginUser() {
    const email = document.getElementById("user-email");
    const message = document.getElementById("login-message");

    if (!email || email.value === "") {
        message.textContent = currentLanguage === "EN"
            ? "Please enter your email."
            : "Wpisz adres email.";
    } else {
        message.textContent = currentLanguage === "EN"
            ? "Logged in as " + email.value
            : "Zalogowano jako " + email.value;
    }
}

function registerUser() {

    const name = document.getElementById("reg-name");
    const surname = document.getElementById("reg-surname");
    const address = document.getElementById("reg-address");
    const phone = document.getElementById("reg-phone");
    const email = document.getElementById("reg-email");
    const password = document.getElementById("reg-password");

    const message = document.getElementById("login-message");

    if (
        !name.value ||
        !surname.value ||
        !address.value ||
        !phone.value ||
        !email.value ||
        !password.value
    ) {

        message.style.color = "red";

        message.textContent =
            currentLanguage === "EN"
            ? "Please fill in all fields."
            : "Proszę wypełnić wszystkie pola.";

        return;
    }

    if (!email.value.includes("@")) {

        message.style.color = "red";

        message.textContent =
            currentLanguage === "EN"
            ? "Please enter a valid email address."
            : "Proszę podać poprawny adres email.";

        return;
    }

    if (password.value.length < 6) {

        message.style.color = "red";

        message.textContent =
            currentLanguage === "EN"
            ? "Password must contain at least 6 characters."
            : "Hasło musi zawierać minimum 6 znaków.";

        return;
    }

    message.style.color = "green";

    message.textContent =
        currentLanguage === "EN"
        ? "Account created successfully!"
        : "Konto zostało utworzone!";
}


function showRegisterForm() {
    const content = document.getElementById("login-content");

    content.classList.add("register-content");

    content.innerHTML = `
        <span class="close" onclick="closeLogin()">&times;</span>

        <h2 data-en="Register" data-pl="Rejestracja">Register</h2>

        <input type="text" id="reg-name"
               data-en-placeholder="Name"
               data-pl-placeholder="Imię"
               placeholder="Name">

        <input type="text" id="reg-surname"
               data-en-placeholder="Surname"
               data-pl-placeholder="Nazwisko"
               placeholder="Surname">

        <input type="text" id="reg-address"
               data-en-placeholder="Address"
               data-pl-placeholder="Adres"
               placeholder="Address">

        <input type="tel" id="reg-phone"
               data-en-placeholder="Phone number"
               data-pl-placeholder="Numer telefonu"
               placeholder="Phone number">

        <input type="email" id="reg-email"
               data-en-placeholder="Email address"
               data-pl-placeholder="Adres email"
               placeholder="Email address">

        <input type="password" id="reg-password"
               data-en-placeholder="Password"
               data-pl-placeholder="Hasło"
               placeholder="Password">

        <button onclick="registerUser()"
                data-en="Create Account"
                data-pl="Utwórz konto">
                Create Account
        </button>

        <button onclick="showLoginForm()"
                data-en="Back to Login"
                data-pl="Wróć do logowania">
                Back to Login
        </button>

        <p id="login-message"></p>
    `;

    updateLanguage();
}

function showLoginForm() {
    const content = document.getElementById("login-content");

    content.classList.remove("register-content");

    content.innerHTML = `
        <span class="close" onclick="closeLogin()">&times;</span>

        <h2 data-en="Login / Register" data-pl="Logowanie / Rejestracja">
            Login / Register
        </h2>

        <input type="email" id="user-email"
               data-en-placeholder="Email address"
               data-pl-placeholder="Adres email"
               placeholder="Email address">

        <input type="password" id="user-password"
               data-en-placeholder="Password"
               data-pl-placeholder="Hasło"
               placeholder="Password">

        <button onclick="loginUser()" data-en="Login" data-pl="Zaloguj">
            Login
        </button>

        <button onclick="showRegisterForm()" data-en="Register" data-pl="Zarejestruj">
            Register
        </button>

        <p id="login-message"></p>
    `;

    updateLanguage();
}

function openPrivacyPolicy() {
    const modal = document.getElementById("privacy-modal");

    if (!modal) return;

    modal.style.display = "block";

    const enText = document.querySelector(".privacy-en");
    const plText = document.querySelector(".privacy-pl");

    if (currentLanguage === "EN") {
        enText.style.display = "block";
        plText.style.display = "none";
    } else {
        enText.style.display = "none";
        plText.style.display = "block";
    }
}

function closePrivacyPolicy() {
    const modal = document.getElementById("privacy-modal");

    if (!modal) return;

    modal.style.display = "none";
}

document.addEventListener("DOMContentLoaded", function () {
    renderProducts();
    updateCart();
    updateLanguage();
});