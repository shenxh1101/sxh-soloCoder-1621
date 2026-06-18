import React from 'react';
import { View, Text, Checkbox } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { Equipment } from '@/types';

interface EquipmentItemProps {
  equipment: Equipment;
  showCheckbox?: boolean;
  onToggle?: () => void;
}

const EquipmentItem: React.FC<EquipmentItemProps> = ({
  equipment,
  showCheckbox = true,
  onToggle
}) => {
  return (
    <View
      className={classnames(styles.item, equipment.isPacked && styles.packed)}
      onClick={onToggle}
    >
      {showCheckbox && (
        <View className={styles.checkbox}>
          <View className={classnames(styles.checkboxInner, equipment.isPacked && styles.checked)}>
            {equipment.isPacked && <Text className={styles.checkmark}>✓</Text>}
          </View>
        </View>
      )}
      
      <View className={styles.info}>
        <Text className={styles.name}>{equipment.name}</Text>
        {equipment.isEssential && (
          <View className={styles.essentialTag}>必备</View>
        )}
      </View>

      {equipment.count && equipment.count > 1 && (
        <Text className={styles.count}>x{equipment.count}</Text>
      )}
    </View>
  );
};

export default EquipmentItem;
