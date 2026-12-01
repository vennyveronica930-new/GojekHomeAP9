
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet
} from 'react-native';

const promos = [
  {
    icon: '🍔',
    title: 'Diskon Go-Food!',
    subtitle: 'Nikmati makanan favoritmu',
    color: '#00b894',
  },
  {
    icon: '🏍️',
    title: 'Promo Go-Ride!',
    subtitle: 'Perjalanan lebih hemat',
    color: '#0984e3',
  },
  {
    icon: '🎁',
    title: 'Promo Spesial!',
    subtitle: 'Banyak hadiah menarik',
    color: '#e17055',
  },
];

export default function PromoBanner() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Promo Menarik</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {promos.map((item, index) => (
          <View
            key={index}
            style={[
              styles.banner,
              { backgroundColor: item.color }
            ]}
          >
            <Text style={styles.icon}>{item.icon}</Text>

            <View style={styles.textContainer}>
              <Text style={styles.bannerTitle}>
                {item.title}
              </Text>
              <Text style={styles.subtitle}>
                {item.subtitle}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingLeft: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    marginRight: 16,
  },
  banner: {
    width: 280,
    height: 130,
    borderRadius: 12,
    marginRight: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 42,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 12,
    color: '#fff',
    marginTop: 5,
  },
});
