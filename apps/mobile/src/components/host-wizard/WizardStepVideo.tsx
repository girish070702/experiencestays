import React, { useEffect, useRef } from 'react';
import { Platform, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const NativeVideoView = VideoView as unknown as React.ComponentType<any>;

type StepVideoPhase = 1 | 2 | 3;

const VIDEO_SOURCES: Record<StepVideoPhase, number> = {
  1: require('../../../assets/animations/step-1-animation.mp4'),
  2: require('../../../assets/animations/step-2-animation.mp4'),
  3: require('../../../assets/animations/step-3-animation.mp4'),
};

interface WizardStepVideoProps {
  phase: StepVideoPhase;
  onReady?: () => void;
}

const NativeStepVideo: React.FC<{ source: number; onReady?: () => void }> = ({ source, onReady }) => {
  const readyCalledRef = useRef(false);
  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
    p.muted = true;
    p.play();
  });

  const notifyReady = () => {
    if (readyCalledRef.current) return;
    readyCalledRef.current = true;
    setTimeout(() => {
      onReady?.();
    }, 150);
  };

  useEffect(() => {
    readyCalledRef.current = false;
    const sub = player.addListener('statusChange', ({ status }) => {
      if (status === 'readyToPlay') {
        notifyReady();
      }
    });
    player.currentTime = 0;
    player.play();
    return () => sub.remove();
  }, [player, source]);

  return (
    <NativeVideoView
      player={player}
      style={{ width: '100%', height: 240, backgroundColor: '#FFFFFF' }}
      contentFit="contain"
      surfaceType="textureView"
      useExoPlayerShutter={false}
      nativeControls={false}
      onFirstFrameRender={notifyReady}
    />
  );
};

export const WizardStepVideo: React.FC<WizardStepVideoProps> = ({ phase, onReady }) => {
  const source = VIDEO_SOURCES[phase];
  const webReadyCalledRef = useRef(false);

  useEffect(() => {
    webReadyCalledRef.current = false;
  }, [phase]);

  const handleWebReady = () => {
    if (webReadyCalledRef.current) return;
    webReadyCalledRef.current = true;
    onReady?.();
  };

  if (Platform.OS === 'web') {
    const uri = typeof source === 'string' ? source : (source as { uri?: string })?.uri || String(source);
    return (
      <View style={{ marginTop: 56, height: 240, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
        <video
          key={phase}
          src={uri}
          autoPlay
          muted
          playsInline
          onLoadedData={handleWebReady}
          onPlaying={handleWebReady}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            pointerEvents: 'none',
            backgroundColor: '#FFFFFF',
          }}
        />
      </View>
    );
  }

  return (
    <View style={{ marginTop: 56, height: 240, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
      <NativeStepVideo source={source} onReady={onReady} />
    </View>
  );
};
