import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import ThemeToggle from './ThemeToggle';
import { LogOut, Shield, Code2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface NavHeaderProps {
  showAuthButtons?: boolean;
  onLoginPress?: () => void;
  onSignupPress?: () => void;
}

export default function NavHeader({
  showAuthButtons = true,
  onLoginPress,
  onSignupPress,
}: NavHeaderProps) {
  const { theme, themeName, transitionAnim } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const isWeb = Platform.OS === 'web';

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    logout();
  };

  return (
    <View style={[styles.container, { borderBottomColor: theme.surfaceLight }]}>
      <Animated.View style={[styles.logoContainer, { opacity: transitionAnim }]}>
        <View style={[styles.logoIcon, { backgroundColor: theme.surface, borderColor: theme.primary }]}>
          {themeName === 'deadpool' ? (
            <Shield color={theme.primary} size={20} />
          ) : (
            <Code2 color={theme.primary} size={20} />
          )}
        </View>
        <View>
          <Text style={[styles.logoText, { color: theme.text }]}>
            {themeName === 'deadpool' ? 'DEADPOOL' : 'HACKER'}
          </Text>
          <Text style={[styles.logoSubtext, { color: theme.primary }]}>
            {themeName === 'deadpool' ? 'CHAT' : 'TERMINAL'}
          </Text>
        </View>
      </Animated.View>

      <View style={styles.navLinks}>
        {showAuthButtons && !isAuthenticated && (
          <>
            <TouchableOpacity 
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onLoginPress?.();
              }} 
              style={[styles.navButton, { borderColor: theme.surfaceLight }]}
            >
              <Text style={[styles.navText, { color: theme.textSecondary }]}>
                Login
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onSignupPress?.();
              }}
              style={[styles.signupButton, { backgroundColor: theme.primary }]}
            >
              <Text style={[styles.signupText, { color: theme.buttonText }]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </>
        )}
        {isAuthenticated && (
          <TouchableOpacity 
            onPress={handleLogout} 
            style={[styles.logoutButton, { backgroundColor: theme.surface, borderColor: theme.surfaceLight }]}
          >
            <LogOut color={theme.primary} size={18} />
            {isWeb && (
              <Text style={[styles.logoutText, { color: theme.textSecondary }]}>Logout</Text>
            )}
          </TouchableOpacity>
        )}
        <ThemeToggle />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 14,
    fontWeight: '800' as const,
    letterSpacing: 2,
  },
  logoSubtext: {
    fontSize: 10,
    fontWeight: '600' as const,
    letterSpacing: 1,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  navText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
  signupButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  signupText: {
    fontSize: 13,
    fontWeight: '700' as const,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
});
