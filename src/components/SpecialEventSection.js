import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const SpecialEventSection = ({ onDiscoverPress, onCardPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Left text column */}
        <View style={styles.textColumn}>
          <Text style={styles.title}>
            <Text style={styles.titleRed}>UN</Text>
            {'\n'}
            <Text style={styles.titleRed}>événement</Text>
            {'\n'}
            <Text style={styles.titleRed}>Spécail ?</Text>
          </Text>
          <Text style={styles.subtitle}>
            Dis nous tout, nous trouvons pour la tenue idéale et le meilleur couturier proche de vous pour le réaliser.
          </Text>
          <TouchableOpacity
            style={styles.discoverBtn}
            onPress={onDiscoverPress}
            activeOpacity={0.85}
          >
            <Text style={styles.discoverBtnText}>Découvrir</Text>
          </TouchableOpacity>
        </View>

        {/* Right cards column */}
        <View style={styles.cardsColumn}>
          {/* Card: Tenue Femme */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => onCardPress && onCardPress('femme')}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80' }}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.cardOverlay} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Trouvez un couturier{'\n'}tenue femme</Text>
              <View style={styles.cardArrow}>
                <Text style={styles.cardArrowText}>↗</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Card: Tenue Homme */}
          <TouchableOpacity
            style={styles.card}
            onPress={() => onCardPress && onCardPress('homme')}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' }}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.cardOverlay} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Trouvez un couturier{'\n'}tenue homme</Text>
              <View style={styles.cardArrow}>
                <Text style={styles.cardArrowText}>↗</Text>
              </View>
            </View>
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  // Text column
  textColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    marginBottom: 12,
  },
  titleRed: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.primary,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: SIZES.xs,
    color: COLORS.subtitleColor || COLORS.darkGray,
    lineHeight: 18,
    marginBottom: 16,
  },
  discoverBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  discoverBtnText: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  // Cards column
  cardsColumn: {
    flex: 1.1,
    gap: 8,
  },
  card: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    height: 110,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.40)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: SIZES.xs,
    color: COLORS.white,
    fontWeight: '700',
    lineHeight: 16,
    flex: 1,
  },
  cardArrow: {
    backgroundColor: COLORS.white,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  cardArrowText: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.dark,
  },
});

export default SpecialEventSection;
