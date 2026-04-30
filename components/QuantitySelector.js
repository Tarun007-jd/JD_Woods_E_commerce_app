import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, GLASS } from '../constants/Theme';

const QuantitySelector = ({ quantity, onIncrease, onDecrease, compact = false }) => {
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <TouchableOpacity
        style={[styles.button, compact && styles.buttonCompact]}
        onPress={onDecrease}
        activeOpacity={0.7}
      >
        <Icon name="remove" size={compact ? 16 : 18} color={COLORS.text} />
      </TouchableOpacity>
      <Text style={[styles.quantity, compact && styles.quantityCompact]}>{quantity}</Text>
      <TouchableOpacity
        style={[styles.button, styles.buttonAdd, compact && styles.buttonCompact]}
        onPress={onIncrease}
        activeOpacity={0.7}
      >
        <Icon name="add" size={compact ? 16 : 18} color={COLORS.background} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    ...GLASS.button,
    paddingHorizontal: 4,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  compact: {
    paddingHorizontal: 2,
    paddingVertical: 2,
  },
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.glass,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonCompact: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  buttonAdd: {
    backgroundColor: COLORS.accent,
  },
  quantity: {
    fontSize: SIZES.fontBase,
    fontWeight: '700',
    color: COLORS.text,
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },
  quantityCompact: {
    marginHorizontal: 10,
    fontSize: SIZES.fontMd,
  },
});

export default QuantitySelector;
