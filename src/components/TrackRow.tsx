import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

interface TrackRowProps {
  name: string;
  isPlaying?: boolean;
  isFavorite?: boolean;
  onPlay?: () => void;
  onFavorite?: () => void;
}

export function TrackRow({ name, isPlaying, isFavorite, onPlay, onFavorite }: TrackRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.trackBar}>
        <View style={styles.trackProgress} />
      </View>
      <TouchableOpacity style={styles.playBtn} onPress={onPlay}>
        <Text style={styles.btnText}>{isPlaying ? '⏸' : '▶'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.heartBtn} onPress={onFavorite}>
        <Text style={[styles.btnText, !isFavorite && styles.btnTextInactive]}>
          {isFavorite ? '♥' : '♡'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    height: 48,
  },
  trackBar: {
    flex: 1,
    height: '100%',
    backgroundColor: colors.trackBarBg,
    borderRadius: 4,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  trackProgress: {
    height: 4,
    backgroundColor: colors.trackBarProgress,
    borderRadius: 2,
  },
  playBtn: {
    width: 48,
    height: 48,
    backgroundColor: colors.orange,
    borderRadius: 4,
    marginLeft: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBtn: {
    width: 48,
    height: 48,
    backgroundColor: colors.orange,
    borderRadius: 4,
    marginLeft: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: colors.white,
    fontSize: 18,
  },
  btnTextInactive: {
    opacity: 0.5,
  },
});
