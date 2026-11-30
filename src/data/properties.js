const properties = [
  {
    id: 1,
    name: "The Grand Residence",
    location: "New Town, Kolkata",
    neighbourhood: "Action Area I",
    price: 8500000,
    type: "Apartment",
    beds: 3,
    baths: 2,
    area: 1450,
    tag: "FEATURED",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A light-filled, thoughtfully planned residence in a well-connected neighbourhood. Enjoy generous living spaces, contemporary finishes and easy access to everyday essentials.",
    amenities: ["24/7 security", "Covered parking", "Lift", "Fitness centre", "Power backup"],
  },
  {
    id: 2,
    name: "Serene Villa",
    location: "Rajarhat, Kolkata",
    neighbourhood: "Eco Park",
    price: 12500000,
    type: "Villa",
    beds: 4,
    baths: 3,
    area: 2200,
    tag: "FEATURED",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A private, spacious villa designed for relaxed family living. The home pairs warm natural textures with modern comforts and a peaceful setting close to the city.",
    amenities: ["Private garden", "Gated community", "Clubhouse", "Car parking", "Terrace"],
  },
  {
    id: 3,
    name: "The Urban Nest",
    location: "Behala, Kolkata",
    neighbourhood: "Sakher Bazar",
    price: 4800000,
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 980,
    tag: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "An efficient, welcoming apartment with a comfortable open-plan living area. A great fit for first-time buyers looking for convenience and a calm place to come home to.",
    amenities: ["Lift", "CCTV", "Balcony", "Reserved parking", "Nearby transit"],
  },
  {
    id: 4,
    name: "Modern Garden House",
    location: "Salt Lake, Kolkata",
    neighbourhood: "Sector III",
    price: 9500000,
    type: "Independent House",
    beds: 3,
    baths: 3,
    area: 1800,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A standalone home with room to grow, set on a quiet Salt Lake street. Enjoy the privacy of your own garden alongside easy access to local shops, schools and parks.",
    amenities: ["Private garden", "Two-car parking", "Study", "Utility room", "Rooftop access"],
  },
  {
    id: 5,
    name: "Lakeside Veranda",
    location: "New Town, Kolkata",
    neighbourhood: "Action Area II",
    price: 7200000,
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 1180,
    tag: "NEW",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A well-proportioned apartment with an easy indoor-outdoor flow and a bright veranda. Set within a modern community close to green space and daily conveniences.",
    amenities: ["Veranda", "Swimming pool", "Security", "Children's play area", "Visitor parking"],
  },
  {
    id: 6,
    name: "The Courtyard Villa",
    location: "Ballygunge, Kolkata",
    neighbourhood: "Southern Avenue",
    price: 16800000,
    type: "Villa",
    beds: 4,
    baths: 4,
    area: 2650,
    tag: "FEATURED",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A generous villa combining timeless character with contemporary details. A private courtyard, flexible living spaces and a sought-after South Kolkata location make it a distinctive home.",
    amenities: ["Private courtyard", "Gated entry", "Garage", "Staff quarters", "Landscaped garden"],
  },
];

export default properties;
