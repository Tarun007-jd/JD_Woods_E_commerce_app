import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../constants/Theme';

const RatingStars = ({ rating, size = 14, showEmpty = true, color = COLORS.star }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <View style={styles.container}>
      {[...Array(fullStars)].map((_, i) => (
        <Icon key={`full-${i}`} name="star" size={size} color={color} />
      ))}
      {hasHalf && <Icon name="star-half" size={size} color={color} />}
      {showEmpty && [...Array(emptyStars)].map((_, i) => (
        <Icon key={`empty-${i}`} name="star-border" size={size} color={COLORS.textMuted} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default RatingStars;
