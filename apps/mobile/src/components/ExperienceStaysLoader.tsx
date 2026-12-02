import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, Text, View } from 'react-native';
import Svg, { G, Path, Rect } from 'react-native-svg';

const SvgIcon = Svg as unknown as React.ComponentType<any>;
const SvgPath = Path as unknown as React.ComponentType<any>;
const SvgRect = Rect as unknown as React.ComponentType<any>;
const SvgG = G as unknown as React.ComponentType<any>;

const AnimatedSvgPath = Animated.createAnimatedComponent(SvgPath);
const AnimatedSvgG = Animated.createAnimatedComponent(SvgG);

export interface ExperienceStaysLoaderProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  fullScreen?: boolean;
  text?: string;
  light?: boolean;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number> = {
  xs: 28,
  sm: 64,
  md: 110,
  lg: 170,
  xl: 220,
};

const ROOF_LENGTH = 475;

export const ExperienceStaysLoader: React.FC<ExperienceStaysLoaderProps> = ({
  size = 'md',
  fullScreen = false,
  text,
  light = false,
}) => {
  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size] || 110;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 3800,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress]);

  // Web @keyframes esRoofDraw: 0-3% -> 1, 43-91% -> 0, 100% -> 1
  const roofDashOffset = progress.interpolate({
    inputRange: [0, 0.03, 0.43, 0.91, 1],
    outputRange: [ROOF_LENGTH, ROOF_LENGTH, 0, 0, ROOF_LENGTH],
  });

  // Web @keyframes esChimneyIn: 0-27% -> 0, 42-91% -> 1, 100% -> 0
  const chimneyOpacity = progress.interpolate({
    inputRange: [0, 0.27, 0.42, 0.91, 1],
    outputRange: [0, 0, 1, 1, 0],
  });

  // Web @keyframes esWindowsIn: 0-37% -> 0 (.84), 49-91% -> 1 (1), 100% -> 0 (.84)
  const windowsOpacity = progress.interpolate({
    inputRange: [0, 0.37, 0.49, 0.91, 1],
    outputRange: [0, 0, 1, 1, 0],
  });

  const windowsScale = progress.interpolate({
    inputRange: [0, 0.37, 0.49, 0.91, 1],
    outputRange: [0.84, 0.84, 1, 1, 0.84],
  });

  // Web @keyframes esWaveDraw: 0-48% -> inset(0 100% 0 0), 68-91% -> inset(0 0 0 0), 100% -> inset(0 100% 0 0)
  const waveRevealWidth = progress.interpolate({
    inputRange: [0, 0.48, 0.68, 0.91, 1],
    outputRange: [0, 0, pixelSize, pixelSize, 0],
  });

  const orangeColor = light ? '#FFFFFF' : '#A94708';
  const navyColor = light ? '#FFE4E6' : '#061F43';

  if (Platform.OS === 'web') {
    const webContent = (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <style>{`
          @keyframes esMobRoof { 0%, 3% { stroke-dashoffset: 1; } 43%, 91% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
          @keyframes esMobChimney { 0%, 27% { opacity: 0; } 42%, 91% { opacity: 1; } 100% { opacity: 0; } }
          @keyframes esMobWindows { 0%, 37% { opacity: 0; transform: scale(.84); } 49%, 91% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(.84); } }
          @keyframes esMobWave { 0%, 48% { clip-path: inset(0 100% 0 0); } 68%, 91% { clip-path: inset(0 0 0 0); } 100% { clip-path: inset(0 100% 0 0); } }
        `}</style>
        <svg
          width={pixelSize}
          height={pixelSize}
          viewBox="0 0 512 512"
          role="img"
          aria-label="Experience Stays loading"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <path
            d="M354 216 V186 Q354 177 364 177 H378 Q388 177 388 186 V243 Z"
            fill={orangeColor}
            style={{ opacity: 0, animation: 'esMobChimney 3.8s ease-out infinite' }}
          />
          <path
            pathLength={1}
            d="M96 304 L96 276 Q96 267 103 261 L244 145 Q256 135 268 145 L416 265 Q422 270 422 279 L422 298"
            fill="none"
            stroke={orangeColor}
            strokeWidth={23}
            strokeLinecap="butt"
            strokeLinejoin="round"
            strokeDasharray="1"
            strokeDashoffset={1}
            style={{ animation: 'esMobRoof 3.8s cubic-bezier(.42, 0, .22, 1) infinite' }}
          />
          <g
            fill={orangeColor}
            style={{
              opacity: 0,
              transformBox: 'fill-box',
              transformOrigin: 'center',
              animation: 'esMobWindows 3.8s cubic-bezier(.2, .8, .2, 1) infinite',
            }}
          >
            <rect x={214} y={218} width={37} height={37} rx={9} />
            <rect x={262} y={218} width={37} height={37} rx={9} />
            <rect x={214} y={266} width={37} height={37} rx={9} />
            <rect x={262} y={266} width={37} height={37} rx={9} />
          </g>
          <path
            d="M72 346 C137 294 195 300 257 323 C322 347 374 355 440 322 C401 366 350 382 293 369 C214 351 150 313 72 346Z"
            fill={navyColor}
            style={{ clipPath: 'inset(0 100% 0 0)', animation: 'esMobWave 3.8s cubic-bezier(.35, 0, .2, 1) infinite' }}
          />
        </svg>
        {text ? (
          <Text style={{ marginTop: 10, fontSize: 13, fontWeight: '500', color: '#737373' }}>
            {text}
          </Text>
        ) : null}
      </View>
    );

    if (fullScreen) {
      return (
        <View style={{ flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          {webContent}
        </View>
      );
    }
    return webContent;
  }

  const content = (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: pixelSize, height: pixelSize, position: 'relative' }}>
        <SvgIcon width={pixelSize} height={pixelSize} viewBox="0 0 512 512">
          {/* Chimney behind roof */}
          <AnimatedSvgPath
            d="M354 216 V186 Q354 177 364 177 H378 Q388 177 388 186 V243 Z"
            fill={orangeColor}
            opacity={chimneyOpacity}
          />

          {/* House roof and side walls */}
          <AnimatedSvgPath
            d="M96 304 L96 276 Q96 267 103 261 L244 145 Q256 135 268 145 L416 265 Q422 270 422 279 L422 298"
            fill="none"
            stroke={orangeColor}
            strokeWidth={23}
            strokeLinecap="butt"
            strokeLinejoin="round"
            strokeDasharray={`${ROOF_LENGTH}`}
            strokeDashoffset={roofDashOffset}
          />

          {/* Four solid window panes (scaled from center 256.5, 260.5) */}
          <AnimatedSvgG
            fill={orangeColor}
            opacity={windowsOpacity}
            originX={256.5}
            originY={260.5}
            scale={windowsScale}
          >
            <SvgRect x={214} y={218} width={37} height={37} rx={9} />
            <SvgRect x={262} y={218} width={37} height={37} rx={9} />
            <SvgRect x={214} y={266} width={37} height={37} rx={9} />
            <SvgRect x={262} y={266} width={37} height={37} rx={9} />
          </AnimatedSvgG>
        </SvgIcon>

        {/* Wave swept left-to-right via Animated.View overflow clip (ClipPath with AnimatedRect fails on RN native) */}
        <Animated.View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: waveRevealWidth,
            height: pixelSize,
            overflow: 'hidden',
          }}
        >
          <SvgIcon width={pixelSize} height={pixelSize} viewBox="0 0 512 512">
            <SvgPath
              d="M72 346 C137 294 195 300 257 323 C322 347 374 355 440 322 C401 366 350 382 293 369 C214 351 150 313 72 346Z"
              fill={navyColor}
            />
          </SvgIcon>
        </Animated.View>
      </View>

      {text ? (
        <Text
          style={{
            marginTop: 10,
            fontSize: 13,
            fontWeight: '500',
            color: '#737373',
          }}
        >
          {text}
        </Text>
      ) : null}
    </View>
  );

  if (fullScreen) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        {content}
      </View>
    );
  }

  return content;
};

export default ExperienceStaysLoader;
