import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { View, Text, StyleSheet, Image, TouchableOpacity, Platform } from 'react-native';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <View style={styles.avatarPlaceholder}>
          <Text style={{ fontSize: 24, color: '#FFF' }}>👤</Text>
        </View>
        <Text style={styles.userName}>João Silva</Text>
        <Text style={styles.userEmail}>joao@email.com</Text>
      </View>
      
      <View style={styles.drawerItems}>
        <TouchableOpacity style={styles.drawerItem}><Text>Configurações</Text></TouchableOpacity>
        <TouchableOpacity style={styles.drawerItem}><Text>eus Endereços</Text></TouchableOpacity>
        <TouchableOpacity style={styles.drawerItem}><Text>Formas de Pagamento</Text></TouchableOpacity>
        <TouchableOpacity style={styles.drawerItem}><Text>Ajuda / Suporte</Text></TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => props.navigation.navigate('Login')}
      >
        <Text style={{ color: 'red', fontWeight: 'bold' }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ 
        headerShown: false,
        drawerType: Platform.OS === 'web' ? 'front' : 'slide',
        drawerPosition: 'left',
        swipeEdgeWidth: Platform.OS === 'web' ? 150 : 100,
        overlayColor: 'rgba(0,0,0,0.5)',
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  drawerHeader: {
    backgroundColor: '#FF7A00',
    padding: 20,
    paddingTop: 50,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  userEmail: {
    color: '#FFF',
    fontSize: 14,
    opacity: 0.8
  },
  drawerItems: {
    padding: 20,
    flex: 1,
  },
  drawerItem: {
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderColor: '#EEE',
  },
  logoutButton: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#EEE',
  },
});