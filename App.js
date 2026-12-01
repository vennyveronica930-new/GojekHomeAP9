
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar
} from 'react-native';

import Header from './src/components/Header';
import ServiceGrid from './src/components/ServiceGrid';
import PromoBanner from './src/components/PromoBanner';
import MerchantSection from './src/components/MerchantSection';
import BottomNavigation from './src/components/BottomNavigation';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#00b894"
        barStyle="light-content"
      />

      <Header />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ServiceGrid />
        <PromoBanner />
        <MerchantSection />
      </ScrollView>

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f8',
  },
  content: {
    flex: 1,
  },
});
