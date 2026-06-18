import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useUserStore } from '@/store/userStore';
import { LEVEL_NAMES } from '@/types';
import { levelConfig } from '@/data/user';

const MonthlyReportPage: React.FC = () => {
  const { user, generateMonthlyReport, monthlyReport, getLevelProgress } = useUserStore();
  const [report, setReport] = useState(monthlyReport);

  useEffect(() => {
    const data = generateMonthlyReport();
    setReport(data);
  }, [generateMonthlyReport]);

  const levelProgress = getLevelProgress();

  const handleExport = () => {
    Taro.showToast({
      title: '报告已生成',
      icon: 'success'
    });
    setTimeout(() => {
      Taro.showToast({
        title: 'PDF导出功能开发中',
        icon: 'none'
      });
    }, 1500);
  };

  const handleShare = () => {
    Taro.showToast({
      title: '分享功能开发中',
      icon: 'none'
    });
  };

  if (!report) {
    return (
      <View className={styles.page}>
        <View style={{ padding: '100rpx', textAlign: 'center' }}>
          <Text>加载中...</Text>
        </View>
      </View>
    );
  }

  const maxUsage = Math.max(...report.equipmentUsage.map(e => e.count), 1);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.month}>{report.month}</Text>
        <Text className={styles.title}>户外活动报告</Text>
      </View>

      <View className={styles.statsCards}>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{report.totalActivities}</Text>
          <Text className={styles.statLabel}>活动次数</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{report.totalParticipants}</Text>
          <Text className={styles.statLabel}>参与人数</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue}>{user.rating.toFixed(1)}</Text>
          <Text className={styles.statLabel}>平均评分</Text>
        </View>
      </View>

      <ScrollView scrollY>
        <View className={styles.levelProgressSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🏆</Text>
            等级进度
          </Text>
          <View className={styles.levelCard}>
            <View className={styles.levelHeader}>
              <Text className={styles.levelName}>
                {LEVEL_NAMES[user.level]}领队
              </Text>
              <View className={styles.levelBadge}>
                Lv.{user.activityCount}
              </View>
            </View>
            <View className={styles.progressBar}>
              <View
                className={styles.progressFill}
                style={{ width: `${levelProgress}%` }}
              />
            </View>
            <Text className={styles.progressText}>
              距离下一级还需 {levelConfig[user.level].minCount + 5 - user.activityCount} 次活动
            </Text>
          </View>
        </View>

        <View className={styles.reportSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>🎒</Text>
            装备使用频率
          </Text>
          <View className={styles.sectionCard}>
            {report.equipmentUsage.map((item, index) => (
              <View key={index} className={styles.usageItem}>
                <Text className={styles.usageName}>{item.name}</Text>
                <View style={{ flex: 1, margin: '0 24rpx' }}>
                  <View className={styles.usageBar}>
                    <View
                      className={styles.usageFill}
                      style={{ width: `${(item.count / maxUsage) * 100}%` }}
                    />
                  </View>
                </View>
                <Text className={styles.usageCount}>{item.count}次</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.reportSection}>
          <Text className={styles.sectionTitle}>
            <Text className={styles.sectionIcon}>⭐</Text>
            营地评分分布
          </Text>
          <View className={styles.sectionCard}>
            {report.campRatings.map((item, index) => (
              <View key={index} className={styles.ratingItem}>
                <Text className={styles.ratingName}>{item.name}</Text>
                <Text className={styles.ratingStars}>
                  {'★'.repeat(Math.round(item.rating))}
                  {'☆'.repeat(5 - Math.round(item.rating))}
                </Text>
                <Text className={styles.ratingValue}>{item.rating.toFixed(1)}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: '40rpx' }} />
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.secondaryBtn} onClick={handleShare}>
          分享报告
        </View>
        <View className={styles.primaryBtn} onClick={handleExport}>
          导出PDF
        </View>
      </View>
    </View>
  );
};

export default MonthlyReportPage;
