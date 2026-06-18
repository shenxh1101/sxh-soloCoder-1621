import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: 'small' | 'medium' | 'large';
  showValue?: boolean;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  maxRating = 5,
  size = 'medium',
  showValue = false,
  interactive = false,
  onChange
}) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 1; i <= maxRating; i++) {
    let starType = 'empty';
    if (i <= fullStars) {
      starType = 'full';
    } else if (i === fullStars + 1 && hasHalfStar) {
      starType = 'half';
    }

    stars.push(
      <View
        key={i}
        className={classnames(styles.star, styles[size], styles[starType], interactive && styles.interactive)}
        onClick={() => {
          if (interactive && onChange) {
            onChange(i);
          }
        }}
      >
        ★
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <View className={styles.stars}>
        {stars}
      </View>
      {showValue && (
        <Text className={classnames(styles.value, styles[size])}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};

export default RatingStars;
