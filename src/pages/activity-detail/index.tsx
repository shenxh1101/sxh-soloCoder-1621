import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useActivityStore } from '@/store/activityStore';
import { currentUser } from '@/data/user';
import { ACTIVITY_STATUS_NAMES } from '@/types';
import { formatDate } from '@/utils/date';
import { calculatePackProgress } from '@/utils/equipment';
import TimelineItem from '@/components/TimelineItem';
import LevelBadge from '@/components/LevelBadge';
import RatingStars from '@/components/RatingStars';

type TabType = 'timeline' | 'equipment' | 'participants';

const ActivityDetailPage: React.FC = () => {
  const router = useRouter();
  const { loadActivity, currentActivity, applyActivity } = useActivityStore();
  const [activeTab, setActiveTab] = useState<TabType>('timeline');
  const [isApplying, setIsApplying] = useState(false);

  const activityId = router.params.id;

  useEffect(() => {
    if (activityId) {
      loadActivity(activityId);
    }
  }, [activityId, loadActivity]);

  const activity = currentActivity;

  if (!activity) {
    return (
      <View className={styles.page}>
        <View style={{ padding: '100rpx', textAlign: 'center' }}>
          <Text>加载中...</Text>
        </View>
      </View>
    );
  }

  const packProgress = calculatePackProgress(activity.equipmentList);
  const isLeader = activity.leader.id === currentUser.id;
  const isParticipant = activity.participants.some(
    p => p.user.id === currentUser.id && p.status === 'approved'
  );
  const hasApplied = activity.participants.some(
    p => p.user.id === currentUser.id && p.status === 'pending'
  );
  const isFull = activity.currentParticipants >= activity.maxParticipants;

  const statusClass = classnames({
    [styles.statusUpcoming]: activity.status === 'upcoming',
    [styles.statusOngoing]: activity.status === 'ongoing',
    [styles.statusEnded]: activity.status === 'ended'
  });

  const handleApply = () => {
    if (isFull) {
      Taro.showToast({ title: '活动人数已满', icon: 'none' });
      return;
    }
    if (hasApplied) {
      Taro.showToast({ title: '已申请，等待领队审批', icon: 'none' });
      return;
    }
    if (isParticipant || isLeader) return;

    setIsApplying(true);
    const success = applyActivity(activity.id);
    setIsApplying(false);

    if (success) {
      Taro.showToast({ title: '申请已提交', icon: 'success' });
      loadActivity(activity.id);
    }
  };

  const handleJournal = () => {
    Taro.navigateTo({
      url: `/pages/activity-journal/index?id=${activity.id}`
    });
  };

  const handleRating = () => {
    Taro.navigateTo({
      url: `/pages/activity-rating/index?id=${activity.id}`
    });
  };

  const getButtonText = () => {
    if (isLeader) return '管理活动';
    if (isParticipant && activity.status === 'ongoing') return '记录行程';
    if (isParticipant && activity.status === 'ended') return '去评分';
    if (hasApplied) return '等待审批';
    if (isFull) return '人数已满';
    return '立即报名';
  };

  const renderButton = () => {
    const isDisabled = hasApplied || isFull;
    
    if (isLeader) {
      return (
        <View className={styles.primaryBtn} onClick={handleJournal}>
          管理活动
        </View>
      );
    }

    if (isParticipant) {
      if (activity.status === 'ongoing') {
        return (
          <View className={styles.primaryBtn} onClick={handleJournal}>
            记录行程
          </View>
        );
      }
      if (activity.status === 'ended') {
        return (
          <View className={styles.primaryBtn} onClick={handleRating}>
            去评分
          </View>
        );
      }
    }

    return (
      <View
        className={classnames(styles.primaryBtn, isDisabled && styles.btnDisabled)}
        onClick={handleApply}
      >
        {isApplying ? '申请中...' : getButtonText()}
      </View>
    );
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <Image
        className={styles.cover}
        src={activity.coverImage}
        mode="aspectFill"
      />

      <View className={styles.content}>
        <View className={styles.headerCard}>
          <Text className={styles.title}>{activity.title}</Text>
          <View className={styles.statusRow}>
            <View className={classnames(styles.statusTag, statusClass)}>
              {ACTIVITY_STATUS_NAMES[activity.status]}
            </View>
            <Text style={{ fontSize: '24rpx', color: '#8FA392' }}>
              {activity.currentParticipants}/{activity.maxParticipants} 人参加
            </Text>
          </View>
          <View className={styles.leaderInfo}>
            <Image
              className={styles.leaderAvatar}
              src={activity.leader.avatar}
              mode="aspectFill"
            />
            <View className={styles.leaderDetail}>
              <Text className={styles.leaderName}>{activity.leader.name}</Text>
              <Text className={styles.leaderLabel}>
                <LevelBadge level={activity.leader.level} size="small" />
              </Text>
            </View>
            <Text style={{ fontSize: '24rpx', color: '#8FA392' }}>领队</Text>
          </View>
        </View>

        <View className={styles.infoSection}>
          <Text className={styles.sectionTitle}>活动信息</Text>
          <View className={styles.infoCard}>
            <View className={styles.infoRow}>
              <View className={styles.infoIcon}>📍</View>
              <View className={styles.infoContent}>
                <Text className={styles.infoLabel}>目的地</Text>
                <Text className={styles.infoValue}>{activity.destination}</Text>
              </View>
            </View>
            <View className={styles.infoRow}>
              <View className={styles.infoIcon}>📅</View>
              <View className={styles.infoContent}>
                <Text className={styles.infoLabel}>活动时间</Text>
                <Text className={styles.infoValue}>
                  {formatDate(activity.startDate)} 至 {formatDate(activity.endDate)}
                </Text>
              </View>
            </View>
            <View className={styles.infoRow}>
              <View className={styles.infoIcon}>☀️</View>
              <View className={styles.infoContent}>
                <Text className={styles.infoLabel}>天气预报</Text>
                <Text className={styles.infoValue}>{activity.weather}</Text>
              </View>
            </View>
          </View>
        </View>

        <View className={styles.infoSection}>
          <Text className={styles.sectionTitle}>活动介绍</Text>
          <View className={styles.infoCard}>
            <Text className={styles.description}>{activity.description}</Text>
          </View>
        </View>

        {activity.ratings && (
          <View className={styles.infoSection}>
            <Text className={styles.sectionTitle}>活动评价</Text>
            <View className={styles.infoCard}>
              <View className={styles.ratingCard}>
                <View className={styles.ratingItem}>
                  <Text className={styles.ratingScore}>
                    {activity.ratings.average.toFixed(1)}
                  </Text>
                  <Text className={styles.ratingLabel}>综合评分</Text>
                  <RatingStars rating={activity.ratings.average} size="small" />
                </View>
                <View className={styles.ratingItem}>
                  <Text className={styles.ratingScore}>
                    {activity.ratings.facility.toFixed(1)}
                  </Text>
                  <Text className={styles.ratingLabel}>营地设施</Text>
                </View>
                <View className={styles.ratingItem}>
                  <Text className={styles.ratingScore}>
                    {activity.ratings.route.toFixed(1)}
                  </Text>
                  <Text className={styles.ratingLabel}>路线体验</Text>
                </View>
                <View className={styles.ratingItem}>
                  <Text className={styles.ratingScore}>
                    {activity.ratings.totalCount}
                  </Text>
                  <Text className={styles.ratingLabel}>评价人数</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        <View className={styles.infoSection}>
          <View className={styles.tabs}>
            <View
              className={classnames(styles.tab, activeTab === 'timeline' && styles.tabActive)}
              onClick={() => setActiveTab('timeline')}
            >
              行程时间线
            </View>
            <View
              className={classnames(styles.tab, activeTab === 'equipment' && styles.tabActive)}
              onClick={() => setActiveTab('equipment')}
            >
              装备清单
            </View>
            <View
              className={classnames(styles.tab, activeTab === 'participants' && styles.tabActive)}
              onClick={() => setActiveTab('participants')}
            >
              参与成员
            </View>
          </View>

          {activeTab === 'timeline' && (
            <View className={styles.timelineCard}>
              {activity.timeline.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  isLast={index === activity.timeline.length - 1}
                />
              ))}
            </View>
          )}

          {activeTab === 'equipment' && (
            <View className={styles.timelineCard}>
              <View className={styles.equipmentSummary}>
                <Text style={{ fontWeight: 500 }}>打包进度</Text>
                <View className={styles.equipmentProgress}>
                  <View
                    className={styles.equipmentProgressFill}
                    style={{ width: `${packProgress}%` }}
                  />
                </View>
                <Text className={styles.equipmentPercent}>{packProgress}%</Text>
              </View>
              <View style={{ marginTop: '24rpx' }}>
                <Text style={{ fontSize: '26rpx', color: '#5A6B5D' }}>
                  共 {activity.equipmentList.length} 件装备，
                  已打包 {activity.equipmentList.filter(e => e.isPacked).length} 件
                </Text>
              </View>
              <View className={styles.viewEquipmentBtn}>
                查看完整清单 ›
              </View>
            </View>
          )}

          {activeTab === 'participants' && (
            <View className={styles.timelineCard}>
              <View className={styles.participantsList}>
                {activity.participants
                  .filter(p => p.status === 'approved')
                  .slice(0, 8)
                  .map(p => (
                    <View key={p.id} className={styles.participantItem}>
                      <Image
                        className={styles.participantAvatar}
                        src={p.user.avatar}
                        mode="aspectFill"
                      />
                      <Text className={styles.participantName}>{p.user.name}</Text>
                    </View>
                  ))}
                {activity.participants.filter(p => p.status === 'approved').length > 8 && (
                  <Text className={styles.moreCount}>
                    +{activity.participants.filter(p => p.status === 'approved').length - 8}人
                  </Text>
                )}
              </View>
            </View>
          )}
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.secondaryBtn} onClick={handleJournal}>
          行程日志
        </View>
        {renderButton()}
      </View>
    </ScrollView>
  );
};

export default ActivityDetailPage;
