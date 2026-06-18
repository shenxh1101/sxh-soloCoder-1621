import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useUserStore } from '@/store/userStore';
import { LeaderLevel, LEVEL_NAMES } from '@/types';
import { levelConfig } from '@/data/user';

const levelOrder: LeaderLevel[] = ['bronze', 'silver', 'gold', 'platinum', 'diamond'];

const levelIcons: Record<LeaderLevel, string> = {
  bronze: '🥉',
  silver: '🥈',
  gold: '🥇',
  platinum: '💎',
  diamond: '💠'
};

const LeaderLevelPage: React.FC = () => {
  const { user, getLevelProgress } = useUserStore();
  const levelProgress = getLevelProgress();

  const currentLevelIndex = levelOrder.indexOf(user.level);
  const nextLevel = currentLevelIndex < levelOrder.length - 1 
    ? levelOrder[currentLevelIndex + 1] 
    : null;

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <Text className={styles.levelIcon}>{levelIcons[user.level]}</Text>
        <Text className={styles.levelName}>{LEVEL_NAMES[user.level]}领队</Text>
        <Text className={styles.levelDesc}>已参与 {user.activityCount} 次活动</Text>
      </View>

      <View className={styles.progressCard}>
        <View className={styles.progressRow}>
          <Text className={styles.progressLabel}>升级进度</Text>
          <Text className={styles.progressPercent}>{levelProgress}%</Text>
        </View>
        <View className={styles.progressBar}>
          <View
            className={styles.progressFill}
            style={{ width: `${levelProgress}%` }}
          />
        </View>
        <Text className={styles.progressTip}>
          {nextLevel 
            ? `距离 ${LEVEL_NAMES[nextLevel]} 还需 ${levelConfig[nextLevel].minCount - user.activityCount} 次活动`
            : '您已达到最高等级！'
          }
        </Text>
      </View>

      <View className={styles.levelsSection}>
        <Text className={styles.sectionTitle}>等级体系</Text>
        <View className={styles.levelsList}>
          {levelOrder.map((level, index) => {
            const config = levelConfig[level];
            const isActive = level === user.level;
            const isLocked = index > currentLevelIndex;

            return (
              <View
                key={level}
                className={classnames(
                  styles.levelItem,
                  isActive && styles.levelActive,
                  isLocked && styles.levelLocked
                )}
              >
                <View className={styles.levelHeader}>
                  <View className={classnames(styles.levelBadge, styles[level])}>
                    {levelIcons[level]}
                  </View>
                  <View className={styles.levelInfo}>
                    <Text className={styles.levelTitle}>
                      {LEVEL_NAMES[level]}领队
                    </Text>
                    <Text className={styles.levelRequirement}>
                      需累计 {config.minCount} 次活动
                    </Text>
                  </View>
                  <Text style={{ fontSize: '32rpx', color: '#FFD700' }}>
                    {config.discount}% OFF
                  </Text>
                </View>
                
                <Text className={styles.benefitsTitle}>专属权益</Text>
                <View className={styles.benefitsList}>
                  {config.benefits.map((benefit, i) => (
                    <View key={i} className={styles.benefitTag}>
                      {benefit}
                    </View>
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View className={styles.tipsSection}>
        <Text className={styles.tipsTitle}>💡 如何升级领队等级？</Text>
        <Text className={styles.tipsContent}>
          1. 多发起或参与户外活动，累计活动次数{'\n'}
          2. 活动后获得高评分，提升综合评分{'\n'}
          3. 等级越高，享受的装备租赁折扣越大{'\n'}
          4. 高等级领队享有活动优先推荐权
        </Text>
      </View>

      <View style={{ height: '40rpx' }} />
    </ScrollView>
  );
};

export default LeaderLevelPage;
