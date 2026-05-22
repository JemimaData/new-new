import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const Header = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState(null);

  const handleSearch = () => {
    if (onSearch) onSearch(searchQuery);
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Top utility bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <TouchableOpacity>
            <Text style={styles.topBarLink}>FAQ</Text>
          </TouchableOpacity>
          <Text style={styles.topBarSeparator}>|</Text>
          <TouchableOpacity>
            <Text style={styles.topBarLink}>À propos de nous</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.topBarBtn}>
            <Text style={styles.topBarLink}>Connexion</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.inscriptionBtn}>
            <Text style={styles.inscriptionText}>S'inscrire</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main navigation */}
      <View style={styles.mainNav}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>AWU</Text>
          <Text style={styles.logoTextBold}>TCHE</Text>
        </View>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search here"
            placeholderTextColor={COLORS.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchIcon} onPress={handleSearch}>
            <Text style={styles.searchIconText}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category navigation */}
      <View style={styles.categoryNav}>
        <ScrollableNavItem
          label="Tous les catégories"
          hasDropdown
          isActive={activeNav === 'categories'}
          onPress={() => setActiveNav(activeNav === 'categories' ? null : 'categories')}
        />
        <ScrollableNavItem
          label="Couturiers"
          isActive={activeNav === 'couturiers'}
          onPress={() => setActiveNav('couturiers')}
        />
        <ScrollableNavItem
          label="Votre styliste"
          isActive={activeNav === 'styliste'}
          onPress={() => setActiveNav('styliste')}
        />
        <ScrollableNavItem
          label="Accessoires"
          isActive={activeNav === 'accessoires'}
          onPress={() => setActiveNav('accessoires')}
        />
      </View>
    </View>
  );
};

const ScrollableNavItem = ({ label, hasDropdown, isActive, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
      {label}
      {hasDropdown ? ' ▾' : ''}
    </Text>
    {isActive && <View style={styles.navIndicator} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 100,
  },
  // Top utility bar
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.offWhite,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topBarLink: {
    fontSize: SIZES.xs,
    color: COLORS.darkGray,
    fontWeight: '400',
  },
  topBarSeparator: {
    color: COLORS.gray,
    fontSize: SIZES.xs,
  },
  topBarBtn: {
    paddingHorizontal: 4,
  },
  inscriptionBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  inscriptionText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    fontWeight: '600',
  },
  // Main nav
  mainNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 10,
    gap: 12,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '300',
    color: COLORS.dark,
    letterSpacing: 1,
  },
  logoTextBold: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 36,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.sm,
    color: COLORS.dark,
    padding: 0,
  },
  searchIcon: {
    padding: 2,
  },
  searchIconText: {
    fontSize: 14,
  },
  // Category nav
  categoryNav: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    overflowX: 'scroll',
  },
  navItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    position: 'relative',
  },
  navLabel: {
    fontSize: SIZES.sm,
    color: COLORS.darkGray,
    fontWeight: '500',
    whiteSpace: 'nowrap',
  },
  navLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  navIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 12,
    right: 12,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});

export default Header;
