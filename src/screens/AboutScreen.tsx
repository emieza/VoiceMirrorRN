import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

export function AboutScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>🎤</Text>
        <Text style={styles.appName}>VoiceMirror</Text>
        <Text style={styles.version}>Version 1.0</Text>
        <Text style={styles.description}>
          VoiceMirror is a karaoke and voice recording app that lets you sing
          along with your favorite tracks. Record your voice, mix it with
          instrumentals, and share your performances.
        </Text>
        <Text style={styles.credits}>
          Developed with ❤️{'\n\n'}
          Libraries used:{'\n'}
          • React Native{'\n'}
          • Expo{'\n'}
          • React Navigation{'\n'}
          • react-native-svg
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  content: {
    alignItems: 'center',
    paddingTop: 40,
  },
  logo: {
    fontSize: 64,
    marginBottom: 16,
  },
  appName: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  version: {
    color: colors.whiteTransparent,
    fontSize: 14,
    marginBottom: 24,
  },
  description: {
    color: colors.whiteTransparent,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  credits: {
    color: colors.whiteTransparent,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
