import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function PerfilScreen({ navigation }) {
  const menuConta = [
    { title: 'Meus dados', icon: '👤' },
    { title: 'Endereços', icon: '📍' },
    { title: 'Formas de pagamento', icon: '💳' },
  ];

  const menuConfig = [
    { title: 'Configurações', icon: '⚙️' },
    { title: 'Ajuda e suporte', icon: '❓' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header do Perfil com Gradiente Fake */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 32, color: '#FFF' }}>👤</Text>
        </View>
        <Text style={styles.userName}>João Silva</Text>
        <Text style={styles.userEmail}>joao@email.com</Text>

        {/* Badges de Estatísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>27</Text>
            <Text style={styles.statLabel}>Pedidos</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Avaliação</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>R$ 850</Text>
            <Text style={styles.statLabel}>Gasto total</Text>
          </View>
        </View>
      </View>

      {/* Seção Conta */}
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <Text style={styles.sectionTitle}>Conta</Text>
        <View style={styles.menuGroup}>
          {menuConta.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuText}>{item.title}</Text>
              <Text style={styles.arrow}>❯</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Seção Configurações */}
        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Configurações</Text>
        <View style={styles.menuGroup}>
          {menuConfig.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuText}>{item.title}</Text>
              <Text style={styles.arrow}>❯</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botão Sair */}
        <TouchableOpacity style={[styles.menuGroup, { marginTop: 20 }]} onPress={() => navigation.navigate('Login')}>
          <View style={styles.menuItem}>
            <Text style={styles.menuIcon}>🚪</Text>
            <Text style={[styles.menuText, { color: 'red', fontWeight: 'bold' }]}>Sair</Text>
            <Text style={[styles.arrow, { color: 'red' }]}>❯</Text>
          </View>
        </TouchableOpacity>

        {/* Footer da versão */}
        <Text style={styles.versionText}>Restodontè v1.0.0</Text>
        <Text style={styles.loveText}>Feito com ❤️ para você</Text>
      </View>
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
    paddingTop: 50,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
},
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
},
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
},
  userEmail: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.8,
    marginTop: 2,
},
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 25,
},
  statBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
},
  statNumber: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
},
  statLabel: {
    color: '#FFF',
    fontSize: 12,
    opacity: 0.9,
    marginTop: 2,
},
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
},
  menuGroup: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
},
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 0.5,
    borderColor: '#F1F5F9',
},
  menuIcon: {
    fontSize: 18,
    marginRight: 15,
},
  menuText: {
    flex: 1,
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
},
  arrow: {
    color: '#94A3B8',
    fontSize: 12,
},
  versionText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 30,
},
  loveText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 30,
    marginTop: 2,
},
});