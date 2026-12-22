// Contenu « structuré » de la page d accueil : photos, équipements, quartier, avis.
// Chaque libellé existe en anglais (en) et en français (fr).

export default {
  // Photos de l'appartement, dans l'ordre d'affichage.
  // Déposer les fichiers originaux (jpg/png) dans src/assets/photos/ et indiquer le nom ici.
  // Tant que « file » est vide, un emplacement neutre s'affiche à la place.
  // La première photo sert de grande image d'accueil.
  // Photo d'accueil sur mobile (format vertical), différente de celle de l'ordinateur
  // pour ne pas répéter la première photo de la galerie juste en dessous.
  // Accueil sur mobile : le salon en entier, de face (photo verticale), cadré pour écarter la chaise du coin.
  heroMobile: "living-room.jpg",
  heroMobilePosition: "68% 50%",

  // position (facultatif) : cadrage de la photo quand elle est rognée (axe X puis axe Y),
  // par ex. "50% 85%" pour descendre vers le canapé.
  photos: [
    // 0 : grande image d'accueil (format paysage de préférence)
    { file: "hero-living-room.jpg", position: "50% 85%", alt: { en: "Bright living room with green sofa", fr: "Séjour lumineux avec canapé vert" } },
    // 1 à 5 : mosaïque de la section « L'appartement » (même ordre que l'annonce)
    { file: "living-room.jpg", position: "50% 70%", alt: { en: "Living room", fr: "Séjour" } },
    { file: "bedroom.jpg", alt: { en: "Bedroom with queen-size bed and balcony", fr: "Chambre avec lit queen size et balcon" } },
    { file: "rooftop-pool.jpg", alt: { en: "Rooftop pool overlooking Nairobi", fr: "Piscine sur le toit avec vue sur Nairobi" } },
    { file: "bathroom.jpg", alt: { en: "En-suite bathroom with walk-in shower", fr: "Salle de bain attenante avec douche à l'italienne" } },
    { file: "balcony-night.jpg", alt: { en: "Balcony at night, city view", fr: "Balcon de nuit, vue sur la ville" } },
    // Suite de la visionneuse, après les 5 photos de la mosaïque et la photo d'accueil :
    // d'abord le séjour et la cuisine, puis la salle de bain, puis la résidence.
    { file: "living-kitchen.jpg", alt: { en: "Open-plan living room and kitchen", fr: "Séjour et cuisine ouverte" } },
    { file: "dining-kitchen.jpg", alt: { en: "Kitchen with washing machine", fr: "Cuisine avec lave-linge" } },
    { file: "kitchen.jpg", alt: { en: "Equipped kitchen and dining table", fr: "Cuisine équipée et table à manger" } },
    { file: "table-detail.jpg", alt: { en: "Table setting", fr: "Table dressée" } },
    { file: "city-view-night.jpg", alt: { en: "Night view of Westlands from the living room", fr: "Vue de nuit sur Westlands depuis le séjour" } },
    { file: "city-view-day.jpg", alt: { en: "Day view over Westlands", fr: "Vue de jour sur Westlands" } },
    { file: "bathroom-wide.jpg", alt: { en: "Bathroom", fr: "Salle de bain" } },
    { file: "bathroom-shower.jpg", alt: { en: "Walk-in shower", fr: "Douche à l'italienne" } },
    { file: "rooftop-terrace.jpg", alt: { en: "Rooftop terrace", fr: "Terrasse sur le toit" } },
    { file: "pool-table.jpg", alt: { en: "Pool table area", fr: "Espace billard" } },
    { file: "gym.jpg", alt: { en: "Residents' gym", fr: "Salle de sport de la résidence" } },
    { file: "garden.jpg", alt: { en: "Garden and walkway of the residence", fr: "Jardin et allée de la résidence" } },
    { file: "building.jpg", alt: { en: "Misty Springs building, Westlands Road", fr: "Immeuble Misty Springs, Westlands Road" } },
    { file: "entrance.jpg", alt: { en: "Building entrance", fr: "Entrée de l'immeuble" } },
    { file: "lobby-lounge.jpg", alt: { en: "Lobby lounge", fr: "Salon du hall d'entrée" } },
  ],

  // Équipements mis en avant. Sur mobile, seuls les 7 premiers s'affichent (les autres restent
  // dans « Voir tous les équipements ») : gardez les plus importants en tête de liste.
  amenities: [
    { icon: "bed", en: "1 bedroom, en-suite · queen bed", fr: "1 chambre en-suite · lit queen size" },
    { icon: "people", en: "Up to 2 guests · 58 m² · 8th floor", fr: "Jusqu'à 2 voyageurs · 58 m² · 8e étage" },
    { icon: "view", en: "Private balcony, city view", fr: "Balcon privé, vue sur la ville" },
    { icon: "shield", en: "Security 24/7 · backup generator", fr: "Sécurité 24 h/24 · groupe électrogène" },
    { icon: "wifi", en: "Fast Wi-Fi · smart TV (Netflix, YouTube)", fr: "Wi-Fi rapide · smart TV (Netflix, YouTube)" },
    { icon: "pool", en: "Heated rooftop pool · gym · pool table", fr: "Piscine chauffée sur le toit · salle de sport · billard" },
    { icon: "lock", en: "Self check-in, smart lock", fr: "Arrivée autonome, serrure connectée" },
    { icon: "car", en: "Free secured parking", fr: "Parking gratuit et surveillé" },
    { icon: "kitchen", en: "Equipped kitchen · washing machine", fr: "Cuisine équipée · lave-linge" },
    { icon: "gift", en: "Welcome basket and essentials", fr: "Panier d'accueil et produits de première nécessité" },
  ],

  // Liste complète des équipements, affichée dans « Voir tous les équipements ».
  amenitiesAll: [
    { title: { en: "Bedroom and bathroom", fr: "Chambre et salle de bain" }, items: {
      en: ["Queen-size bed", "En-suite bathroom", "Hot water", "Towels and bed linen", "Wardrobe", "Iron", "Fan", "Toiletries: shampoo, shower gel, body lotion", "Slippers, toothbrushes and toothpaste", "Sanitary pads and tampons"],
      fr: ["Lit queen size", "Salle de bain attenante", "Eau chaude", "Serviettes et linge de lit", "Armoire", "Fer à repasser", "Ventilateur", "Produits de toilette : shampoing, gel douche, crème pour le corps", "Chaussons, brosses à dents et dentifrice", "Serviettes hygiéniques et tampons"],
    } },
    { title: { en: "Kitchen", fr: "Cuisine" }, items: {
      en: ["Refrigerator", "Cooker and oven", "Microwave", "Kettle", "Toaster", "Cooker hood", "Cookware and tableware", "Dining table", "Washing machine", "Bottled water, tea, coffee, oil, salt, sugar and pepper"],
      fr: ["Réfrigérateur", "Cuisinière et four", "Micro-ondes", "Bouilloire", "Grille-pain", "Hotte", "Ustensiles de cuisine et vaisselle", "Table à manger", "Lave-linge", "Eau en bouteille, thé, café, huile, sel, sucre et poivre"],
    } },
    { title: { en: "Living and work", fr: "Séjour et travail" }, items: {
      en: ["Fast Wi-Fi", "Smart TV with Netflix and YouTube (your own accounts)", "Sofa", "Private balcony with city view"],
      fr: ["Wi-Fi rapide", "Smart TV avec Netflix et YouTube (vos propres comptes)", "Canapé", "Balcon privé avec vue sur la ville"],
    } },
    { title: { en: "Residence", fr: "Résidence" }, items: {
      en: ["Heated rooftop pool", "Rooftop terrace", "Gym", "Pool table area", "Children's playroom", "Free secured parking", "Lifts with badge access", "Security 24/7", "Backup generator"],
      fr: ["Piscine chauffée sur le toit", "Terrasse sur le toit", "Salle de sport", "Espace billard", "Salle de jeux pour enfants", "Parking gratuit et surveillé", "Ascenseurs avec badge", "Sécurité 24 h/24", "Groupe électrogène"],
    } },
    { title: { en: "Services", fr: "Services" }, items: {
      en: ["Self check-in with smart lock", "Cleaning every 3 days, included", "Welcome basket", "Hosts reachable on WhatsApp"],
      fr: ["Arrivée autonome, serrure connectée", "Ménage tous les 3 jours, inclus", "Panier d'accueil", "Hôtes joignables sur WhatsApp"],
    } },
  ],

  // Lieux proches et temps de trajet. Voiture : estimations selon la distance réelle (1 à 3 km)
  // et la circulation de Westlands, à ajuster si vos trajets montrent autre chose.
  places: [
    { name: "GTC — Global Trade Centre", time: { en: "5 min walk", fr: "5 min à pied" } },
    { name: "Eden Square", time: { en: "Walking distance", fr: "À pied" } },
    { name: { en: "Cafés and restaurants", fr: "Cafés et restaurants" }, time: { en: "Walking distance", fr: "À pied" } },
    { name: "The Mall Westlands · Naivas", time: { en: "5–10 min by car", fr: "5–10 min en voiture" } },
    { name: "Sarit Centre", time: { en: "5–10 min by car", fr: "5–10 min en voiture" } },
    { name: "Westgate Mall", time: { en: "5–10 min by car", fr: "5–10 min en voiture" } },
    { name: { en: "JKIA airport", fr: "Aéroport JKIA" }, time: { en: "About 25 min via the Expressway", fr: "Environ 25 min via l'Expressway" } },
  ],

  // Repères courts affichés sous la photo d'accueil (3 maximum).
  highlights: [
    { name: { en: "JKIA airport", fr: "Aéroport JKIA" }, time: { en: "about 25 min", fr: "environ 25 min" } },
    { name: "GTC", time: { en: "5 min walk", fr: "5 min à pied" } },
    { name: "Sarit Centre", time: { en: "5–10 min by car", fr: "5–10 min en voiture" } },
  ],

  // Avis voyageurs, avec leur accord. Texte d'origine (seules les fautes de frappe sont corrigées) ;
  // textFr : traduction affichée sur la version française, avec la mention « Traduit de l'anglais ».
  reviews: {
    rating: "5.0",
    // Au-delà de 2 avis sur mobile et de 3 sur ordinateur, ils défilent au doigt ou avec les flèches.
    items: [
      {
        name: "Jeremy",
        lang: "en",
        text: "We had a wonderful stay! The location was excellent, with social spots, restaurants and food options all within easy walking distance. Quick delivery times made everything even more convenient. The views were absolutely amazing and really added to the experience. Overall, a great place to stay, and I would happily recommend it to anyone looking for comfort, convenience and beautiful views!",
        textFr: "Un séjour formidable ! L'emplacement est excellent : bars, restaurants et adresses pour manger, tout est accessible à pied. Les livraisons rapides rendent tout encore plus pratique. La vue est absolument magnifique et ajoute beaucoup à l'expérience. En somme, un très bon endroit, que je recommande volontiers à tous ceux qui cherchent le confort, l'aspect pratique et une belle vue !",
        meta: { en: "Stayed 6 nights · Dec. 2026", fr: "Séjour de 6 nuits · déc. 2026" },
      },
      {
        name: "Oleg",
        lang: "en",
        text: "This was my first time visiting Nairobi, and I couldn\u2019t have made a better choice when it came to accommodation. I had an amazing stay! The apartment was exactly as described, everything was as expected, and the amenities were excellent. Highly recommended to anyone visiting Nairobi. I would happily stay here again!",
        textFr: "C'était ma première visite à Nairobi, et je n'aurais pas pu mieux choisir mon logement. Un séjour formidable ! L'appartement était exactement conforme à la description, tout était comme prévu et les équipements excellents. Je le recommande vivement à toute personne de passage à Nairobi. J'y reviendrai avec plaisir !",
        meta: { en: "Stayed 4 nights · Dec. 2026", fr: "Séjour de 4 nuits · déc. 2026" },
      },
      {
        name: "Olatunji",
        lang: "en",
        text: "Nice place, enjoyed and very friendly assistance.",
        textFr: "Un endroit agréable, un séjour apprécié et un accompagnement très chaleureux.",
        meta: { en: "Stayed 3 nights · Dec. 2026", fr: "Séjour de 3 nuits · déc. 2026" },
      },
      {
        name: "Pierre-Alain",
        lang: "en",
        text: "I can recommend it at all. A small problem when I checked in got fixed immediately, and even better than I expected. Thanks a lot.",
        textFr: "Je le recommande sans réserve. Un petit problème à mon arrivée a été réglé immédiatement, et encore mieux que je ne l'espérais. Merci beaucoup.",
        meta: { en: "Stayed 2 nights · Nov. 2026", fr: "Séjour de 2 nuits · nov. 2026" },
      },
      {
        name: "Tom",
        lang: "en",
        text: "Convenient location.",
        textFr: "Emplacement pratique.",
        meta: { en: "Stayed 3 nights · Nov. 2026", fr: "Séjour de 3 nuits · nov. 2026" },
      },
      {
        name: "Bucanayandi",
        lang: "en",
        text: "The place was absolutely fabulous. From the moment I arrived, I was impressed by the atmosphere, the attention to detail, and the overall experience. Everything felt thoughtfully put together, making it the perfect place to relax, enjoy myself, and create beautiful memories. It\u2019s not often you find a place that exceeds your expectations in so many ways. Definitely an experience worth having, and one I would happily recommend to anyone looking for something special.",
        textFr: "Un endroit absolument fabuleux. Dès mon arrivée, l'ambiance, le souci du détail et l'expérience dans son ensemble ont fait forte impression. Tout semblait pensé avec soin, pour en faire l'endroit idéal où se détendre, profiter et créer de beaux souvenirs. Il est rare de trouver un lieu qui dépasse autant vos attentes. Une expérience qui vaut vraiment la peine, que je recommande volontiers à quiconque cherche quelque chose de spécial.",
        meta: { en: "Stayed 4 nights · Nov. 2026", fr: "Séjour de 4 nuits · nov. 2026" },
      },
      {
        name: "Farouk",
        lang: "en",
        text: "Had a wonderful stay at the apartment. Would definitely stay here whenever I find myself in Nairobi.",
        textFr: "Un très bon séjour dans l'appartement. J'y reviendrai sans hésiter chaque fois que je serai à Nairobi.",
        meta: { en: "Stayed 3 nights · Nov. 2026", fr: "Séjour de 3 nuits · nov. 2026" },
      },
      {
        name: "Freelance",
        lang: "en",
        text: "Great host. Very helpful and was so supportive. We really felt like home.",
        textFr: "Hôte formidable. Très serviable et d'un grand soutien. Nous nous sommes vraiment sentis comme chez nous.",
        meta: { en: "Stayed 3 nights · Nov. 2026", fr: "Séjour de 3 nuits · nov. 2026" },
      },
      {
        name: "Rachel",
        lang: "en",
        text: "I can say with confidence that this is one of the best places I have ever stayed! We truly loved our stay here. The building is very easy to find, secure, and conveniently located close to so many places we had planned to go to, like Sarit Centre, the Museum of Illusions, and JW Marriott. Supermarkets, markets and craft shops are also many in the area. Most of these places are within walking distance. The apartment itself is so pretty… very secure, clean, cosy… exactly as it looks in the pictures. It had everything we needed, and the view from the living room and bedroom balcony is a sight to see, especially at night. And there's the rooftop pool, which we thoroughly enjoyed under the blazing Nairobi sun! The host is very polite, helpful and responsive. The housekeeper, Cynthia, is also great! As long as it's available, this is where I'll be staying whenever I'm in Nairobi. Thank you so much Amanda & Lysiane.",
        textFr: "Je peux dire avec certitude que c'est l'un des meilleurs endroits où j'ai séjourné\u00a0! Nous avons vraiment adoré notre séjour. L'immeuble est très facile à trouver, sûr et idéalement situé, près de nombreux endroits où nous voulions aller, comme Sarit Centre, le Museum of Illusions et le JW Marriott. Le quartier compte aussi de nombreux supermarchés, marchés et boutiques d'artisanat, pour la plupart accessibles à pied. L'appartement lui-même est très joli… très sûr, propre, chaleureux… exactement comme sur les photos. Il y avait tout ce dont nous avions besoin, et la vue depuis le balcon du salon et de la chambre vaut le détour, surtout la nuit. Et il y a la piscine sur le toit, que nous avons beaucoup appréciée sous le soleil brûlant de Nairobi\u00a0! L'hôtesse est très polie, serviable et réactive. La gouvernante, Cynthia, est formidable elle aussi\u00a0! Tant qu'il sera disponible, c'est ici que je séjournerai à chacun de mes passages à Nairobi. Merci beaucoup Amanda et Lysiane.",
        meta: { en: "Stayed 5 nights · Oct. 2026", fr: "Séjour de 5 nuits · oct. 2026" },
      },
      {
        name: "Andreas",
        lang: "en",
        text: "Amanda and Lysiane were great hosts. Always responsive, helpful and friendly. The apartment is practical and beautifully decorated. It has everything you could wish for. I want to highlight how cozy the couch is. Thank you so much for hosting us!",
        textFr: "Amanda et Lysiane ont été des hôtes formidables. Toujours réactives, serviables et chaleureuses. L'appartement est pratique et joliment décoré. Il a tout ce qu'on peut souhaiter. Je tiens à souligner à quel point le canapé est confortable. Merci beaucoup de nous avoir accueillis\u00a0!",
        meta: { en: "Stayed 2 weeks · Sept. 2026", fr: "Séjour de 2 semaines · sept. 2026" },
      },
      {
        name: "Nancy",
        lang: "en",
        text: "I had a lovely stay at Amanda's. The home is exactly as pictured, with many thoughtful touches and provisions for guests.",
        textFr: "J'ai passé un très bon séjour chez Amanda. Le logement est exactement comme sur les photos, avec beaucoup d'attentions et tout le nécessaire pour les voyageurs.",
        meta: { en: "Stayed 3 nights · Sept. 2026", fr: "Séjour de 3 nuits · sept. 2026" },
      },
      {
        name: "Naomi",
        lang: "en",
        text: "Place is as advertised and the host was very hospitable and responsive.",
        textFr: "Le logement est conforme à l'annonce et l'hôte a été très accueillant et réactif.",
        meta: { en: "Stayed 1 night · Oct. 2026", fr: "Séjour d'une nuit · oct. 2026" },
      },
    ],
  },
};
