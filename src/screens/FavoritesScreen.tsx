import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { TrackRow } from '../components/TrackRow';

export function FavoritesScreen() {
  const favorites = ['Bohemian Rhapsody', 'Hotel California', 'Yesterday', 'Imagine', 'Hallelujah', 'Wonderwall'];

  return (
    <View style={styles.container}>
      <ScrollView>
        {favorites.map((track, index) => (
          <TrackRow key={index} name={track} />
        ))}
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
});
