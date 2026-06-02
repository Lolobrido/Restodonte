import React from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { CATEGORIES } from '../data/mockData';

export default function BuscarScreen() {
  const popularSearches = ['Pizza', 'Hambúrguer', 'Sushi', 'Açaí', 'Sobremesas', 'Bebidas'];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.mainTitle}>Buscar</Text>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Buscar restaurantes ou pratos..." 
          placeholderTextColor="#999"
        />
      </View>

      <Text style={styles.sectionTitle}>Categorias</Text>
      <View style={styles.gridContainer}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity key={item.id} style={styles.gridCard}>
            <Text style={styles.gridIcon}>{item.icon}</Text>
            <Text style={styles.gridName}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Buscas populares</Text>
      <View style={styles.tagsContainer}>
        {popularSearches.map((search, index) => (
          <TouchableOpacity key={index} style={styles.tag}>
            <Text style={styles.tagText}>{search}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 20,
    paddingTop: 40,
},
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
},
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 25,
},
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
},
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
},
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
},
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
},
  gridCard: {
    backgroundColor: '#FFF',
    width: '31%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
},
  gridIcon: {
    fontSize: 32,
    marginBottom: 8
},
  gridName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
},
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
},
  tag: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    marginBottom: 10,
},
  tagText: {
    color: '#334155',
    fontWeight: '500',
},
});