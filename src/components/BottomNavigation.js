
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

const menus = [
  { icon: '🏠', name: 'Home' },
  { icon: '📋', name: 'Activity' },
  { icon: '💬', name: 'Inbox' },
  { icon: '👤', name: 'Account' },
];

export default function BottomNavigation() {
  return (
    <View style={styles.container}>
      {menus.map((item, index) => (
        <View style={styles.menu} key={index}>
          <Text style={styles.icon}>{item.icon}</Text>
          <Text
            style={[
              styles.label,
              index === 0 && styles.activeLabel
            ]}
          >
            {item.name}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    elevation: 10,
  },
  menu: {
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  activeLabel: {
    color: '#00b894',
    fontWeight: 'bold',
  },
});
