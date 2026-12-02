import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Text, View } from 'react-native';

interface ShowcaseProperty {
  id: string;
  title: string;
  location: string;
  host: string;
  price: string;
  rating: string;
  image: string;
}

const SHOWCASE_PROPERTIES: ShowcaseProperty[] = [
  {
    id: 'prop-1',
    title: 'Lake Pichola Luxury Villa',
    location: 'Udaipur, Rajasthan',
    host: 'Hosted by Priya • Superhost',
    price: '₹24,500 / night',
    rating: '4.98',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-2',
    title: 'The Glass Courtyard Haveli',
    location: 'Jaipur, Rajasthan',
    host: 'Hosted by Vikram • Superhost',
    price: '₹19,000 / night',
    rating: '4.96',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-3',
    title: 'Whispering Pines Alpine Chalet',
    location: 'Manali, Himachal Pradesh',
    host: 'Hosted by Aakash • Superhost',
    price: '₹16,500 / night',
    rating: '4.95',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-4',
    title: 'Oceanfront Sunset Sanctuary',
    location: 'Candolim, Goa',
    host: 'Hosted by Maria • Superhost',
    price: '₹28,000 / night',
    rating: '4.99',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-5',
    title: 'Colonial Tea Estate Bungalow',
    location: 'Munnar, Kerala',
    host: 'Hosted by George • Superhost',
    price: '₹18,200 / night',
    rating: '4.97',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
];

type AnimationState =
  | 'CARD_VIEW'
  | 'EXPANDING'
  | 'SHOWCASE_EXPANDED'
  | 'COLLAPSING'
  | 'TRANSITION_NEXT';

export const BecomeAHostHeroShowcase: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState<AnimationState>('CARD_VIEW');
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let timeoutMs = 1500;
    switch (animState) {
      case 'CARD_VIEW':
        timeoutMs = 1500;
        timerRef.current = setTimeout(() => setAnimState('EXPANDING'), timeoutMs);
        break;
      case 'EXPANDING':
        timeoutMs = 1000;
        timerRef.current = setTimeout(() => setAnimState('SHOWCASE_EXPANDED'), timeoutMs);
        break;
      case 'SHOWCASE_EXPANDED':
        timeoutMs = 2000;
        timerRef.current = setTimeout(() => setAnimState('COLLAPSING'), timeoutMs);
        break;
      case 'COLLAPSING':
        timeoutMs = 900;
        timerRef.current = setTimeout(() => setAnimState('TRANSITION_NEXT'), timeoutMs);
        break;
      case 'TRANSITION_NEXT':
        timeoutMs = 600;
        Animated.timing(fadeAnim, {
          toValue: 0.35,
          duration: 300,
          useNativeDriver: true,
        }).start();
        timerRef.current = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PROPERTIES.length);
          setAnimState('CARD_VIEW');
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 350,
            useNativeDriver: true,
          }).start();
        }, timeoutMs);
        break;
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [animState, fadeAnim]);

  const currentProperty = SHOWCASE_PROPERTIES[currentIndex] || SHOWCASE_PROPERTIES[0];
  const isExpanded = animState === 'EXPANDING' || animState === 'SHOWCASE_EXPANDED';

  return (
    <View
      style={{
        marginTop: 24,
        borderRadius: 24,
        backgroundColor: '#EFE7FA',
        padding: isExpanded ? 12 : 18,
        height: 400,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E9DDFB',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Animated.View
        style={{
          opacity: fadeAnim,
          width: isExpanded ? '98%' : '92%',
          height: isExpanded ? '92%' : undefined,
          backgroundColor: isExpanded ? 'transparent' : '#FFFFFF',
          borderRadius: 24,
          padding: isExpanded ? 0 : 14,
          borderWidth: isExpanded ? 0 : 1,
          borderColor: '#EDE9FE',
          shadowColor: '#1E0A3C',
          shadowOpacity: isExpanded ? 0.18 : 0.1,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
          elevation: 5,
        }}
      >
        <View
          style={{
            width: '100%',
            height: isExpanded ? '100%' : 210,
            borderRadius: isExpanded ? 22 : 16,
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#E5E7EB',
          }}
        >
          <Image
            source={{ uri: currentProperty.image }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />

          {isExpanded && (
            <View
              style={{
                position: 'absolute',
                bottom: 14,
                left: 14,
                right: 14,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <View
                style={{
                  backgroundColor: 'rgba(17, 24, 39, 0.72)',
                  paddingHorizontal: 14,
                  paddingVertical: 7,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.2)',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>
                  {currentProperty.location}
                </Text>
              </View>

              <View
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.94)',
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                  borderRadius: 999,
                }}
              >
                <Text style={{ color: '#171717', fontSize: 12, fontWeight: '700' }}>
                  {currentProperty.price}
                </Text>
              </View>
            </View>
          )}
        </View>

        {!isExpanded && (
          <View style={{ paddingTop: 12, paddingHorizontal: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <Text numberOfLines={1} style={{ flex: 1, fontSize: 15, fontWeight: '700', color: '#171717' }}>
                {currentProperty.title}
              </Text>
              <View style={{ backgroundColor: '#F5F5F5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: '#262626' }}>
                  ★ {currentProperty.rating}
                </Text>
              </View>
            </View>

            <Text numberOfLines={1} style={{ fontSize: 12, color: '#737373', fontWeight: '500', marginTop: 3 }}>
              {currentProperty.host}
            </Text>

            <View
              style={{
                marginTop: 10,
                paddingTop: 10,
                borderTopWidth: 1,
                borderTopColor: '#F3F4F6',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ fontSize: 12, color: '#A3A3A3', fontWeight: '500' }}>
                {currentProperty.location}
              </Text>
              <Text style={{ fontSize: 13, fontWeight: '700', color: '#E11D48' }}>
                {currentProperty.price}
              </Text>
            </View>
          </View>
        )}
      </Animated.View>

      {/* Bottom Pagination Dots */}
      <View
        style={{
          position: 'absolute',
          bottom: 10,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
        }}
      >
        {SHOWCASE_PROPERTIES.map((_, idx) => (
          <View
            key={idx}
            style={{
              height: 6,
              width: idx === currentIndex ? 20 : 6,
              borderRadius: 3,
              backgroundColor: idx === currentIndex ? '#F43F5E' : 'rgba(115, 115, 115, 0.35)',
            }}
          />
        ))}
      </View>
    </View>
  );
};
