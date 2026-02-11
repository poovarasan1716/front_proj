import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated, Image, Dimensions, Platform } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const FALLBACK_HERO = 'https://placehold.co/800x520/1a1a1a/ffffff?text=Hero';

export default function HeroSection() {
  const { theme, themeName, transitionAnim, isTransitioning } = useTheme();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const glitchAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [heroUri, setHeroUri] = useState(theme.heroImage);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 3500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 3500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [slideAnim, rotateAnim]);

  useEffect(() => {
    if (isTransitioning) {
      Animated.sequence([
        Animated.timing(glitchAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(glitchAnim, {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(glitchAnim, {
          toValue: 1,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(glitchAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isTransitioning, glitchAnim]);

  const floatTranslate = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -15],
  });

  const glitchTranslate = glitchAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 8],
  });

  const subtleRotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-2deg', '2deg'],
  });

  useEffect(() => {
    setHeroUri(theme.heroImage);
  }, [theme.heroImage]);

  const isWeb = Platform.OS === 'web';
  const imageWidth = isWeb ? Math.min(dimensions.width * 0.5, 350) : dimensions.width * 0.75;

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.glowCircle,
          {
            backgroundColor: theme.glow,
            opacity: fadeAnim,
          },
        ]}
      />

      <Animated.View
        style={[
          styles.imageContainer,
          { width: imageWidth, height: imageWidth * 0.65 },
          {
            opacity: transitionAnim,
            transform: [
              { translateY: floatTranslate },
              { translateX: glitchTranslate },
              { rotate: subtleRotate },
              { scale: scaleAnim },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={['transparent', theme.background]}
          style={styles.imageOverlay}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
        <View style={[styles.imageBorder, { borderColor: theme.primary }]} />
        <Image
          source={{ uri: heroUri }}
          style={styles.heroImage}
          resizeMode="cover"
          onError={() => setHeroUri(FALLBACK_HERO)}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.titleContainer,
          {
            opacity: transitionAnim,
            transform: [{ translateX: glitchTranslate }, { scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.titleWrapper}>
          <Text style={[styles.title, { color: theme.text }]}>
            {themeName === 'deadpool' ? 'DEADPOOL' : 'HACKER'}
          </Text>
          <View style={[styles.titleUnderline, { backgroundColor: theme.primary }]} />
        </View>
        <Text style={[styles.subtitle, { color: theme.primary }]}>
          {themeName === 'deadpool' ? 'Maximum Effort' : 'Access Granted'}
        </Text>
        <Text style={[styles.tagline, { color: theme.textSecondary }]}>
          {themeName === 'deadpool'
            ? 'The merc with a mouth, now in your pocket'
            : 'Encrypted. Secure. Unstoppable.'}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    top: 0,
  },
  imageContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 28,
  },
  imageBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    borderWidth: 2,
    zIndex: 2,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
    zIndex: 1,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  titleContainer: {
    alignItems: 'center',
  },
  titleWrapper: {
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '900' as const,
    letterSpacing: 6,
  },
  titleUnderline: {
    height: 4,
    width: 80,
    borderRadius: 2,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    letterSpacing: 3,
    marginTop: 16,
    textTransform: 'uppercase' as const,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '400' as const,
    marginTop: 12,
    textAlign: 'center' as const,
    paddingHorizontal: 20,
  },
});
