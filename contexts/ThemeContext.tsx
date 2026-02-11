import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback, useRef, useEffect } from 'react';
import { Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEADPOOL_THEME, HACKER_THEME, ThemeType, ThemeName } from '@/constants/themes';

const THEME_STORAGE_KEY = 'app_theme';

export const [ThemeProvider, useTheme] = createContextHook(() => {
  const [themeName, setThemeName] = useState<ThemeName>('deadpool');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionAnim = useRef(new Animated.Value(1)).current;
  const glitchAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadSavedTheme();
  }, []);

  const loadSavedTheme = async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'hacker' || saved === 'deadpool') {
        setThemeName(saved);
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    }
  };

  const theme: ThemeType = themeName === 'deadpool' ? DEADPOOL_THEME : HACKER_THEME;

  const toggleTheme = useCallback(() => {
    setIsTransitioning(true);
    
    Animated.sequence([
      Animated.timing(glitchAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(transitionAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      const newTheme = themeName === 'deadpool' ? 'hacker' : 'deadpool';
      setThemeName(newTheme);
      AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
      
      Animated.sequence([
        Animated.timing(transitionAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(glitchAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsTransitioning(false);
      });
    });
  }, [themeName, transitionAnim, glitchAnim]);

  return {
    theme,
    themeName,
    toggleTheme,
    isTransitioning,
    transitionAnim,
    glitchAnim,
  };
});
