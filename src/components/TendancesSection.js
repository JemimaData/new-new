import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';
import ApiService from '../services/api';

const CATEGORIES = [
  { id: 'femmes', label: 'FEMMES' },
  { id: 'hommes', label: 'HOMMES' },
  { id: 'enfants', label: 'ENFANTS' },
  { id: 'mariage', label: 'Mariage', active: true },
  { id: 'accessoires', label: 'Accessoires' },
];

// Fallback mock data
const MOCK_PRODUCTS = [
  { id: 1, name: 'robe longue', price: 225, category: 'femmes', image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=300&q=80', isFavorite: false },
  { id: 2, name: 'pantalon ample', price: 125, category: 'hommes', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80', isFavorite: false },
  { id: 3, name: 'jacket en pagne', price: 125, category: 'hommes', image: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=300&q=80', isFavorite: false },
  { id: 4, name: 'jupe et habit', price: 125, category: 'femmes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&q=80', isFavorite: false },
  { id: 5, name: 'boubou', price: 135, category: 'hommes', image: 'https://images.unsplash.com/photo-1605460375648-278bcbd579a6?w=300&q=80', isFavorite: false },
  { id: 6, name: 'robe courte', price: 159, category: 'femmes', image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=300&q=80', isFavorite: false },
];

const ProductCard = ({ item, onToggleFavorite, onPress }) => {
  const [fav, setFav] = useState(item.isFavorite);

  const handleFav = async () => {
    try {
      setFav(!fav);
      await ApiService.toggleFavorite(item.id);
    } catch {
      setFav(fav); // revert on error
    }
    if (onToggleFavorite) onToggleFavorite(item.id);
  };

  return (
    <TouchableOpacity style={styles.productCard} onPress={() => onPress && onPress(item)} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <TouchableOpacity style={styles.favoriteBtn} onPress={handleFav}>
          <Text style={[styles.heartIcon, fav && styles.heartIconActive]}>
            {fav ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const TendancesSection = ({ onProductPress }) => {
  const [activeCategory, setActiveCategory] = useState('mariage');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async (category) => {
    setLoading(true);
    try {
      const data = await ApiService.getProducts(category);
      setProducts(data.products || MOCK_PRODUCTS);
    } catch {
      setProducts(MOCK_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(activeCategory);
  }, [activeCategory]);

  const renderProduct = ({ item }) => (
    <ProductCard
      item={item}
      onPress={onProductPress}
    />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Tendances</Text>
      </View>

      {/* Category filter pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.filterPill,
              activeCategory === cat.id && styles.filterPillActive,
            ]}
            onPress={() => setActiveCategory(cat.id)}
          >
            <Text
              style={[
                styles.filterLabel,
                activeCategory === cat.id && styles.filterLabelActive,
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product grid */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.primary} size="small" />
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={styles.row}
          scrollEnabled={false}
          contentContainerStyle={styles.gridContainer}
        />
      )}

      {/* See more button */}
      <TouchableOpacity style={styles.seeMoreBtn}>
        <Text style={styles.seeMoreText}>Voir plus</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingTop: 20,
    paddingBottom: 10,
  },
  header: {
    paddingHorizontal: SIZES.padding,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.3,
  },
  // Filter pills
  filterScroll: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: 12,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  filterPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterLabel: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.darkGray,
  },
  filterLabelActive: {
    color: COLORS.white,
  },
  // Product grid
  gridContainer: {
    paddingHorizontal: SIZES.padding,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productCard: {
    width: '31%',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    aspectRatio: 0.75,
    backgroundColor: COLORS.lightGray,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  heartIcon: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 16,
  },
  heartIconActive: {
    color: COLORS.primary,
  },
  productInfo: {
    marginTop: 6,
  },
  productName: {
    fontSize: SIZES.xs,
    color: COLORS.darkGray,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  productPrice: {
    fontSize: SIZES.sm,
    color: COLORS.dark,
    fontWeight: '700',
    marginTop: 2,
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  seeMoreBtn: {
    marginHorizontal: SIZES.padding,
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  seeMoreText: {
    fontSize: SIZES.sm,
    color: COLORS.darkGray,
    fontWeight: '600',
  },
});

export default TendancesSection;
