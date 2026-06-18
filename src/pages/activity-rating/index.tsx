import React, { useState, useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useActivityStore } from '@/store/activityStore';
import RatingStars from '@/components/RatingStars';

const ratingTexts = ['', '很差', '一般', '还行', '满意', '超赞'];

const ActivityRatingPage: React.FC = () => {
  const router = useRouter();
  const { loadActivity, currentActivity, submitRating } = useActivityStore();
  const [facilityRating, setFacilityRating] = useState(0);
  const [routeRating, setRouteRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activityId = router.params.id;

  useEffect(() => {
    if (activityId) {
      loadActivity(activityId);
    }
  }, [activityId, loadActivity]);

  const activity = currentActivity;

  const canSubmit = facilityRating > 0 && routeRating > 0;

  const handleSubmit = () => {
    if (!canSubmit || !activityId) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      submitRating(activityId, facilityRating, routeRating);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  if (!activity) {
    return (
      <View className={styles.page}>
        <View style={{ padding: '100rpx', textAlign: 'center' }}>
          <Text>加载中...</Text>
        </View>
      </View>
    );
  }

  if (submitted) {
    return (
      <View className={styles.page}>
        <View className={styles.successSection}>
          <Text className={styles.successIcon}>🎉</Text>
          <Text className={styles.successTitle}>评分提交成功</Text>
          <Text className={styles.successDesc}>
            感谢您的评价，您的反馈将帮助我们改进活动质量
          </Text>
          <View className={styles.successBtn} onClick={handleBack}>
            返回活动详情
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>活动评分</Text>
        <Text className={styles.subtitle}>{activity.title}</Text>
      </View>

      <View className={styles.ratingSection}>
        <View className={styles.ratingItem}>
          <Text className={styles.ratingLabel}>营地设施</Text>
          <RatingStars
            rating={facilityRating}
            size="large"
            interactive
            showValue
            onChange={setFacilityRating}
          />
          <Text className={styles.ratingText}>
            {facilityRating > 0 ? ratingTexts[facilityRating] : '请点击星星评分'}
          </Text>
        </View>

        <View className={styles.ratingItem}>
          <Text className={styles.ratingLabel}>路线体验</Text>
          <RatingStars
            rating={routeRating}
            size="large"
            interactive
            showValue
            onChange={setRouteRating}
          />
          <Text className={styles.ratingText}>
            {routeRating > 0 ? ratingTexts[routeRating] : '请点击星星评分'}
          </Text>
        </View>
      </View>

      <View className={styles.tipSection}>
        <Text className={styles.tipTitle}>💡 温馨提示</Text>
        <Text className={styles.tipContent}>
          您的评分将影响领队等级和活动推荐。请根据真实体验打分，帮助其他营友选择合适的活动。
        </Text>
      </View>

      <View className={styles.bottomBar}>
        <View
          className={classnames(styles.submitBtn, !canSubmit && styles.btnDisabled)}
          onClick={handleSubmit}
        >
          {isSubmitting ? '提交中...' : '提交评分'}
        </View>
      </View>
    </View>
  );
};

export default ActivityRatingPage;
