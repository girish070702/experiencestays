import React, { useEffect, useId, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

const SvgIcon = Svg as unknown as React.ComponentType<any>;
const SvgPath = Path as unknown as React.ComponentType<any>;
const SvgRect = Rect as unknown as React.ComponentType<any>;
const SvgG = G as unknown as React.ComponentType<any>;
const SvgDefs = Defs as unknown as React.ComponentType<any>;
const SvgClipPath = ClipPath as unknown as React.ComponentType<any>;

const AnimatedSvgPath = Animated.createAnimatedComponent(SvgPath);
const AnimatedSvgG = Animated.createAnimatedComponent(SvgG);
const AnimatedSvgRect = Animated.createAnimatedComponent(SvgRect);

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
  lg: 150,
  xl: 200,
};

const ROOF_LENGTH = 475;

export const ExperienceStaysLoader: React.FC<ExperienceStaysLoaderProps> = ({
  size = 'md',
  fullScreen = false,
  text,
  light = false,
}) => {
  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size] || 110;
  const clipId = useId().replace(/:/g, '');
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
  const waveClipWidth = progress.interpolate({
    inputRange: [0, 0.48, 0.68, 0.91, 1],
    outputRange: [0, 0, 512, 512, 0],
  });

  const orangeColor = light ? '#FFFFFF' : '#A94708';
  const navyColor = light ? '#FFE4E6' : '#061F43';

  const content = (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <SvgIcon width={pixelSize} height={pixelSize} viewBox="0 0 512 512">
        <SvgDefs>
          <SvgClipPath id={`waveClip-${clipId}`}>
            <AnimatedSvgRect x={0} y={0} width={waveClipWidth} height={512} />
          </SvgClipPath>
        </SvgDefs>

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

        {/* Wave swept left-to-right via ClipPath */}
        <SvgPath
          d="M72 346 C137 294 195 300 257 323 C322 347 374 355 440 322 C401 366 350 382 293 369 C214 351 150 313 72 346Z"
          fill={navyColor}
          clipPath={`url(#waveClip-${clipId})`}
        />
      </SvgIcon>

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
