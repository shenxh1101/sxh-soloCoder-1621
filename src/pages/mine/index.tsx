import React from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useUserStore } from '@/store/userStore';
import { LEVEL_NAMES } from '@/types';
import { levelConfig } from '@/data/user';

const MinePage: React.FC = () => {
  const { user, unreadCount, getLevelProgress } = useUserStore();
  const levelProgress = getLevelProgress();

  const menuGroups = [
    {
      title: '我的活动',
      items: [
        { icon: '📋', text: '我发起的活动', path: '' },
        { icon: '✅', text: '我参与的活动', path: '' },
        { icon: '⭐', text: '我收藏的活动', path: '' },
      ]
    },
    {
      title: '数据与权益',
      items: [
        { icon: '🏆', text: '领队等级', path: '/pages/leader-level/index', badge: '' },
        { icon: '📊', text: '月度报告', path: '/pages/monthly-report/index' },
        { icon: '🎒', text: '装备租赁', path: '' },
      ]
    },
    {
      title: '其他',
      items: [
        { icon: '⚙️', text: '设置', path: '' },
        { icon: '💬', text: '意见反馈', path: '' },
        { icon: 'ℹ️', text: '关于我们', path: '' },
      ]
    }
  ];

  const handleMenuClick = (path: string) => {
    if (path) {
      Taro.navigateTo({ url: path });
    } else {
      Taro.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    }
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <Image
            className={styles.avatar}
            src={user.avatar}
            mode="aspectFill"
          />
          <View className={styles.userDetail}>
            <Text className={styles.userName}>{user.name}</Text>
            <View className={styles.levelRow}>
              <View className={styles.levelBadge}>
                {LEVEL_NAMES[user.level]}领队
              </View>
              <View className={styles.levelProgress}>
                <View
                  className={styles.levelProgressFill}
                  style={{ width: `${levelProgress}%` }}
                />
              </View>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.statsCard}>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{user.activityCount}</Text>
          <Text className={styles.statLabel}>活动次数</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{user.rating.toFixed(1)}</Text>
          <Text className={styles.statLabel}>综合评分</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{levelConfig[user.level].discount}%</Text>
          <Text className={styles.statLabel}>装备折扣</Text>
        </View>
      </View>

      {menuGroups.map((group, gIndex) => (
        <View key={gIndex} className={styles.menuSection}>
          <Text className={styles.sectionTitle}>{group.title}</Text>
          <View className={styles.menuList}>
            {group.items.map((item, iIndex) => (
              <View
                key={iIndex}
                className={styles.menuItem}
                onClick={() => handleMenuClick(item.path)}
              >
                <View className={styles.menuIcon}>{item.icon}</View>
                <Text className={styles.menuText}>{item.text}</Text>
                {item.badge && <View className={styles.menuBadge}>{item.badge}</View>}
                <Text className={styles.menuArrow}>›</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default MinePage;
