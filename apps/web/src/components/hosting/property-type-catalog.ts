export interface PropertyTypeOption {
  value: string;
  label: string;
  description: string;
  showsFloors: boolean;
}

export interface PlaceCategoryGroup {
  id: string;
  label: string;
  types: PropertyTypeOption[];
}

export const PLACE_CATEGORY_GROUPS: PlaceCategoryGroup[] = [
  {
    id: 'flat',
    label: 'Flat',
    types: [
      { value: 'Rental unit', label: 'Rental unit', description: 'A rented place within a multi-unit residential building or complex.', showsFloors: true },
      { value: 'Apartment', label: 'Apartment', description: 'A self-contained flat inside a residential building.', showsFloors: true },
      { value: 'Serviced apartment', label: 'Serviced apartment', description: 'A furnished flat with hotel-like housekeeping and amenities.', showsFloors: true },
      { value: 'Loft', label: 'Loft', description: 'An open-plan flat, often in a converted industrial or high-ceiling building.', showsFloors: true },
    ],
  },
  {
    id: 'house',
    label: 'House',
    types: [
      { value: 'Home', label: 'Home', description: 'A home that may stand alone or have shared walls.', showsFloors: true },
      { value: 'Townhouse', label: 'Townhouse', description: 'A multi-level home sharing one or two walls with adjacent properties.', showsFloors: true },
      { value: 'Bungalow', label: 'Bungalow', description: 'A single-storey house with a wide veranda or porch.', showsFloors: false },
      { value: 'Cabin', label: 'Cabin', description: 'A cosy timber or stone retreat in nature.', showsFloors: false },
      { value: 'Chalet', label: 'Chalet', description: 'A wooden alpine-style house, often in hill stations.', showsFloors: true },
      { value: 'Earthen home', label: 'Earthen home', description: 'A home built from natural earth, mud, or cob.', showsFloors: false },
      { value: 'Hut', label: 'Hut', description: 'A simple, traditional dwelling made of natural materials.', showsFloors: false },
      { value: 'Lighthouse', label: 'Lighthouse', description: 'A coastal tower converted into a unique stay.', showsFloors: true },
      { value: 'Villa', label: 'Villa', description: 'A spacious, upscale standalone residence with private grounds.', showsFloors: true },
      { value: 'Dome', label: 'Dome', description: 'A geodesic origloo-style domed structure.', showsFloors: false },
      { value: 'Cottage', label: 'Cottage', description: 'A charming, cosy house in a rural or semi-rural setting.', showsFloors: false },
      { value: 'Farm stay', label: 'Farm stay', description: 'A rural stay on a working farm or agricultural estate.', showsFloors: false },
      { value: 'Houseboat', label: 'Houseboat', description: 'A floating home moored on a lake, backwater, or river.', showsFloors: false },
      { value: 'Tiny home', label: 'Tiny home', description: 'A compact, thoughtfully designed standalone micro-house.', showsFloors: false },
    ],
  },
  {
    id: 'secondary_unit',
    label: 'Secondary unit',
    types: [
      { value: 'Guest house', label: 'Guest house', description: 'A detached, smaller house on the same property as a main residence.', showsFloors: true },
      { value: 'Guest suite', label: 'Guest suite', description: 'A private suite with its own entrance inside or attached to a home.', showsFloors: true },
      { value: 'Farm stay', label: 'Farm stay', description: 'A secondary accommodation unit on a farm.', showsFloors: false },
    ],
  },
  {
    id: 'unique_space',
    label: 'Unique space',
    types: [
      { value: 'Barn', label: 'Barn', description: 'A converted agricultural barn with rustic character.', showsFloors: false },
      { value: 'Boat', label: 'Boat', description: 'A vessel or yacht moored for overnight stays.', showsFloors: false },
      { value: 'Bus', label: 'Bus', description: 'A creatively converted bus or coach.', showsFloors: false },
      { value: 'Camper/RV', label: 'Camper/RV', description: 'A recreational vehicle or caravan.', showsFloors: false },
      { value: 'Campsite', label: 'Campsite', description: 'An outdoor pitch or glamping ground.', showsFloors: false },
      { value: 'Castle', label: 'Castle', description: 'A historic fortified residence or heritage palace.', showsFloors: true },
      { value: 'Cave', label: 'Cave', description: 'A natural or carved subterranean dwelling.', showsFloors: false },
      { value: 'Dome', label: 'Dome', description: 'A geodesic dome stay.', showsFloors: false },
      { value: 'Island', label: 'Island', description: 'A private or secluded island getaway.', showsFloors: false },
      { value: 'Tent', label: 'Tent', description: 'A canvas or luxury glamping tent.', showsFloors: false },
      { value: 'Tower', label: 'Tower', description: 'A multi-level vertical tower residence.', showsFloors: true },
      { value: 'Treehouse', label: 'Treehouse', description: 'A dwelling built among or elevated in trees.', showsFloors: false },
      { value: 'Yurt', label: 'Yurt', description: 'A traditional circular, tent-like dwelling.', showsFloors: false },
    ],
  },
  {
    id: 'bed_and_breakfast',
    label: 'Bed and breakfast',
    types: [
      { value: 'Bed and breakfast', label: 'Bed and breakfast', description: 'A hospitality stay offering overnight lodging and breakfast.', showsFloors: true },
      { value: 'Nature lodge', label: 'Nature lodge', description: 'An eco-lodge nestled in forests, hills, or wildlife areas.', showsFloors: true },
      { value: 'Farm stay', label: 'Farm stay', description: 'A hosted farm stay with home-cooked meals.', showsFloors: false },
    ],
  },
  {
    id: 'boutique_hotel',
    label: 'Boutique hotel',
    types: [
      { value: 'Boutique hotel', label: 'Boutique hotel', description: 'A stylish, intimate hotel with curated design.', showsFloors: true },
      { value: 'Resort', label: 'Resort', description: 'A full-service vacation property with recreational facilities.', showsFloors: true },
      { value: 'Hostel', label: 'Hostel', description: 'A budget-friendly social stay with private or shared rooms.', showsFloors: true },
      { value: 'Heritage hotel', label: 'Heritage hotel', description: 'A restored haveli, palace, or historic property.', showsFloors: true },
      { value: 'Aparthotel', label: 'Aparthotel', description: 'Serviced apartments operated with hotel reception.', showsFloors: true },
    ],
  },
];

export const LISTING_TYPES = [
  {
    value: 'ENTIRE_PLACE',
    label: 'Entire place',
    description: 'Guests have the whole place to themselves. This usually includes a bedroom, a bathroom and a kitchen.',
  },
  {
    value: 'ROOM',
    label: 'Room',
    description: 'Guests have their own room in a home, plus access to shared spaces.',
  },
  {
    value: 'SHARED_ROOM',
    label: 'Shared room',
    description: 'Guests sleep in a room or common area that may be shared with you or others.',
  },
];

export function findCategoryGroupForProperty(propertyType?: string): PlaceCategoryGroup {
  const normalized = (propertyType || '').toLowerCase().trim();
  for (const group of PLACE_CATEGORY_GROUPS) {
    if (group.label.toLowerCase() === normalized || group.id.toLowerCase() === normalized) {
      return group;
    }
  }
  for (const group of PLACE_CATEGORY_GROUPS) {
    if (group.types.some((t) => t.value.toLowerCase() === normalized)) {
      return group;
    }
  }
  return PLACE_CATEGORY_GROUPS[0]!;
}
