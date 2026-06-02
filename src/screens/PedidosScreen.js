import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

export default function PedidosScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Seção Em Andamento */}
      <Text style={styles.sectionTitle}>Em andamento</Text>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=100' }} style={styles.shopImage} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.shopName}>Burger House</Text>
            <Text style={styles.orderDate}>26 de mai., 14:30</Text>
          </View>
          <View style={styles.statusBadgeWarning}>
            <Text style={styles.statusTextWarning}>🕒 Em preparo</Text>
          </View>
        </View>
        <View style={styles.orderDetails}>
          <Text style={styles.itemText}>2x X-Bacon Especial</Text>
          <Text style={styles.itemText}>1x Batata Frita G</Text>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>R$ 67.80</Text>
        </View>
      </View>

      {/* Seção Pedidos Anteriores */}
      <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Pedidos anteriores</Text>
      
      {/* Pedido 1 Antigo */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=100' }} style={styles.shopImage} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.shopName}>Pizza Napolitana</Text>
            <Text style={styles.orderDate}>24 de mai., 19:45</Text>
          </View>
          <View style={styles.statusBadgeSuccess}>
            <Text style={styles.statusTextSuccess}>✓ Entregue</Text>
          </View>
        </View>
        <View style={styles.orderDetails}>
          <Text style={styles.itemText}>1x Pizza Margherita</Text>
          <Text style={styles.itemText}>1x Refrigerante 2L</Text>
        </View>
        <View style={styles.cardFooterRow}>
          <Text style={styles.totalPrice}>R$ 55.00</Text>
          <TouchableOpacity style={styles.reorderButton}>
            <Text style={styles.reorderButtonText}>Pedir novamente</Text>
          </TouchableOpacity>
        </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
},
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
},
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    paddingBottom: 12,
},
  shopImage: {
    width: 45,
    height: 45,
    borderRadius: 8,
},
  shopName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
},
  orderDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
},
  statusBadgeWarning: {
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
},
  statusTextWarning: {
    color: '#EA580C',
    fontSize: 12,
    fontWeight: '600',
},
  statusBadgeSuccess: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
},
  statusTextSuccess: {
    color: '#16A34A',
    fontSize: 12,
    fontWeight: '600',
},
  orderDetails: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
},
  itemText: {
    color: '#475569',
    fontSize: 14,
    marginVertical: 2,
},
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    alignItems: 'center',
},
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    alignItems: 'center',
},
  totalLabel: {
    color: '#64748B',
    fontSize: 14,
},
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
},
  reorderButton: {
    backgroundColor: '#FF7A00',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
},
  reorderButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
},
});