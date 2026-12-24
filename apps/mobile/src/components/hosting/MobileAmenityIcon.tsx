import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AmenityItemCategory, getAmenityById } from './mobile-amenities-catalog';

interface IconProps {
  amenityId: string;
  size?: number;
  color?: string;
}

const SVG_PATHS: Record<string, React.ReactNode> = {
  air_conditioning: (
    <>
      <Path d="M16 3v26 M3 16h26 M6.8 6.8l18.4 18.4 M25.2 6.8L6.8 25.2" />
      <Path d="M13 5l3-2 3 2 M13 27l3 2 3-2 M5 13l-2 3 2 3 M27 13l2 3-2 3" />
    </>
  ),
  essentials: (
    <>
      <Rect x={6} y={5} width={8} height={22} rx={1.5} />
      <Rect x={18} y={5} width={8} height={22} rx={1.5} />
      <Path d="M9 10h2 M9 15h2 M21 10h2 M21 15h2" />
    </>
  ),
  fridge: (
    <>
      <Rect x={6} y={4} width={20} height={24} rx={2} />
      <Path d="M6 13h20 M9 8v2 M9 17v4" />
    </>
  ),
  heating: (
    <>
      <Path d="M14 14.5V6a2 2 0 114 0v8.5a4 4 0 11-4 0z" />
      <Circle cx={16} cy={20} r={1.5} fill="currentColor" />
      <Path d="M22 8h3 M22 12h2 M22 16h3" />
    </>
  ),
  hot_water: (
    <>
      <Path d="M5 19h22v2a5 5 0 01-5 5H10a5 5 0 01-5-5v-2z M8 8v4h16V8" />
      <Path d="M11 15v1 M16 14v2 M21 15v1" />
    </>
  ),
  kitchen: (
    <>
      <Rect x={5} y={5} width={22} height={22} rx={2} />
      <Circle cx={9} cy={9} r={1} fill="currentColor" />
      <Circle cx={13.5} cy={9} r={1} fill="currentColor" />
      <Circle cx={18.5} cy={9} r={1} fill="currentColor" />
      <Circle cx={23} cy={9} r={1} fill="currentColor" />
      <Rect x={9} y={14} width={14} height={9} rx={1} />
    </>
  ),
  tv: (
    <>
      <Rect x={4} y={6} width={24} height={17} rx={2} />
      <Path d="M12 26h8 M16 23v3" />
    </>
  ),
  tumble_dryer: (
    <>
      <Rect x={5} y={4} width={22} height={24} rx={2} />
      <Circle cx={16} cy={17} r={6} />
      <Path d="M13 14l6 6" />
      <Circle cx={16} cy={7.5} r={1} fill="currentColor" />
    </>
  ),
  washing_machine: (
    <>
      <Rect x={5} y={4} width={22} height={24} rx={2} />
      <Circle cx={16} cy={17} r={6} />
      <Path d="M16 14a3 3 0 013 3" />
      <Circle cx={9} cy={7.5} r={1} fill="currentColor" />
      <Circle cx={13} cy={7.5} r={1} fill="currentColor" />
    </>
  ),
  wifi: (
    <>
      <Path d="M6 10a14 14 0 0120 0 M9.5 14.5a9 9 0 0113 0 M13 19a4.5 4.5 0 016 0" />
      <Circle cx={16} cy={24} r={1.5} fill="currentColor" />
    </>
  ),
  coffee_maker: (
    <>
      <Path d="M6 5h16v5H6z M8 10v16h16V10 M12 10v4h8v-4 M24 13h3a2 2 0 012 2v4a2 2 0 01-2 2h-3" />
    </>
  ),
  cooking_basics: (
    <>
      <Path d="M10 5v21 M8 5v5a2 2 0 004 0V5 M16 5v21 M14 5h4 M22 5v21 M20 5a3 3 0 014 3v3h-4V5z" />
    </>
  ),
  hairdryer: (
    <>
      <Path d="M5 8h12a5 5 0 015 5v1a5 5 0 01-5 5H5V8z M14 19v7a2 2 0 01-2 2h-1 M5 11h2v5H5z" />
    </>
  ),
  hangers: (
    <>
      <Path d="M16 11a3 3 0 10-3-3 M16 11l12 9a2 2 0 01-1.2 3.5H5.2A2 2 0 014 20l12-9z" />
    </>
  ),
  iron: (
    <>
      <Path d="M5 21h20a3 3 0 003-3c0-4-3-8-8-8H9a4 4 0 00-4 4v7z M9 10V6h10v4 M8 25v1 M13 25v1 M18 25v1 M23 25v1" />
    </>
  ),
  shampoo: (
    <>
      <Rect x={9} y={11} width={14} height={16} rx={3} />
      <Path d="M13 11V7h6v4 M16 7V4h4 M13 18h6" />
    </>
  ),
  dedicated_workspace: (
    <>
      <Path d="M4 17h24v2H4z M6 19v8 M26 19v8 M10 17v-4h6v4 M22 9l-3 4h4z M20.5 13v4" />
    </>
  ),
  hot_tub: (
    <>
      <Path d="M4 17h24v6a4 4 0 01-4 4H8a4 4 0 01-4-4v-6z M19 13c0-2 1.5-3 1.5-4 M23 13c0-2 1.5-3 1.5-4" />
      <Circle cx={11} cy={11} r={2.5} />
    </>
  ),
  indoor_fireplace: (
    <>
      <Path d="M5 6h22 M7 6v20h18V6 M11 26v-9a1 1 0 011-1h8a1 1 0 011 1v9" />
      <Circle cx={16} cy={21} r={2} fill="currentColor" />
    </>
  ),
  smoke_alarm: (
    <>
      <Circle cx={16} cy={16} r={11} />
      <Circle cx={16} cy={16} r={5} />
      <Circle cx={16} cy={16} r={1.5} fill="currentColor" />
    </>
  ),
  carbon_monoxide_alarm: (
    <>
      <Circle cx={16} cy={16} r={10} />
      <Circle cx={16} cy={16} r={3} />
      <Path d="M16 6v3 M16 23v3 M6 16h3 M23 16h3" />
    </>
  ),
};

const SVG_ALIASES: Record<string, string> = {
  mini_fridge: 'fridge',
  freezer: 'fridge',
  kitchenette: 'kitchen',
  oven: 'kitchen',
  microwave: 'kitchen',
  pocket_wifi: 'wifi',
  ethernet_connection: 'wifi',
  conditioner: 'shampoo',
  body_soap: 'shampoo',
  shower_gel: 'shampoo',
};

function getMciFallback(id: string, category?: AmenityItemCategory): keyof typeof MaterialCommunityIcons.glyphMap {
  if (id.includes('parking') || id.includes('ev_charger')) return 'alpha-p-circle-outline';
  if (id.includes('bike')) return 'bike';
  if (id.includes('coffee') || id.includes('kettle')) return 'coffee-outline';
  if (id.includes('wine')) return 'glass-wine';
  if (id.includes('book')) return 'book-open-outline';
  if (id.includes('sound') || id.includes('record')) return 'music';
  if (id.includes('fire') || id.includes('bbq')) return 'fire';
  if (id.includes('sun') || id.includes('solar')) return 'white-balance-sunny';
  if (id.includes('safe') || id.includes('gated')) return 'lock-outline';
  if (id.includes('lift') || id.includes('resort')) return 'office-building-outline';
  if (id.includes('sauna')) return 'dumbbell';
  if (id.includes('car')) return 'car-outline';

  switch (category) {
    case 'Bathroom': return 'bathtub-outline';
    case 'Bedroom and laundry': return 'bed-double-outline';
    case 'Entertainment': return 'gamepad-variant-outline';
    case 'Family': return 'baby-face-outline';
    case 'Heating and cooling': return 'fan';
    case 'Home safety': return 'shield-alert-outline';
    case 'Internet and office': return 'desk-lamp';
    case 'Kitchen and dining': return 'silverware-fork-knife';
    case 'Location features': return 'waves';
    case 'Outdoor': return 'pine-tree';
    case 'Parking and facilities': return 'alpha-p-circle-outline';
    case 'Services': return 'creation';
    default: return 'key-outline';
  }
}

export const MobileAmenityIcon: React.FC<IconProps> = ({ amenityId, size = 24, color = '#1F2937' }) => {
  const key = amenityId.trim().toLowerCase();
  const svgKey = SVG_PATHS[key] ? key : SVG_ALIASES[key];
  if (svgKey && SVG_PATHS[svgKey]) {
    return (
      <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {SVG_PATHS[svgKey]}
      </Svg>
    );
  }
  const item = getAmenityById(key);
  return <MaterialCommunityIcons name={getMciFallback(key, item?.category)} size={size} color={color} />;
};
