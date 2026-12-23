'use client';

import React from 'react';
import {
  Baby,
  Bath,
  BedDouble,
  Bike,
  BookOpen,
  Building2,
  Car,
  Coffee,
  Dumbbell,
  Fan,
  Flame,
  Gamepad2,
  KeyRound,
  LampDesk,
  Lock,
  Music,
  ParkingCircle,
  ShieldAlert,
  Sparkles,
  Sun,
  Trees,
  UtensilsCrossed,
  Waves,
  Wine,
} from 'lucide-react';
import {
  AirConditioningIcon,
  CarbonMonoxideAlarmIcon,
  CoffeeMakerIcon,
  CookingBasicsIcon,
  DedicatedWorkspaceIcon,
  EssentialsIcon,
  FridgeIcon,
  HairdryerIcon,
  HangersIcon,
  HeatingIcon,
  HotTubIcon,
  HotWaterIcon,
  IndoorFireplaceIcon,
  IronIcon,
  KitchenOvenIcon,
  ShampooIcon,
  SmokeAlarmIcon,
  TumbleDryerIcon,
  TvDisplayIcon,
  WashingMachineIcon,
  WifiSignalIcon,
} from '@/components/wizard/amenity-icons';
import { AmenityItemCategory, getAmenityById } from './amenities-catalog';

const EXACT_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  air_conditioning: AirConditioningIcon,
  essentials: EssentialsIcon,
  fridge: FridgeIcon,
  mini_fridge: FridgeIcon,
  freezer: FridgeIcon,
  heating: HeatingIcon,
  hot_water: HotWaterIcon,
  kitchen: KitchenOvenIcon,
  kitchenette: KitchenOvenIcon,
  oven: KitchenOvenIcon,
  microwave: KitchenOvenIcon,
  tv: TvDisplayIcon,
  tumble_dryer: TumbleDryerIcon,
  washing_machine: WashingMachineIcon,
  wifi: WifiSignalIcon,
  pocket_wifi: WifiSignalIcon,
  ethernet_connection: WifiSignalIcon,
  coffee_maker: CoffeeMakerIcon,
  cooking_basics: CookingBasicsIcon,
  hairdryer: HairdryerIcon,
  hangers: HangersIcon,
  iron: IronIcon,
  shampoo: ShampooIcon,
  conditioner: ShampooIcon,
  body_soap: ShampooIcon,
  shower_gel: ShampooIcon,
  dedicated_workspace: DedicatedWorkspaceIcon,
  hot_tub: HotTubIcon,
  indoor_fireplace: IndoorFireplaceIcon,
  smoke_alarm: SmokeAlarmIcon,
  carbon_monoxide_alarm: CarbonMonoxideAlarmIcon,
};

function renderCategoryFallback(category: AmenityItemCategory | undefined, className: string) {
  switch (category) {
    case 'Bathroom':
      return <Bath className={className} strokeWidth={1.75} />;
    case 'Bedroom and laundry':
      return <BedDouble className={className} strokeWidth={1.75} />;
    case 'Entertainment':
      return <Gamepad2 className={className} strokeWidth={1.75} />;
    case 'Family':
      return <Baby className={className} strokeWidth={1.75} />;
    case 'Heating and cooling':
      return <Fan className={className} strokeWidth={1.75} />;
    case 'Home safety':
      return <ShieldAlert className={className} strokeWidth={1.75} />;
    case 'Internet and office':
      return <LampDesk className={className} strokeWidth={1.75} />;
    case 'Kitchen and dining':
      return <UtensilsCrossed className={className} strokeWidth={1.75} />;
    case 'Location features':
      return <Waves className={className} strokeWidth={1.75} />;
    case 'Outdoor':
      return <Trees className={className} strokeWidth={1.75} />;
    case 'Parking and facilities':
      return <ParkingCircle className={className} strokeWidth={1.75} />;
    case 'Services':
      return <Sparkles className={className} strokeWidth={1.75} />;
    default:
      return <KeyRound className={className} strokeWidth={1.75} />;
  }
}

export const AmenityIcon: React.FC<{ amenityId: string; className?: string }> = ({
  amenityId,
  className = 'w-6 h-6',
}) => {
  const Exact = EXACT_ICON_MAP[amenityId];
  if (Exact) return <Exact className={className} />;

  if (amenityId.includes('parking') || amenityId.includes('ev_charger')) {
    return <ParkingCircle className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('bike')) return <Bike className={className} strokeWidth={1.75} />;
  if (amenityId.includes('coffee') || amenityId.includes('kettle')) {
    return <Coffee className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('wine')) return <Wine className={className} strokeWidth={1.75} />;
  if (amenityId.includes('book')) return <BookOpen className={className} strokeWidth={1.75} />;
  if (amenityId.includes('sound') || amenityId.includes('record')) {
    return <Music className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('fire') || amenityId.includes('bbq')) {
    return <Flame className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('sun') || amenityId.includes('solar')) {
    return <Sun className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('safe') || amenityId.includes('gated')) {
    return <Lock className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('lift') || amenityId.includes('resort')) {
    return <Building2 className={className} strokeWidth={1.75} />;
  }
  if (amenityId.includes('sauna')) return <Dumbbell className={className} strokeWidth={1.75} />;
  if (amenityId.includes('car')) return <Car className={className} strokeWidth={1.75} />;

  const item = getAmenityById(amenityId);
  return renderCategoryFallback(item?.category, className);
};
