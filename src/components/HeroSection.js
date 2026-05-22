import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const { width } = Dimensions.get('window');
const HERO_HEIGHT = 280;

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);

  const slides = [
    {
      id: 1,
      mainImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      sideImages: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300&q=80',
      ],
      title: 'Des tenues qui\nvous ressemble\nvraiment',
      subtitle: 'Trouvez l\'inspiration\nmais aussi votre futur\ncouturier',
    },
    {
      id: 2,
      mainImage: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&q=80',
      sideImages: [
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80',
        'https://images.unsplash.com/photo-1544441892-794166f1e3be?w=300&q=80',
      ],
      title: 'La mode africaine\nà votre portée',
      subtitle: 'Des tenues élégantes\ncréées par les meilleurs\ncouturiers',
    },
  ];

  const handleScroll = (e) => {
    const slide = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveSlide(slide);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            {/* Main large image with text overlay */}
            <View style={styles.mainImageContainer}>
              <Image
                source={{ uri: slide.mainImage }}
                style={styles.mainImage}
                resizeMode="cover"
              />
              {/* Dark gradient overlay */}
              <View style={styles.overlay} />

              {/* Text overlay */}
              <View style={styles.textOverlay}>
                <Text style={styles.heroTitle}>{slide.title}</Text>
                <Text style={styles.heroSubtitle}>{slide.subtitle}</Text>
              </View>

              {/* Arrow button */}
              <TouchableOpacity style={styles.arrowButton}>
                <Text style={styles.arrowText}>↗</Text>
              </TouchableOpacity>
            </View>

            {/* Side images */}
            <View style={styles.sideImages}>
              {slide.sideImages.map((img, idx) => (
                <View key={idx} style={styles.sideImageContainer}>
                  <Image
                    source={{ uri: img }}
                    style={styles.sideImage}
                    resizeMode="cover"
                  />
                  {idx === 1 && (
                    <TouchableOpacity style={styles.sideArrow}>
                      <Text style={styles.sideArrowText}>↗</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {slides.map((_, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              scrollRef.current?.scrollTo({ x: idx * width, animated: true });
              setActiveSlide(idx);
            }}
          >
            <View style={[styles.dot, activeSlide === idx && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.dark,
  },
  slide: {
    width: width,
    flexDirection: 'row',
    height: HERO_HEIGHT,
  },
  mainImageContainer: {
    flex: 2,
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  textOverlay: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 8,
  },
  heroTitle: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 28,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: SIZES.xs,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 18,
    fontWeight: '300',
  },
  arrowButton: {
    position: 'absolute',
    bottom: 16,
    right: 12,
    backgroundColor: COLORS.white,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.dark,
  },
  // Side images
  sideImages: {
    flex: 1,
    flexDirection: 'column',
    gap: 2,
  },
  sideImageContainer: {
    flex: 1,
    position: 'relative',
  },
  sideImage: {
    width: '100%',
    height: '100%',
  },
  sideArrow: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideArrowText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.dark,
  },
  // Pagination
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 6,
    backgroundColor: COLORS.dark,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    backgroundColor: COLORS.white,
    width: 18,
  },
});

export default HeroSection;
