
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet
} from 'react-native';

const merchants = [
  {
    icon: '🍜',
    name: 'Mie Ayam Pak Kumis',
    rating: '4.8',
    distance: '0.8 km',
  },
  {
    icon: '🍕',
    name: 'Pizza Corner',
    rating: '4.7',
    distance: '1.2 km',
  },
  {
    icon: '☕',
    name: 'Kopi Senja',
    rating: '4.9',
    distance: '0.5 km',
  },
  {
    icon: '🍔',
    name: 'Burger House',
    rating: '4.6',
    distance: '1.5 km',
  },
];

export default function MerchantSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Merchant Terdekat</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {merchants.map((item, index) => (
          <View style={styles.card} key={index}>
            <View style={styles.image}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.info}>
              ⭐ {item.rating}  •  {item.distance}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingLeft: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    marginRight: 16,
  },
  card: {
    width: 155,
    backgroundColor: '#fff',
    marginRight: 12,
    borderRadius: 12,
    padding: 10,
    elevation: 3,
  },
  image: {
    height: 95,
    backgroundColor: '#e8f8f5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 45,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  info: {
    fontSize: 11,
    color: '#777',
    marginTop: 6,
  },
});
