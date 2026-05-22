import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const { width } = Dimensions.get('window');

const TESTIMONIALS = [
  {
    id: 1,
    quote: 'Je trouve toujours le bon couturier pour mes tenues.',
    body: 'Depuis j\'utilise AWU TCHE plus de soucis, je j\'ai trouvé ici perfectionnement ma tenue comme je l\'ai imaginé et dans les délais et ça c\'a pas de prix',
    author: 'Nonvignon Jemima',
  },
  {
    id: 2,
    quote: 'Une plateforme magnifique pour la mode africaine !',
    body: 'J\'ai trouvé le couturier parfait pour mon mariage grâce à AWU TCHE. Le résultat était au-delà de mes espérances. Je recommande vivement !',
    author: 'Aminata Diallo',
  },
  {
    id: 3,
    quote: 'Service exceptionnel et couturiers de qualité.',
    body: 'AWU TCHE m\'a permis de trouver un couturier qui comprend parfaitement mon style. Les tenues sont toujours parfaites et livrées dans les délais.',
    author: 'Kofi Mensah',
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const cardWidth = width - SIZES.padding * 2;

  const handleScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / cardWidth);
    setActiveIndex(idx);
  };

  return (
    <View style={styles.container}>
      {/* Section label */}
      <Text style={styles.sectionLabel}>Ce qu'on dis de nous</Text>

      {/* Testimonial cards */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={cardWidth + 12}
        contentContainerStyle={styles.scrollContent}
      >
        {TESTIMONIALS.map((t) => (
          <View key={t.id} style={[styles.card, { width: cardWidth }]}>
            {/* Large quote mark */}
            <Text style={styles.quoteDecor}>"</Text>

            <Text style={styles.quoteMain}>{t.quote}</Text>
            <Text style={styles.quoteBody}>{t.body}</Text>

            <View style={styles.authorRow}>
              <View style={styles.authorAvatar}>
                <Text style={styles.authorInitial}>{t.author[0]}</Text>
              </View>
              <Text style={styles.authorName}>{t.author}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Dots pagination */}
      <View style={styles.pagination}>
        {TESTIMONIALS.map((_, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              scrollRef.current?.scrollTo({
                x: idx * (cardWidth + 12),
                animated: true,
              });
              setActiveIndex(idx);
            }}
          >
            <View style={[styles.dot, activeIndex === idx && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    paddingTop: 20,
    paddingBottom: 24,
  },
  sectionLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: SIZES.sm,
    fontWeight: '500',
    paddingHorizontal: SIZES.padding,
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  scrollContent: {
    paddingHorizontal: SIZES.padding,
    gap: 12,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: SIZES.radiusLg,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
  },
  quoteDecor: {
    fontSize: 60,
    color: 'rgba(255,255,255,0.25)',
    lineHeight: 50,
    fontWeight: '900',
    marginBottom: -10,
  },
  quoteMain: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 28,
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  quoteBody: {
    fontSize: SIZES.sm,
    color: 'rgba(255,255,255,0.80)',
    lineHeight: 20,
    marginBottom: 16,
    fontWeight: '400',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorInitial: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: SIZES.md,
  },
  authorName: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    fontWeight: '700',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    backgroundColor: COLORS.white,
    width: 20,
  },
});

export default Testimonials;
