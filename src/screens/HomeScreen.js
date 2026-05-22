import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { COLORS } from '../constants/colors';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import SpecialEventSection from '../components/SpecialEventSection';
import TendancesSection from '../components/TendancesSection';
import ExplorerParTissu from '../components/ExplorerParTissu';
import Testimonials from '../components/Testimonials';
import WhyChooseSection from '../components/WhyChooseSection';
import TailorCTASection from '../components/TailorCTASection';
import Footer from '../components/Footer';

const HomeScreen = ({ navigation }) => {
  const handleSearch = (query) => {
    if (navigation) navigation.navigate('Search', { query });
  };

  const handleProductPress = (product) => {
    if (navigation) navigation.navigate('ProductDetail', { product });
  };

  const handleCardPress = (gender) => {
    if (navigation) navigation.navigate('Tailors', { gender });
  };

  const handleFabricSelect = (fabric) => {
    if (navigation && fabric) navigation.navigate('Products', { fabric: fabric.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Sticky Header */}
      <Header onSearch={handleSearch} />

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
      >
        <HeroSection />
        <SpecialEventSection
          onDiscoverPress={() => navigation?.navigate('SpecialEvent')}
          onCardPress={handleCardPress}
        />
        <TendancesSection onProductPress={handleProductPress} />
        <ExplorerParTissu onFabricSelect={handleFabricSelect} />
        <Testimonials />
        <WhyChooseSection />
        <TailorCTASection
          onLearnMore={() => navigation?.navigate('TailorInfo')}
        />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});

export default HomeScreen;
