const SWEETCRUMB_WHATSAPP = "923001234567";

const CATEGORIES_DATA = [
  {
    id: "cakes",
    name: "Cakes",
    page: "cakes.html",
    countLabel: "Wedding, Custom & Birthday",
    description: "Layered celebration cakes, bespoke fondant designs, and classic birthday favorites.",
    image: "https://i.pinimg.com/736x/bd/f6/e1/bdf6e1f607ae465e5e887486e6199860.jpg"
  },
  {
    id: "sweets",
    name: "Traditional Sweets",
    page: "sweets.html",
    countLabel: "Classic Mithai",
    description: "Handcrafted barfi, gulab jamun, rasmalai, and festive assortment boxes.",
    image: "https://i.pinimg.com/1200x/6c/45/47/6c45474339cfda49fb80e18c2e1da58c.jpg"
  },
  {
    id: "savories",
    name: "Savories",
    page: "savories.html",
    countLabel: "Baked & Crisp",
    description: "Flaky puffs, savory patties, samosas, and tea-time bakery snacks.",
    image: "https://i.pinimg.com/736x/70/e4/13/70e4136ded1b8b7611f0d2e827665e6b.jpg"
  },
  {
    id: "halwajat",
    name: "Halwajat",
    page: "halwajat.html",
    countLabel: "Rich Traditional Bowls",
    description: "Slow-simmered habshi halwa, sohan halwa, and nut-loaded winter specialties.",
    image: "https://i.pinimg.com/236x/15/93/f6/1593f67a4bd8ca30537c6f35e34ec100.jpg"
  },
  {
    id: "fastfood",
    name: "Fast Food",
    page: "fastfood.html",
    countLabel: "Fresh Cafe Bites",
    description: "Gourmet burgers, loaded sandwiches, crispy wraps, and golden fries.",
    image: "https://i.pinimg.com/736x/90/b3/36/90b33616b54933634b61b27c943a8272.jpg"
  },
  {
    id: "cold",
    name: "Cold (Kulfi & Ice Cream)",
    page: "cold.html",
    countLabel: "Chilled Scoops & Kulfi",
    description: "Creamy matka kulfi, falooda kulfi, and small-batch ice cream tubs.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=900&q=80"
  }
];

const PRODUCTS_DATA = [
// CAKES (Sub-sections: Wedding, Custom, Birthday — Multiple Items Each)
  {
    id: "ck-1",
    name: "Ivory Rose Tiered Cake",
    category: "cakes",
    subCategory: "Wedding",
    price: 9500,
    weight: "6 lbs",
    badge: "Wedding",
    description: "Three-tier vanilla bean sponge layered with white chocolate ganache and berry compote.",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80",
    popular: true
  },
  {
    id: "ck-2",
    name: "Royal Blossom Nikah Cake",
    category: "cakes",
    subCategory: "Wedding",
    price: 11200,
    weight: "7 lbs",
    badge: "Wedding",
    description: "Elegant floral buttercream tiers finished with subtle gold leaf accents.",
    image: "https://i.pinimg.com/736x/ea/38/c4/ea38c4de2637673f6cd0a63f222d6c3e.jpg",
    popular: false
  },
  {
    id: "ck-3",
    name: "Velvet Pearl Reception Cake",
    category: "cakes",
    subCategory: "Wedding",
    price: 8800,
    weight: "5 lbs",
    badge: "Wedding",
    description: "Soft almond sponge with whipped mascarpone cream and delicate sugar details.",
    image: "https://i.pinimg.com/736x/db/12/d4/db12d4f7221810b3e6ee4511ccda13dd.jpg",
    popular: false
  },
  {
    id: "ck-4",
    name: "Champagne Berry Grand Tier",
    category: "cakes",
    subCategory: "Wedding",
    price: 12500,
    weight: "8 lbs",
    badge: "Wedding",
    description: "Rich chocolate and raspberry layers crafted for large reception tables.",
    image: "https://i.pinimg.com/736x/ef/8c/85/ef8c850e3a75a4aee178134bb40d47c8.jpg",
    popular: false
  },

  {
    id: "ck-5",
    name: "Bespoke Theme Fondant Cake",
    category: "cakes",
    subCategory: "Custom",
    price: 5400,
    weight: "3 lbs",
    badge: "Custom",
    description: "Tailored design cake with custom color palette, sculpted accents, and choice of filling.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfXfnLJhOqsQSaaCZNdJU05pWbKLbhipsZYce8reKqYXb6YM38wmjZW_c&s=10",
    popular: false
  },
  {
    id: "ck-6",
    name: "Pastel Sculpted Celebration Cake",
    category: "cakes",
    subCategory: "Custom",
    price: 6200,
    weight: "3.5 lbs",
    badge: "Custom",
    description: "Custom hand-finished buttercream and fondant details made for milestones.",
    image: "https://i.pinimg.com/736x/07/f3/71/07f371afd404ce516525bd7307a1104a.jpg",
    popular: false
  },
  {
    id: "ck-7",
    name: "Atelier Floral Custom Cake",
    category: "cakes",
    subCategory: "Custom",
    price: 5800,
    weight: "3 lbs",
    badge: "Custom",
    description: "Personalized flavor pairing with textured icing and bespoke topper styling.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG2ecaQYg7H-TdXE-pTasHAp9OFquCozszzJ-4WwF8xNimhqa4dixT-hOV&s=10",
    popular: false
  },
  {
    id: "ck-8",
    name: "Gourmet Pistachio Custom Gateau",
    category: "cakes",
    subCategory: "Custom",
    price: 6500,
    weight: "4 lbs",
    badge: "Custom",
    description: "Roasted pistachio cream layered with soft sponge and custom finish.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
    popular: false
  },

  {
    id: "ck-9",
    name: "Crimson Velvet Celebration Cake",
    category: "cakes",
    subCategory: "Birthday",
    price: 3200,
    weight: "2 lbs",
    badge: "Birthday",
    description: "Moist crimson cocoa layers finished with whipped cream cheese frosting.",
    image: "https://i.pinimg.com/736x/e8/8c/a2/e88ca2bd808ceefa735605429d280f50.jpg",
    popular: true
  },
  {
    id: "ck-10",
    name: "Belgian Fudge Birthday Cake",
    category: "cakes",
    subCategory: "Birthday",
    price: 3500,
    weight: "2 lbs",
    badge: "Birthday",
    description: "Rich dark chocolate sponge glazed with glossy Belgian fudge.",
    image: "https://i.pinimg.com/736x/61/c9/77/61c9773c39d0f189b1aa3177839a8fb9.jpg",
    popular: false
  },
  {
    id: "ck-11",
    name: "Sprinkle Confetti Birthday Cake",
    category: "cakes",
    subCategory: "Birthday",
    price: 3100,
    weight: "2 lbs",
    badge: "Birthday",
    description: "Fun vanilla party cake with colorful sprinkles and smooth buttercream.",
    image: "https://i.pinimg.com/1200x/6d/ad/eb/6dadeb409c13c75e54e59c5fd26d7f70.jpg",
    popular: false
  },
  {
    id: "ck-12",
    name: "Strawberry Cream Birthday Cake",
    category: "cakes",
    subCategory: "Birthday",
    price: 3400,
    weight: "2 lbs",
    badge: "Birthday",
    description: "Light sponge layered with fresh strawberry cream and sweet glaze.",
    image: "https://i.pinimg.com/736x/42/37/72/423772463f8a131de8fb4db004182e1c.jpg",
    popular: false
  },

  // TRADITIONAL SWEETS
  {
    id: "sw-1",
    name: "Pistachio Milk Barfi",
    category: "sweets",
    subCategory: "Barfi",
    price: 1850,
    weight: "500g Box",
    badge: "Festive Pick",
    description: "Slow-reduced khoya fudge topped with crushed green pistachios.",
    image: "https://i.pinimg.com/1200x/55/40/dd/5540ddafc4383597d2b7f06bf8744c06.jpg",
    popular: true
  },
  {
    id: "sw-2",
    name: "Saffron Gulab Jamun",
    category: "sweets",
    subCategory: "Syrup Sweets",
    price: 1450,
    weight: "12 Pieces",
    badge: "Warm Favorite",
    description: "Soft golden milk dumplings soaked in rose and cardamom syrup.",
    image: "https://i.pinimg.com/736x/a9/3d/77/a93d77d3e242262f2c919bf66aef5b39.jpg",
    popular: false
  },
  {
    id: "sw-3",
    name: "Royal Almond Rasmalai",
    category: "sweets",
    subCategory: "Milk Sweets",
    price: 1650,
    weight: "6 Bowls",
    badge: "Chilled Mithai",
    description: "Tender cheese patties in thickened saffron-almond rabri.",
    image: "https://i.pinimg.com/736x/dc/63/70/dc6370adc4f21c529c87bc1390e73c17.jpg",
    popular: true
  },

  // SAVORIES
  {
    id: "sv-1",
    name: "Flaky Chicken Puff Patties",
    category: "savories",
    subCategory: "Baked Puffs",
    price: 180,
    weight: "Per Piece",
    badge: "Oven Fresh",
    description: "Crisp multi-layered puff pastry filled with spiced shredded chicken.",
    image: "https://i.pinimg.com/1200x/30/c7/56/30c75644623ac4b1ac5ee06acba5f9df.jpg",
    popular: true
  },
  {
    id: "sv-2",
    name: "Crispy Keema Samosa Box",
    category: "savories",
    subCategory: "Tea Snacks",
    price: 960,
    weight: "6 Pieces",
    badge: "Tea Time",
    description: "Golden crisp triangular samosas with aromatic minced filling.",
    image: "https://i.pinimg.com/1200x/e9/4a/c8/e94ac8457c5975e2310f2fcf702f8b3c.jpg",
    popular: false
  },
  {
    id: "sv-3",
    name: "Spinach & Cheese Danish",
    category: "savories",
    subCategory: "Baked Puffs",
    price: 240,
    weight: "Per Piece",
    badge: "Morning Batch",
    description: "Buttery laminated pastry with savory herb and cheese filling.",
    image: "https://i.pinimg.com/1200x/b1/ff/f9/b1fff98cdc3e016428ef16d5c814d2f6.jpg",
    popular: false
  },

  // HALWAJAT
  {
    id: "hl-1",
    name: "Habshi Walnut Halwa",
    category: "halwajat",
    subCategory: "Signature Halwa",
    price: 2200,
    weight: "500g Box",
    badge: "Heritage Recipe",
    description: "Deep caramelized milk and semolina halwa packed with roasted walnuts.",
    image: "https://i.pinimg.com/1200x/ee/59/27/ee5927e7eecf5702cb234fb8871b1129.jpg",
    popular: true
  },
  {
    id: "hl-2",
    name: "Karak Sohan Halwa Tin",
    category: "halwajat",
    subCategory: "Crisp Halwa",
    price: 1950,
    weight: "500g Tin",
    badge: "Classic Crisp",
    description: "Crunchy, rich traditional halwa studded with almonds and pistachios.",
    image: "https://i.pinimg.com/736x/34/bf/24/34bf24b98eb3807ec6da8eb8c15cd064.jpg",
    popular: false
  },
  {
    id: "hl-3",
    name: "Badam Gajar Halwa Bowl",
    category: "halwajat",
    subCategory: "Seasonal Bowl",
    price: 1500,
    weight: "400g Tub",
    badge: "Warm Serving",
    description: "Slow-cooked grated carrots in pure milk, ghee, and sliced almonds.",
    image: "https://i.pinimg.com/736x/a7/e6/a0/a7e6a04ccca01d4ef726e79b117d8d6a.jpg",
    popular: false
  },

  // FAST FOOD
  {
    id: "ff-1",
    name: "Crispy Crunch Burger",
    category: "fastfood",
    subCategory: "Burgers",
    price: 780,
    weight: "Single",
    badge: "Cafe Favorite",
    description: "Golden fried chicken fillet, tangy slaw, and signature sauce on brioche.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    popular: true
  },
  {
    id: "ff-2",
    name: "Club Triple Decker Sandwich",
    category: "fastfood",
    subCategory: "Sandwiches",
    price: 890,
    weight: "4 Quarters",
    badge: "Freshly Toasted",
    description: "Layered toasted bread with grilled chicken, egg, cheese, and crisp lettuce.",
    image: "https://i.pinimg.com/736x/91/17/49/911749fdc8cd7dca8f0aae83358bc69a.jpg",
    popular: false
  },
  {
    id: "ff-3",
    name: "Loaded Masala Fries",
    category: "fastfood",
    subCategory: "Sides",
    price: 550,
    weight: "Large Box",
    badge: "Shareable",
    description: "Crisp golden fries tossed with mild spices and creamy house dip.",
    image: "https://i.pinimg.com/736x/b0/fa/a2/b0faa2c0d25a2435f6e7a978e6ae976a.jpg",
    popular: false
  },

  // COLD (KULFI & ICE CREAM)
  {
    id: "cd-1",
    name: "Zafrani Matka Kulfi",
    category: "cold",
    subCategory: "Kulfi",
    price: 420,
    weight: "Per Matka",
    badge: "Chilled Classic",
    description: "Dense saffron, pistachio, and malai kulfi set in a traditional clay pot.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=900&q=80",
    popular: true
  },
  {
    id: "cd-2",
    name: "Berry Swirl Gelato Tub",
    category: "cold",
    subCategory: "Ice Cream",
    price: 1350,
    weight: "500ml Tub",
    badge: "House Churn",
    description: "Velvety sweet cream ice cream ribboned with tart berry compote.",
    image: "https://i.pinimg.com/736x/42/28/12/422812916bd13aa4443b8ee833a42225.jpg",
    popular: false
  },
  {
    id: "cd-3",
    name: "Roasted Almond Kulfi Bar",
    category: "cold",
    subCategory: "Kulfi",
    price: 290,
    weight: "Per Stick",
    badge: "Summer & Winter",
    description: "Rich condensed milk kulfi coated with toasted almond crunch.",
    image: "https://i.pinimg.com/1200x/e2/98/b2/e298b2b7c13c8193b07d1d7fe3174487.jpg",
    popular: false
  }
];