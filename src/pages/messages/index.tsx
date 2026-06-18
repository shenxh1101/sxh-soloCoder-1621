import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useUserStore } from '@/store/userStore';
import { useActivityStore } from '@/store/activityStore';
import { MessageType, MESSAGE_TYPE_NAMES } from '@/types';

type TabType = 'all' | MessageType;

const tabOptions: { key: TabType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'apply', label: '申请' },
  { key: 'reminder', label: '提醒' },
  { key: 'system', label: '系统' }
];

const typeIcons: Record<MessageType, { icon: string; className: string }> = {
  apply: { icon: '📩', className: 'typeApply' },
  reminder: { icon: '⏰', className: 'typeReminder' },
  system: { icon: '🔔', className: 'typeSystem' },
  approval: { icon: '✅', className: 'typeApproval' }
};

const MessagesPage: React.FC = () => {
  const { messages, unreadCount, markMessageRead, markAllRead } = useUserStore();
  const { approveApplication, rejectApplication } = useActivityStore();
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const filteredMessages = useMemo(() => {
    if (activeTab === 'all') {
      return messages;
    }
    return messages.filter(m => m.type === activeTab);
  }, [messages, activeTab]);

  const handleMarkAll = () => {
    markAllRead();
    Taro.showToast({
      title: '已全部标为已读',
      icon: 'success'
    });
  };

  const handleMessageClick = (msg: typeof messages[0]) => {
    if (!msg.isRead) {
      markMessageRead(msg.id);
    }

    if (msg.activityId) {
      Taro.navigateTo({
        url: `/pages/activity-detail/index?id=${msg.activityId}`
      });
    }
  };

  const handleApprove = (msg: typeof messages[0]) => {
    if (msg.activityId) {
      approveApplication(msg.activityId, 'p-0');
      markMessageRead(msg.id);
      Taro.showToast({
        title: '已通过申请',
        icon: 'success'
      });
    }
  };

  const handleReject = (msg: typeof messages[0]) => {
    if (msg.activityId) {
      rejectApplication(msg.activityId, 'p-0');
      markMessageRead(msg.id);
      Taro.showToast({
        title: '已拒绝申请',
        icon: 'none'
      });
    }
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>消息通知</Text>
        {unreadCount > 0 && (
          <View className={styles.markAll} onClick={handleMarkAll}>
            全部已读
          </View>
        )}
      </View>

      <View className={styles.tabs}>
        {tabOptions.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.tab, activeTab === tab.key && styles.tabActive)}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </View>
        ))}
      </View>

      <ScrollView className={styles.messageList} scrollY>
        {filteredMessages.length > 0 ? (
          filteredMessages.map(msg => (
            <View
              key={msg.id}
              className={classnames(styles.messageCard, !msg.isRead && styles.messageUnread)}
              onClick={() => handleMessageClick(msg)}
            >
              <View className={styles.messageHeader}>
                <View className={styles.messageType}>
                  <View className={classnames(styles.typeIcon, styles[typeIcons[msg.type].className])}>
                    {typeIcons[msg.type].icon}
                  </View>
                  <Text className={styles.typeText}>{MESSAGE_TYPE_NAMES[msg.type]}</Text>
                </View>
                <View style={{ display: 'flex', alignItems: 'center', gap: '16rpx' }}>
                  <Text className={styles.messageTime}>{msg.time.split(' ')[1]}</Text>
                  {!msg.isRead && <View className={styles.unreadDot} />}
                </View>
              </View>
              
              <Text className={styles.messageContent}>{msg.content}</Text>
              
              {msg.activityTitle && (
                <Text className={styles.messageActivity}>{msg.activityTitle}</Text>
              )}

              {msg.type === 'apply' && (
                <View className={styles.actionButtons}>
                  <View
                    className={classnames(styles.actionBtn, styles.btnApprove)}
                    onClick={() => handleApprove(msg)}
                  >
                    通过
                  </View>
                  <View
                    className={classnames(styles.actionBtn, styles.btnReject)}
                    onClick={() => handleReject(msg)}
                  >
                    拒绝
                  </View>
                </View>
              )}
            </View>
          ))
        ) : (
          <View className={styles.emptyState}>
            <Text style={{ fontSize: '80rpx' }}>📭</Text>
            <Text className={styles.emptyText}>暂无消息</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MessagesPage;
