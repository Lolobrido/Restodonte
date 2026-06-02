import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function RestodonteCard({ restaurant, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />

      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>⭐ {restaurant.rating.toFixed(1)}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.category}>{restaurant.category}</Text>
        <View style={styles.detailsRow}>
          <Text style={styles.detailsText}>🕒 {restaurant.time}</Text>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.detailsText}>💲 {restaurant.deliveryPrice}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    // Sombra para dar o efeito de card elevado do Figma
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 150,
  },
  ratingBadge: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    elevation: 2,
  },
  ratingText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#1E293B',
  },
  infoContainer: {
    padding: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  category: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 2,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  detailsText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  bullet: {
    color: '#94A3B8',
    marginHorizontal: 6,
  },
});