import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, Textarea } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { useActivityStore } from '@/store/activityStore';
import { currentUser } from '@/data/user';
import { formatDate } from '@/utils/date';
import { JournalEntry } from '@/types';

const ActivityJournalPage: React.FC = () => {
  const router = useRouter();
  const { loadActivity, currentActivity, addJournal } = useActivityStore();
  const [showModal, setShowModal] = useState(false);
  const [content, setContent] = useState('');

  const activityId = router.params.id;

  useEffect(() => {
    if (activityId) {
      loadActivity(activityId);
    }
  }, [activityId, loadActivity]);

  const activity = currentActivity;

  const handlePublish = () => {
    if (!content.trim()) {
      Taro.showToast({ title: '请输入日志内容', icon: 'none' });
      return;
    }

    const newEntry: Omit<JournalEntry, 'id'> = {
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      date: new Date().toISOString().split('T')[0],
      content: content.trim(),
      photos: [
        'https://picsum.photos/id/1015/400/300'
      ]
    };

    if (activityId) {
      addJournal(activityId, newEntry);
      Taro.showToast({ title: '发布成功', icon: 'success' });
      setContent('');
      setShowModal(false);
      loadActivity(activityId);
    }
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

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.activityTitle}>{activity.title}</Text>
        <Text className={styles.activityInfo}>
          {formatDate(activity.startDate)} - {formatDate(activity.endDate)} · {activity.destination}
        </Text>
      </View>

      <ScrollView className={styles.journalList} scrollY>
        {activity.journal && activity.journal.length > 0 ? (
          activity.journal.map(entry => (
            <View key={entry.id} className={styles.journalCard}>
              <View className={styles.journalHeader}>
                <Image
                  className={styles.userAvatar}
                  src={entry.userAvatar}
                  mode="aspectFill"
                />
                <View className={styles.userInfo}>
                  <Text className={styles.userName}>{entry.userName}</Text>
                  <Text className={styles.journalDate}>{entry.date}</Text>
                </View>
              </View>
              
              <Text className={styles.journalContent}>{entry.content}</Text>
              
              {entry.photos && entry.photos.length > 0 && (
                <View className={styles.photoGrid}>
                  {entry.photos.map((photo, index) => (
                    <View key={index} className={styles.photoItem}>
                      <Image
                        className={styles.photoImg}
                        src={photo}
                        mode="aspectFill"
                      />
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))
        ) : (
          <View className={styles.emptyState}>
            <Text style={{ fontSize: '80rpx' }}>📝</Text>
            <Text className={styles.emptyTitle}>暂无行程日志</Text>
            <Text className={styles.emptyDesc}>记录美好时光，分享户外故事</Text>
          </View>
        )}
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.publishBtn} onClick={() => setShowModal(true)}>
          发布日志
        </View>
      </View>

      {showModal && (
        <View className={styles.publishModal} onClick={() => setShowModal(false)}>
          <View className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <View className={styles.modalHeader}>
              <Text className={styles.modalTitle}>发布日志</Text>
              <Text className={styles.modalClose} onClick={() => setShowModal(false)}>×</Text>
            </View>
            
            <Textarea
              className={styles.textarea}
              placeholder="分享今天的户外故事..."
              value={content}
              onInput={(e) => setContent(e.detail.value)}
              maxlength={500}
            />
            
            <View className={styles.photoGrid}>
              <View className={styles.addPhoto}>
                <Text className={styles.addIcon}>+</Text>
                <Text>添加图片</Text>
              </View>
            </View>
            
            <View className={styles.submitBtn} onClick={handlePublish}>
              发布
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default ActivityJournalPage;
