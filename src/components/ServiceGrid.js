
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

const services = [
  { icon: '🏍️', name: 'Go-Ride' },
  { icon: '🍔', name: 'Go-Food' },
  { icon: '📦', name: 'Go-Send' },
  { icon: '🎮', name: 'Go-Play' },
];

export default function ServiceGrid() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Layanan Kami</Text>

      <View style={styles.grid}>
        {services.map((item, index) => (
          <View style={styles.card} key={index}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
});
