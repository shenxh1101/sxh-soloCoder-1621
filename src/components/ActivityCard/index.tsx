import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { Activity, ACTIVITY_STATUS_NAMES } from '@/types';
import { formatDate } from '@/utils/date';
import LevelBadge from '@/components/LevelBadge';

interface ActivityCardProps {
  activity: Activity;
  onClick?: () => void;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/activity-detail/index?id=${activity.id}`
      });
    }
  };

  const statusClass = classnames({
    [styles.statusUpcoming]: activity.status === 'upcoming',
    [styles.statusOngoing]: activity.status === 'ongoing',
    [styles.statusEnded]: activity.status === 'ended'
  });

  return (
    <View className={styles.card} onClick={handleClick}>
      <Image
        className={styles.cover}
        src={activity.coverImage}
        mode="aspectFill"
      />
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.title}>{activity.title}</Text>
          <View className={classnames(styles.status, statusClass)}>
            {ACTIVITY_STATUS_NAMES[activity.status]}
          </View>
        </View>

        <View className={styles.infoRow}>
          <Text className={styles.infoText}>📍 {activity.destination}</Text>
        </View>

        <View className={styles.infoRow}>
          <Text className={styles.infoText}>
            📅 {formatDate(activity.startDate)} - {formatDate(activity.endDate)}
          </Text>
        </View>

        <View className={styles.infoRow}>
          <Text className={styles.infoText}>☀️ {activity.weather}</Text>
        </View>

        <View className={styles.footer}>
          <View className={styles.leaderInfo}>
            <Image
              className={styles.leaderAvatar}
              src={activity.leader.avatar}
              mode="aspectFill"
            />
            <Text className={styles.leaderName}>{activity.leader.name}</Text>
            <LevelBadge level={activity.leader.level} size="small" />
          </View>
          <View className={styles.participants}>
            <Text className={styles.participantsText}>
              {activity.currentParticipants}/{activity.maxParticipants}人
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ActivityCard;
