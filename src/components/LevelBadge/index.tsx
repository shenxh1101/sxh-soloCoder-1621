import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { LeaderLevel, LEVEL_NAMES } from '@/types';

interface LevelBadgeProps {
  level: LeaderLevel;
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

const LevelBadge: React.FC<LevelBadgeProps> = ({ 
  level, 
  size = 'small',
  showText = true 
}) => {
  const badgeClass = classnames(styles.badge, styles[level], styles[size]);

  return (
    <View className={badgeClass}>
      {showText && (
        <Text className={styles.text}>{LEVEL_NAMES[level]}</Text>
      )}
    </View>
  );
};

export default LevelBadge;
