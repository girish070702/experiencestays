import { Ionicons } from '@expo/vector-icons';

export const AMENITY_CATEGORIES = [
  'All',
  'Basics',
  'Bathroom',
  'Bedroom and laundry',
  'Entertainment',
  'Family',
  'Heating and cooling',
  'Home safety',
  'Internet and office',
  'Kitchen and dining',
  'Location features',
  'Outdoor',
  'Parking and facilities',
  'Services',
] as const;

export type AmenityCategory = (typeof AMENITY_CATEGORIES)[number];
export type AmenityItemCategory = Exclude<AmenityCategory, 'All'>;

export interface AmenityItem {
  id: string;
  label: string;
  category: AmenityItemCategory;
  description?: string;
}

type RawAmenity = readonly [id: string, label: string, category: AmenityItemCategory, description?: string];

const RAW_AMENITIES: readonly RawAmenity[] = [
  ['air_conditioning', 'Air conditioning', 'Basics', 'A system that cools and controls the humidity of an indoor space'],
  ['arcade_games', 'Arcade games', 'Entertainment'],
  ['baby_bath', 'Baby bath', 'Family'],
  ['baby_monitor', 'Baby monitor', 'Family'],
  ['baby_safety_gates', 'Baby safety gates', 'Family'],
  ['babysitter_recommendations', 'Babysitter recommendations', 'Family'],
  ['back_garden', 'Back garden', 'Outdoor', 'An open space on the property usually covered in grass'],
  ['baking_sheet', 'Baking sheet', 'Kitchen and dining'],
  ['barbecue_utensils', 'Barbecue utensils', 'Kitchen and dining', 'Grill, charcoal, bamboo skewers/iron skewers, etc.'],
  ['bath', 'Bath', 'Bathroom'],
  ['batting_cage', 'Batting cage', 'Entertainment'],
  ['bbq_grill', 'BBQ grill', 'Outdoor'],
  ['beach_access', 'Beach access', 'Location features', 'Guests can enjoy a nearby beach'],
  ['beach_essentials', 'Beach essentials', 'Outdoor', 'Beach towels, umbrella, beach blanket, snorkelling gear'],
  ['bed_linen', 'Bed linen', 'Bedroom and laundry'],
  ['bidet', 'Bidet', 'Bathroom'],
  ['bikes', 'Bikes', 'Outdoor'],
  ['blender', 'Blender', 'Kitchen and dining'],
  ['board_games', 'Board games', 'Entertainment'],
  ['boat_berth', 'Boat berth', 'Location features'],
  ['body_soap', 'Body soap', 'Bathroom'],
  ['books_and_reading_material', 'Books and reading material', 'Entertainment'],
  ['bowling_alley', 'Bowling alley', 'Entertainment'],
  ['breadmaker', 'Breadmaker', 'Kitchen and dining'],
  ['breakfast', 'Breakfast', 'Services', 'Breakfast is provided'],
  ['carbon_monoxide_alarm', 'Carbon monoxide alarm', 'Home safety', 'Detects elevated carbon monoxide levels'],
  ['caretaker', 'Caretaker', 'Services'],
  ['ceiling_fan', 'Ceiling fan', 'Heating and cooling'],
  ['changing_table', 'Changing table', 'Family'],
  ['childrens_bikes', 'Children’s bikes', 'Family'],
  ['childrens_books_and_toys', 'Children’s books and toys', 'Family'],
  ['childrens_playroom', 'Children’s playroom', 'Family'],
  ['childrens_tableware', 'Children’s tableware', 'Family'],
  ['cinema', 'Cinema', 'Entertainment'],
  ['cleaning_products', 'Cleaning products', 'Bathroom'],
  ['climbing_wall', 'Climbing wall', 'Entertainment'],
  ['clothes_drying_rack', 'Clothes drying rack', 'Bedroom and laundry'],
  ['clothes_storage', 'Clothes storage', 'Bedroom and laundry'],
  ['coffee', 'Coffee', 'Kitchen and dining'],
  ['coffee_maker', 'Coffee maker', 'Kitchen and dining'],
  ['composting', 'Composting', 'Services'],
  ['conditioner', 'Conditioner', 'Bathroom'],
  ['cooker', 'Cooker', 'Kitchen and dining'],
  ['cooking_basics', 'Cooking basics', 'Kitchen and dining', 'Pots and pans, oil, salt and pepper'],
  ['cot', 'Cot', 'Family'],
  ['crockery_and_cutlery', 'Crockery and cutlery', 'Kitchen and dining', 'Bowls, chopsticks, plates, cups, etc.'],
  ['dedicated_workspace', 'Dedicated workspace', 'Internet and office', 'A desk or table with space for a laptop'],
  ['dining_table', 'Dining table', 'Kitchen and dining'],
  ['dishwasher', 'Dishwasher', 'Kitchen and dining'],
  ['e_bike_charger', 'E-bike charger', 'Parking and facilities'],
  ['essentials', 'Essentials', 'Basics', 'Towels, bed sheets, soap and toilet paper'],
  ['ethernet_connection', 'Ethernet connection', 'Internet and office'],
  ['ev_charger', 'EV charger', 'Parking and facilities', 'Guests can charge electric vehicles on the property'],
  ['exercise_equipment', 'Exercise equipment', 'Parking and facilities'],
  ['extra_pillows_and_blankets', 'Extra pillows and blankets', 'Bedroom and laundry'],
  ['fire_extinguisher', 'Fire extinguisher', 'Home safety'],
  ['firepit', 'Firepit', 'Outdoor'],
  ['fireplace_guards', 'Fireplace guards', 'Family'],
  ['first_aid_kit', 'First aid kit', 'Home safety'],
  ['free_on_street_parking', 'Free on-street parking', 'Parking and facilities'],
  ['free_parking_off_premises', 'Free parking off premises', 'Parking and facilities'],
  ['free_parking_on_premises', 'Free parking on premises', 'Parking and facilities', "Parking on-site that's free of charge"],
  ['freezer', 'Freezer', 'Kitchen and dining'],
  ['fridge', 'Fridge', 'Kitchen and dining'],
  ['games_console', 'Games console', 'Entertainment'],
  ['gated_community', 'Gated community', 'Location features'],
  ['gym', 'Gym', 'Parking and facilities'],
  ['hairdryer', 'Hairdryer', 'Bathroom'],
  ['hammock', 'Hammock', 'Outdoor'],
  ['hangers', 'Hangers', 'Bedroom and laundry'],
  ['heating', 'Heating', 'Basics', 'Equipment used for warming a space'],
  ['high_chair', 'High chair', 'Family'],
  ['hot_tub', 'Hot tub', 'Parking and facilities'],
  ['hot_water', 'Hot water', 'Basics'],
  ['housekeeping', 'Housekeeping', 'Services'],
  ['ice_hockey_rink', 'Ice hockey rink', 'Entertainment'],
  ['indoor_fireplace', 'Indoor fireplace', 'Heating and cooling'],
  ['iron', 'Iron', 'Bedroom and laundry'],
  ['kayak', 'Kayak', 'Outdoor'],
  ['kettle', 'Kettle', 'Kitchen and dining'],
  ['kitchen', 'Kitchen', 'Basics', 'A space for cooking meals that includes at least a fridge, oven and hob'],
  ['kitchenette', 'Kitchenette', 'Kitchen and dining', 'Space where guests can heat up and refrigerate food'],
  ['lake_access', 'Lake access', 'Location features'],
  ['laser_tag', 'Laser tag', 'Entertainment'],
  ['launderette_nearby', 'Launderette nearby', 'Location features'],
  ['laundry_service', 'Laundry service', 'Services'],
  ['life_size_games', 'Life-size games', 'Entertainment'],
  ['lift', 'Lift', 'Parking and facilities'],
  ['long_term_stays_allowed', 'Long-term stays allowed', 'Services', 'Allow stays of 28 days or more'],
  ['luggage_drop_off_allowed', 'Luggage drop-off allowed', 'Services', "For guests' convenience when they're arriving early or departing late"],
  ['microwave', 'Microwave', 'Kitchen and dining'],
  ['mini_fridge', 'Mini fridge', 'Kitchen and dining'],
  ['mini_golf', 'Mini golf', 'Entertainment'],
  ['mosquito_net', 'Mosquito net', 'Bedroom and laundry'],
  ['outdoor_dining_area', 'Outdoor dining area', 'Outdoor'],
  ['outdoor_furniture', 'Outdoor furniture', 'Outdoor'],
  ['outdoor_kitchen', 'Outdoor kitchen', 'Outdoor'],
  ['outdoor_playground', 'Outdoor playground', 'Family'],
  ['outdoor_shower', 'Outdoor shower', 'Outdoor'],
  ['oven', 'Oven', 'Kitchen and dining'],
  ['paid_parking_off_premises', 'Paid parking off premises', 'Parking and facilities'],
  ['paid_parking_on_premises', 'Paid parking on premises', 'Parking and facilities'],
  ['patio_or_balcony', 'Patio or balcony', 'Outdoor', 'Private.'],
  ['piano', 'Piano', 'Entertainment'],
  ['plug_socket_covers', 'Plug socket covers', 'Family'],
  ['pocket_wifi', 'Pocket wifi', 'Internet and office'],
  ['pool', 'Pool', 'Parking and facilities'],
  ['pool_table', 'Pool table', 'Entertainment'],
  ['portable_fans', 'Portable fans', 'Heating and cooling'],
  ['porter', 'Porter', 'Services'],
  ['private_entrance', 'Private entrance', 'Location features', 'Separate street or building entrance'],
  ['private_living_room', 'Private living room', 'Location features'],
  ['record_player', 'Record player', 'Entertainment'],
  ['recycling', 'Recycling', 'Services'],
  ['resort_access', 'Resort access', 'Location features'],
  ['rice_cooker', 'Rice cooker', 'Kitchen and dining'],
  ['room_darkening_blinds', 'Room-darkening blinds', 'Bedroom and laundry'],
  ['safe', 'Safe', 'Bedroom and laundry'],
  ['sauna', 'Sauna', 'Parking and facilities'],
  ['shampoo', 'Shampoo', 'Bathroom'],
  ['shower_gel', 'Shower gel', 'Bathroom'],
  ['single_level_home', 'Single-level home', 'Parking and facilities', 'No stairs in home'],
  ['skate_ramp', 'Skate ramp', 'Entertainment'],
  ['ski_in_out', 'Ski-in/out', 'Location features'],
  ['smoke_alarm', 'Smoke alarm', 'Home safety', 'Detects smoke and alerts guests'],
  ['solar_panels', 'Solar panels', 'Services'],
  ['sound_system', 'Sound system', 'Entertainment'],
  ['sun_loungers', 'Sun loungers', 'Outdoor'],
  ['table_corner_guards', 'Table corner guards', 'Family'],
  ['table_tennis_table', 'Table tennis table', 'Entertainment'],
  ['theme_room', 'Theme room', 'Entertainment'],
  ['toaster', 'Toaster', 'Kitchen and dining'],
  ['travel_cot', 'Travel cot', 'Family'],
  ['tumble_dryer', 'Tumble dryer', 'Basics'],
  ['tv', 'TV', 'Basics', 'A device for watching television'],
  ['washing_machine', 'Washing machine', 'Basics'],
  ['waste_compactor', 'Waste compactor', 'Kitchen and dining'],
  ['waterfront', 'Waterfront', 'Location features'],
  ['wifi', 'Wifi', 'Basics', 'Wireless technology that lets devices connect to the internet'],
  ['window_guards', 'Window guards', 'Home safety'],
  ['wine_glasses', 'Wine glasses', 'Kitchen and dining'],
];

export const AMENITIES_CATALOG: readonly AmenityItem[] = RAW_AMENITIES.map(
  ([id, label, category, description]) => ({ id, label, category, description }),
);

const AMENITY_BY_ID = new Map<string, AmenityItem>(AMENITIES_CATALOG.map((item) => [item.id, item]));

export function getAmenityById(id: string): AmenityItem | undefined {
  return AMENITY_BY_ID.get(id.trim().toLowerCase());
}

export function getAmenityLabel(id: string): string {
  const found = getAmenityById(id);
  if (found) return found.label;
  return id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function normalizeAmenityIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== 'string') continue;
    const clean = entry.trim().toLowerCase();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    out.push(clean);
  }
  return out;
}

export function getAmenityIconName(id: string): keyof typeof Ionicons.glyphMap {
  const key = id.trim().toLowerCase();
  if (key.includes('wifi') || key.includes('ethernet')) return 'wifi-outline';
  if (key === 'tv' || key.includes('cinema')) return 'tv-outline';
  if (key.includes('air_conditioning') || key.includes('fan')) return 'snow-outline';
  if (key.includes('heating') || key.includes('fireplace') || key.includes('firepit')) return 'flame-outline';
  if (key.includes('kitchen') || key.includes('cook') || key.includes('oven') || key.includes('fridge') || key.includes('coffee') || key.includes('breakfast')) return 'restaurant-outline';
  if (key.includes('parking') || key.includes('ev_charger')) return 'car-outline';
  if (key.includes('pool') || key.includes('beach') || key.includes('lake') || key.includes('water')) return 'water-outline';
  if (key.includes('alarm') || key.includes('extinguisher') || key.includes('first_aid') || key.includes('safe') || key.includes('guard')) return 'shield-checkmark-outline';
  if (key.includes('baby') || key.includes('child') || key.includes('cot') || key.includes('high_chair')) return 'happy-outline';
  if (key.includes('gym') || key.includes('exercise')) return 'barbell-outline';
  if (key.includes('game') || key.includes('arcade') || key.includes('piano') || key.includes('sound')) return 'game-controller-outline';
  if (key.includes('bed') || key.includes('pillow') || key.includes('linen')) return 'bed-outline';
  if (key.includes('workspace')) return 'laptop-outline';
  return 'checkmark-circle-outline';
}
