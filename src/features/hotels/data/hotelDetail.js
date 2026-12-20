// SAMPLE DATA - replace with GET /hotels/:slug
export const HOTEL_DETAIL = {
  id: 'calangute-bay-inn',
  name: 'Calangute Bay Inn',
  city: 'Goa',
  stars: 3,
  address: 'Calangute–Baga Road, Calangute, North Goa, Goa 403516',
  nearby: [
    {
      name: 'Calangute Beach',
      distance: '0.2 km',
    },
    {
      name: 'Baga Beach',
      distance: '1.5 km',
    },
    {
      name: 'Candolim Beach',
      distance: '3 km',
    },
    {
      name: 'Fort Aguada',
      distance: '7 km',
    },
  ],
  photos: [
    {
      src: '/images/hotels/hotel-tpp-big-3.jpg',
      alt: 'Calangute Bay Inn lobby',
    },
    {
      src: '/images/hotels/hotel-iceland-big-4.jpg',
      alt: 'Deluxe room',
    },
    {
      src: '/images/hotels/hotel-tourist-palace-big-4.jpg',
      alt: 'Super deluxe room',
    },
    {
      src: '/images/hotels/habak-resort-big-01.jpg',
      alt: 'Hotel building',
    },
    {
      src: '/images/hotels/habak-resort-big-02.jpg',
      alt: 'Suite room',
    },
    {
      src: '/images/hotels/habak-resort-big-03.jpg',
      alt: 'Bathroom',
    },
  ],
  rooms: [
    {
      id: 'room-deluxe',
      name: 'Deluxe Room',
      shareTitle: 'Deluxe Room (Non-AC)',
      tags: [
        {
          label: 'Non-AC',
          className: 'tag-nonac',
        },
      ],
      facilities: ['King size bed', 'Room Service', 'Free Wi-Fi', 'Car Parking'],
      regularPrice: 4200,
      discount: 19,
      price: 3400,
      taxes: 408,
    },
    {
      id: 'room-deluxe-ac',
      name: 'Deluxe Room',
      shareTitle: 'Deluxe Room (AC & Breakfast)',
      tags: [
        {
          label: 'AC',
          className: 'tag-ac',
        },
        {
          label: 'Breakfast',
          className: 'tag-food',
        },
      ],
      facilities: [
        'King size bed',
        'Room Service',
        'Pool View',
        'Free Wi-Fi',
        'Car Parking',
      ],
      regularPrice: 5100,
      discount: 18,
      price: 4200,
      taxes: 504,
    },
    {
      id: 'room-super-deluxe',
      name: 'Super Deluxe Room',
      shareTitle: 'Super Deluxe Room (AC)',
      tags: [
        {
          label: 'AC',
          className: 'tag-ac',
        },
      ],
      facilities: [
        'King size bed',
        'Room Service',
        'Pool View',
        'Free Wi-Fi',
        'Car Parking',
      ],
      regularPrice: 5900,
      discount: 17,
      price: 4900,
      taxes: 588,
    },
    {
      id: 'room-suite',
      name: 'Suite Room',
      shareTitle: 'Suite Room (AC & Breakfast)',
      tags: [
        {
          label: 'AC',
          className: 'tag-ac',
        },
        {
          label: 'Breakfast',
          className: 'tag-food',
        },
      ],
      facilities: [
        'King size bed & Single bed',
        'Room Service',
        'Pool View',
        'Free Wi-Fi',
        'Car Parking',
        'Bathroom Kit',
      ],
      regularPrice: 8200,
      discount: 17,
      price: 6800,
      taxes: 816,
    },
  ],
  amenities: [
    {
      icon: 'pool',
      label: 'Swimming Pool',
    },
    {
      icon: 'food',
      label: 'Restaurant',
    },
    {
      icon: 'wifi',
      label: 'Free Wi-Fi',
    },
    {
      icon: 'laundry',
      label: 'Laundry',
    },
    {
      icon: 'parking',
      label: 'Parking',
    },
    {
      icon: 'ac',
      label: 'AC Room',
    },
    {
      icon: 'bell',
      label: 'Room Service',
    },
  ],
  mapUrl: 'https://www.google.com/maps?q=Calangute%2C%20Goa&output=embed',
  rating: 4,
  ratingWord: 'Very Good',
};
