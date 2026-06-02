import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { CATEGORIES, RESTAURANTS } from '../data/mockData';
import RestodonteCard from '../components/RestodonteCard';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Restodontè</Text>
        <View style={styles.deliveryContainer}>
          <Text style={styles.deliveryText}>Entregar em: Rua das Flores, 123</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Categorias</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity key={item.id} style={styles.categoryCard}>
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Restaurantes em destaque</Text>
      
      {RESTAURANTS.map((item) => (
        <RestodonteCard 
          key={item.id} 
          restaurant={item} 
          onPress={() => console.log(`Abrir restaurante: ${item.name}`)} 
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    backgroundColor: '#FF7A00',
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  menuIcon: {
    fontSize: 24,
    color: '#FFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginTop: -30,
  },
  deliveryContainer: {
    marginTop: 15,
  },
  deliveryText: {
    color: '#FFF',
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 20,
    color: '#111',
  },
  categoriesContainer: {
    paddingLeft: 20,
    flexDirection: 'row',
  },
  categoryCard: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
    width: 90,
    elevation: 2,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
  restaurantCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  restaurantImage: {
    width: '100%',
    height: 160,
  },
  ratingBadge: {
    position: 'absolute',
    right: 15,
    top: 15,
    backgroundColor: '#FFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  restaurantInfo: {
    padding: 15,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  restaurantSub: {
    color: '#666',
    fontSize: 14,
    marginVertical: 2,
  },
  restaurantDetails: {
    color: '#999',
    fontSize: 12,
  },
});