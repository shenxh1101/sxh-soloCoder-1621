import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import ActivityCard from '@/components/ActivityCard';
import { useActivityStore } from '@/store/activityStore';
import { ActivityStatus } from '@/types';

type FilterType = 'all' | ActivityStatus;

const filterOptions: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'upcoming', label: '即将出发' },
  { key: 'ongoing', label: '进行中' },
  { key: 'ended', label: '已结束' }
];

const HomePage: React.FC = () => {
  const { activities, setActivities } = useActivityStore();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  useDidShow(() => {
    console.log('[HomePage] Page shown');
  });

  usePullDownRefresh(() => {
    console.log('[HomePage] Pull down refresh');
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const filteredActivities = useMemo(() => {
    if (activeFilter === 'all') {
      return activities;
    }
    return activities.filter(act => act.status === activeFilter);
  }, [activities, activeFilter]);

  const handleCreateActivity = () => {
    Taro.navigateTo({
      url: '/pages/create-activity/index'
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>露营活动</Text>
        <Text className={styles.subtitle}>发现精彩活动，开启户外之旅</Text>
      </View>

      <ScrollView className={styles.filterBar} scrollX>
        {filterOptions.map(option => (
          <View
            key={option.key}
            className={classnames(styles.filterItem, activeFilter === option.key && styles.active)}
            onClick={() => setActiveFilter(option.key)}
          >
            {option.label}
          </View>
        ))}
      </ScrollView>

      <ScrollView className={styles.listContainer} scrollY>
        {filteredActivities.length > 0 ? (
          filteredActivities.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        ) : (
          <View className={styles.emptyState}>
            <Text style={{ fontSize: '80rpx' }}>🏕️</Text>
            <Text className={styles.emptyText}>暂无相关活动</Text>
          </View>
        )}
      </ScrollView>

      <View className={styles.fab} onClick={handleCreateActivity}>
        <Text className={styles.fabIcon}>+</Text>
      </View>
    </View>
  );
};

export default HomePage;
