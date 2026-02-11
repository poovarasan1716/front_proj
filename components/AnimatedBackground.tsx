import React, { useEffect, useRef, useMemo } from 'react';
import { View, StyleSheet, Animated, Dimensions, Platform } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function AnimatedBackground({ children }: { children: React.ReactNode }) {
  const { theme, themeName, transitionAnim } = useTheme();
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseLoop.start();

    let scanLoop: Animated.CompositeAnimation | null = null;
    if (themeName === 'hacker') {
      scanLoop = Animated.loop(
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        })
      );
      scanLoop.start();
    }

    return () => {
      pulseLoop.stop();
      scanLoop?.stop();
    };
  }, [themeName, pulseAnim, scanLineAnim]);

  const glowOpacity = useMemo(() => pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.15, 0.4],
  }), [pulseAnim]);

  const scanLineTranslate = useMemo(() => scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-SCREEN_HEIGHT, SCREEN_HEIGHT],
  }), [scanLineAnim]);

  const isWeb = Platform.OS === 'web';
  const maxWidth = isWeb ? 600 : SCREEN_WIDTH;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={[
          theme.background,
          themeName === 'deadpool' ? 'rgba(139, 0, 0, 0.15)' : 'rgba(0, 255, 65, 0.08)',
          theme.background,
        ]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <Animated.View
        style={[
          styles.glowOrb,
          {
            backgroundColor: theme.glow,
            opacity: glowOpacity,
          },
        ]}
      />

      {themeName === 'hacker' && (
        <Animated.View
          style={[
            styles.scanLine,
            {
              backgroundColor: theme.primary,
              transform: [{ translateY: scanLineTranslate }],
            },
          ]}
        />
      )}

      <Animated.View style={[styles.contentWrapper, { opacity: transitionAnim }]}>
        <View style={[styles.innerContent, isWeb && { maxWidth, alignSelf: 'center' as const }]}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  contentWrapper: {
    flex: 1,
  },
  innerContent: {
    flex: 1,
    width: '100%',
  },
  glowOrb: {
    position: 'absolute',
    top: '10%',
    left: '50%',
    marginLeft: -150,
    width: 300,
    height: 300,
    borderRadius: 150,
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.2,
  },
});
