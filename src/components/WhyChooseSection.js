import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const FEATURES = [
  {
    id: 1,
    icon: '♥',
    iconBg: '#111111',
    title: 'La tenue idéale pour chaque occasion',
    description:
      'Vous aimez les tenues élégantes, uniques et qu\'on ne voit pas partout ? Alors vous allez adorer tCHe ! Vous êtes au meilleur endroit pour être sapé(e) avec style',
  },
  {
    id: 2,
    icon: '📞',
    iconBg: '#111111',
    title: 'Le couturier compétent pour chaque tenue',
    description:
      'La bonne tenue, c\'est bien... mais après ? Nous déterchons le meilleur couturier pour la réaliser pour vous, tout en respectant votre budget et les délais.',
  },
  {
    id: 3,
    icon: '↻',
    iconBg: '#111111',
    title: 'AWU TCHE la plateforme de la mode Africaine',
    description:
      'Refund is a such bad experience and we don\'t want that thing happen to you. But when it\'s happen we will make sure you will through smooth and friendly process.',
  },
];

const WhyChooseSection = () => {
  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.sectionTitle}>
        Pourquoi choisir{'\n'}
        <Text style={styles.sectionTitleRed}>Awu Tche ?</Text>
      </Text>

      {/* Features row */}
      <View style={styles.featuresRow}>
        {FEATURES.map((feature) => (
          <View key={feature.id} style={styles.featureCard}>
            {/* Icon */}
            <View style={[styles.iconCircle, { backgroundColor: feature.iconBg }]}>
              <Text style={styles.iconText}>{feature.icon}</Text>
            </View>

            {/* Title */}
            <Text style={styles.featureTitle}>{feature.title}</Text>

            {/* Description */}
            <Text style={styles.featureDesc}>{feature.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: 32,
    paddingHorizontal: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: SIZES.xxl,
    fontWeight: '800',
    color: COLORS.dark,
    lineHeight: 36,
    marginBottom: 28,
    letterSpacing: -0.5,
  },
  sectionTitleRed: {
    color: COLORS.primary,
  },
  featuresRow: {
    flexDirection: 'row',
    gap: 12,
  },
  featureCard: {
    flex: 1,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 18,
    color: COLORS.white,
  },
  featureTitle: {
    fontSize: SIZES.sm,
    fontWeight: '800',
    color: COLORS.dark,
    lineHeight: 18,
    marginBottom: 8,
  },
  featureDesc: {
    fontSize: SIZES.xs - 1,
    color: COLORS.gray,
    lineHeight: 16,
    fontWeight: '400',
  },
});

export default WhyChooseSection;
