import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

interface MicButtonProps {
  onPress: () => void;
  isRecording: boolean;
}

export function MicButton({ onPress, isRecording }: MicButtonProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.outerRing}>
        <View style={styles.innerRing}>
          <Text style={styles.micIcon}>🎤</Text>
          <Text style={styles.label}>
            {isRecording ? 'Recording...' : 'Sing!...'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 14,
    borderColor: colors.oliveDark,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.grayDark,
  },
  innerRing: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 5,
    borderColor: '#8B4513',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micIcon: {
    fontSize: 48,
  },
  label: {
    color: colors.white,
    fontSize: 16,
    marginTop: 4,
  },
});
