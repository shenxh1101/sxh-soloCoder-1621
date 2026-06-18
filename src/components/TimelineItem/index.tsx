import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { TimelineItem as TimelineItemType } from '@/types';

interface TimelineItemProps {
  item: TimelineItemType;
  isLast?: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLast = false }) => {
  const iconMap: Record<string, string> = {
    info: '📌',
    checkin: '✅',
    equipment: '🎒',
    journal: '📝'
  };

  return (
    <View className={classnames(styles.item, isLast && styles.last)}>
      <View className={styles.left}>
        <View className={styles.dot}>
          <Text className={styles.icon}>{iconMap[item.type] || '📌'}</Text>
        </View>
        {!isLast && <View className={styles.line} />}
      </View>
      
      <View className={styles.right}>
        <View className={styles.header}>
          <Text className={styles.time}>{item.time}</Text>
          <Text className={styles.title}>{item.title}</Text>
        </View>
        <Text className={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

export default TimelineItem;
