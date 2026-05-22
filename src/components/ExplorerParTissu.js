import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';

const FABRICS = [
  { id: 'wax', label: 'Wax hollandais', color: '#E8192C' },
  { id: 'bogolan', label: 'Bogolan', color: '#8B6914' },
  { id: 'bazin', label: 'Bazin riche', color: '#1565C0' },
  { id: 'kente', label: 'Kente', color: '#F9A825' },
  { id: 'indigo', label: 'Indigo africain', color: '#283593' },
  { id: 'soie', label: 'Soie', color: '#9C27B0' },
  { id: 'coton', label: 'Coton', color: '#E8192C' },
  { id: 'satin', label: 'Satin', color: '#00897B' },
  { id: 'dentelle', label: 'Dentelle', color: '#F06292' },
];

const ExplorerParTissu = ({ onFabricSelect }) => {
  const [selectedFabric, setSelectedFabric] = useState(null);

  const handleSelect = (fabric) => {
    const next = selectedFabric?.id === fabric.id ? null : fabric;
    setSelectedFabric(next);
    if (onFabricSelect) onFabricSelect(next);
  };

  // Split fabrics into two rows
  const row1 = FABRICS.slice(0, 4);
  const row2 = FABRICS.slice(4);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Left title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Explorer</Text>
          <Text style={styles.titleBold}>par tissu</Text>
        </View>

        {/* Right fabric pills */}
        <View style={styles.pillsContainer}>
          {/* Row 1 */}
          <View style={styles.pillRow}>
            {row1.map((fabric) => (
              <FabricPill
                key={fabric.id}
                fabric={fabric}
                selected={selectedFabric?.id === fabric.id}
                onPress={() => handleSelect(fabric)}
              />
            ))}
          </View>
          {/* Row 2 */}
          <View style={styles.pillRow}>
            {row2.map((fabric) => (
              <FabricPill
                key={fabric.id}
                fabric={fabric}
                selected={selectedFabric?.id === fabric.id}
                onPress={() => handleSelect(fabric)}
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

const FabricPill = ({ fabric, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.pill, selected && styles.pillSelected]}
    onPress={onPress}
    activeOpacity={0.75}
  >
    <View style={[styles.colorDot, { backgroundColor: fabric.color }]} />
    <Text style={[styles.pillLabel, selected && styles.pillLabelSelected]}>
      {fabric.label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  titleContainer: {
    width: 90,
    justifyContent: 'center',
    paddingTop: 4,
  },
  title: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.dark,
    lineHeight: 26,
  },
  titleBold: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.dark,
    lineHeight: 26,
  },
  pillsContainer: {
    flex: 1,
    gap: 8,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: 5,
  },
  pillSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFF5F5',
  },
  colorDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  pillLabel: {
    fontSize: SIZES.xs - 1,
    color: COLORS.darkGray,
    fontWeight: '500',
  },
  pillLabelSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});

export default ExplorerParTissu;
