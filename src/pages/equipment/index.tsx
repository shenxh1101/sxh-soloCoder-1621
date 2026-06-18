import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';
import EquipmentItem from '@/components/EquipmentItem';
import { Equipment, EquipmentCategory, EQUIPMENT_CATEGORY_NAMES } from '@/types';
import { myEquipment, equipmentCategories } from '@/data/equipment';
import { calculatePackProgress } from '@/utils/equipment';

const EquipmentPage: React.FC = () => {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>(myEquipment);
  const [activeCategory, setActiveCategory] = useState<EquipmentCategory | 'all'>('all');

  const packProgress = useMemo(() => {
    return calculatePackProgress(equipmentList);
  }, [equipmentList]);

  const packedCount = useMemo(() => {
    return equipmentList.filter(e => e.isPacked).length;
  }, [equipmentList]);

  const equipmentByCategory = useMemo(() => {
    const result: Record<string, Equipment[]> = {};
    equipmentList.forEach(item => {
      if (!result[item.category]) {
        result[item.category] = [];
      }
      result[item.category].push(item);
    });
    return result;
  }, [equipmentList]);

  const handleTogglePacked = (id: string) => {
    setEquipmentList(prev =>
      prev.map(e =>
        e.id === id ? { ...e, isPacked: !e.isPacked } : e
      )
    );
  };

  const filteredCategories = useMemo(() => {
    if (activeCategory === 'all') {
      return equipmentCategories;
    }
    return equipmentCategories.filter(c => c.key === activeCategory);
  }, [activeCategory]);

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.progressCard}>
        <View className={styles.progressHeader}>
          <Text className={styles.progressPercent}>{packProgress}%</Text>
          <Text className={styles.progressLabel}>打包进度</Text>
        </View>
        <View className={styles.progressBar}>
          <View className={styles.progressFill} style={{ width: `${packProgress}%` }} />
        </View>
        <View className={styles.progressStats}>
          <Text>已打包 {packedCount} 件</Text>
          <Text>共 {equipmentList.length} 件</Text>
        </View>
      </View>

      <View className={styles.categorySection}>
        <Text className={styles.sectionTitle}>装备分类</Text>
        <ScrollView className={styles.categoryTabs} scrollX>
          <View
            className={classnames(styles.categoryTab, activeCategory === 'all' && styles.categoryTabActive)}
            onClick={() => setActiveCategory('all')}
          >
            <Text className={styles.categoryIcon}>📋</Text>
            <Text className={styles.categoryName}>全部</Text>
          </View>
          {equipmentCategories.map(cat => (
            <View
              key={cat.key}
              className={classnames(styles.categoryTab, activeCategory === cat.key && styles.categoryTabActive)}
              onClick={() => setActiveCategory(cat.key)}
            >
              <Text className={styles.categoryIcon}>{cat.icon}</Text>
              <Text className={styles.categoryName}>{cat.name}</Text>
            </View>
          ))}
        </ScrollView>

        {filteredCategories.map(cat => {
          const items = equipmentByCategory[cat.key] || [];
          if (items.length === 0) return null;
          
          return (
            <View key={cat.key}>
              <View className={styles.categoryHeader}>
                <Text className={styles.categoryTitle}>
                  {cat.icon} {cat.name}
                </Text>
                <Text className={styles.categoryCount}>
                  {items.filter(i => i.isPacked).length}/{items.length}
                </Text>
              </View>
              <View className={styles.equipmentList}>
                {items.map(item => (
                  <EquipmentItem
                    key={item.id}
                    equipment={item}
                    onToggle={() => handleTogglePacked(item.id)}
                  />
                ))}
              </View>
            </View>
          );
        })}
      </View>

      <View className={styles.tipsCard}>
        <Text className={styles.tipsTitle}>💡 打包小贴士</Text>
        <Text className={styles.tipsContent}>
          建议按分类顺序打包，避免遗漏。出发前一天检查必备装备是否齐全，确保行程顺利！
        </Text>
      </View>
    </ScrollView>
  );
};

export default EquipmentPage;
