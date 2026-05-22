import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const { width } = Dimensions.get('window');

const TailorCTASection = ({ onLearnMore }) => {
  return (
    <View style={styles.container}>
      {/* Section label */}
      <Text style={styles.sectionLabel}>
        Vous êtes couturier(ères) ou acteur de la mode ?
      </Text>

      {/* Main CTA card */}
      <View style={styles.card}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
        </View>

        {/* Text content */}
        <View style={styles.textContent}>
          <Text style={styles.ctaTitle}>
            Découvrez comment{'\n'}
            <Text style={styles.ctaTitleRed}>AWU TCHE</Text>
            {' '}peut vous{'\n'}aider.
          </Text>
          <Text style={styles.ctaBody}>
            Maybe you don't need to buy new clothes to have nice, cool, fresh looking outfit everyday. Maybe what you need is to combine your clothes collections. Mix and match is the key.
          </Text>
          <TouchableOpacity
            style={styles.learnMoreBtn}
            onPress={onLearnMore}
            activeOpacity={0.85}
          >
            <Text style={styles.learnMoreText}>En savoir plus</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  sectionLabel: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  card: {
    borderRadius: SIZES.radiusLg,
    overflow: 'hidden',
    backgroundColor: COLORS.lightGray,
  },
  imageContainer: {
    height: 200,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  textContent: {
    padding: 20,
    backgroundColor: COLORS.white,
  },
  ctaTitle: {
    fontSize: SIZES.xxl,
    fontWeight: '900',
    color: COLORS.dark,
    lineHeight: 34,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  ctaTitleRed: {
    color: COLORS.primary,
  },
  ctaBody: {
    fontSize: SIZES.sm,
    color: COLORS.gray,
    lineHeight: 20,
    marginBottom: 20,
    fontWeight: '400',
  },
  learnMoreBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  learnMoreText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default TailorCTASection;
