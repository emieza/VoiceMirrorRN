import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface VuMeterProps {
  level: number;
}

const SEGMENT_COUNT = 12;

export function VuMeter({ level }: VuMeterProps) {
  const activeSegments = Math.round(level * SEGMENT_COUNT);

  return (
    <View style={styles.container}>
      {Array.from({ length: SEGMENT_COUNT }, (_, i) => {
        const index = SEGMENT_COUNT - 1 - i;
        const isActive = index < activeSegments;
        const isCurrent = index === activeSegments - 1;
        return (
          <View
            key={i}
            style={[
              styles.segment,
              isActive && styles.segmentActive,
              isCurrent && styles.segmentCurrent,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  segment: {
    width: '100%',
    height: 14,
    backgroundColor: colors.grayDark,
    borderRadius: 2,
  },
  segmentActive: {
    backgroundColor: colors.olive,
  },
  segmentCurrent: {
    borderWidth: 1.5,
    borderColor: colors.orange,
  },
});
