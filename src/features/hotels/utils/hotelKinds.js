// The two parts of the site that use the hotels API. type: the API's propertyType
export const KINDS = {
  hotel: { type: 'hotel', title: 'Hotels', one: 'hotel', many: 'hotels' },
  homestay: {
    type: 'homestay-villa',
    title: 'Homestays & Villas',
    one: 'homestay or villa',
    many: 'homestays & villas',
  },
};

export const kindOf = (propertyType) =>
  propertyType === KINDS.homestay.type ? 'homestay' : 'hotel';
