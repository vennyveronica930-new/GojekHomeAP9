
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>

      <View style={styles.leftSection}>
        <Text style={styles.greeting}>
          Selamat Pagi, Pengguna!
        </Text>

        <Text style={styles.location}>
          📍 Jakarta Pusat
        </Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>👤</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#00b894',
    padding: 16,
    paddingTop: 25,
  },

  leftSection: {
    flexDirection: 'column',
  },

  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },

  location: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 23,
  },
});
