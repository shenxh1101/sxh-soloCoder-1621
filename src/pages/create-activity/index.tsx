import React, { useState, useMemo } from 'react';
import { View, Text, Input, Textarea, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { useActivityStore } from '@/store/activityStore';
import { CreateActivityForm, EQUIPMENT_CATEGORY_NAMES, EquipmentCategory } from '@/types';
import { validateActivityForm } from '@/utils/validate';
import { getRecommendedEquipment, getEquipmentByCategory } from '@/utils/equipment';
import dayjs from 'dayjs';

const weatherOptions = [
  '晴',
  '多云',
  '阴',
  '小雨',
  '雷阵雨',
  '晴转多云'
];

const CreateActivityPage: React.FC = () => {
  const { createActivity } = useActivityStore();
  const [form, setForm] = useState<CreateActivityForm>({
    title: '',
    destination: '',
    startDate: '',
    endDate: '',
    maxParticipants: 10,
    weather: '晴',
    description: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const recommendedEquipment = useMemo(() => {
    if (!form.startDate || !form.destination) {
      return [];
    }
    return getRecommendedEquipment(form.startDate, form.destination);
  }, [form.startDate, form.destination]);

  const equipmentByCategory = useMemo(() => {
    return getEquipmentByCategory(recommendedEquipment);
  }, [recommendedEquipment]);

  const handleInputChange = (field: keyof CreateActivityForm, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const result = validateActivityForm(form);
    if (!result.valid) {
      Taro.showToast({
        title: result.message,
        icon: 'none',
        duration: 2000
      });
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newActivity = createActivity(form);
      setIsSubmitting(false);
      
      Taro.showToast({
        title: '创建成功',
        icon: 'success',
        duration: 1500
      });

      setTimeout(() => {
        Taro.redirectTo({
          url: `/pages/activity-detail/index?id=${newActivity.id}`
        });
      }, 1500);
    }, 500);
  };

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handleDatePicker = (field: 'startDate' | 'endDate') => {
    const today = dayjs().format('YYYY-MM-DD');
    
    Taro.showActionSheet?.({
      itemList: ['选择日期'],
      success: () => {
        const defaultDate = field === 'startDate' 
          ? dayjs().add(7, 'day').format('YYYY-MM-DD')
          : form.startDate 
            ? dayjs(form.startDate).add(1, 'day').format('YYYY-MM-DD')
            : dayjs().add(8, 'day').format('YYYY-MM-DD');
        
        handleInputChange(field, defaultDate);
      }
    });

    setTimeout(() => {
      const defaultDate = field === 'startDate' 
        ? dayjs().add(7, 'day').format('YYYY-MM-DD')
        : form.startDate 
          ? dayjs(form.startDate).add(1, 'day').format('YYYY-MM-DD')
          : dayjs().add(8, 'day').format('YYYY-MM-DD');
      
      handleInputChange(field, defaultDate);
    }, 300);
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.formContainer}>
        <View className={styles.formCard}>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text>活动标题
            </Text>
            <Input
              className={classnames(styles.formInput, errors.title && styles.formInputError)}
              placeholder="请输入活动标题"
              value={form.title}
              onInput={(e) => handleInputChange('title', e.detail.value)}
              maxlength={50}
            />
            {errors.title && <Text className={styles.errorText}>{errors.title}</Text>}
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text>目的地
            </Text>
            <Input
              className={classnames(styles.formInput, errors.destination && styles.formInputError)}
              placeholder="请输入露营目的地，如：莫干山"
              value={form.destination}
              onInput={(e) => handleInputChange('destination', e.detail.value)}
              maxlength={50}
            />
            {errors.destination && <Text className={styles.errorText}>{errors.destination}</Text>}
            <Text className={styles.tipText}>系统将根据目的地智能推荐装备清单</Text>
          </View>

          <View className={styles.formRow}>
            <View className={classnames(styles.formItem, styles.formHalf)}>
              <Text className={styles.formLabel}>
                <Text className={styles.required}>*</Text>出发日期
              </Text>
              <Input
                className={classnames(styles.formInput, errors.startDate && styles.formInputError)}
                placeholder="选择日期"
                value={form.startDate}
                onClick={() => handleDatePicker('startDate')}
                readonly
              />
              {errors.startDate && <Text className={styles.errorText}>{errors.startDate}</Text>}
            </View>
            <View className={classnames(styles.formItem, styles.formHalf)}>
              <Text className={styles.formLabel}>
                <Text className={styles.required}>*</Text>结束日期
              </Text>
              <Input
                className={classnames(styles.formInput, errors.endDate && styles.formInputError)}
                placeholder="选择日期"
                value={form.endDate}
                onClick={() => handleDatePicker('endDate')}
                readonly
              />
              {errors.endDate && <Text className={styles.errorText}>{errors.endDate}</Text>}
            </View>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text>人数上限
            </Text>
            <Input
              className={classnames(styles.formInput, errors.maxParticipants && styles.formInputError)}
              type="number"
              placeholder="请输入人数上限"
              value={String(form.maxParticipants)}
              onInput={(e) => handleInputChange('maxParticipants', parseInt(e.detail.value) || 0)}
            />
            {errors.maxParticipants && <Text className={styles.errorText}>{errors.maxParticipants}</Text>}
            <Text className={styles.tipText}>最多不超过100人</Text>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>天气预报</Text>
            <View className={styles.weatherOptions}>
              {weatherOptions.map(weather => (
                <View
                  key={weather}
                  className={classnames(
                    styles.weatherOption,
                    form.weather === weather && styles.weatherActive
                  )}
                  onClick={() => handleInputChange('weather', weather)}
                >
                  {weather}
                </View>
              ))}
            </View>
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>活动介绍</Text>
            <Textarea
              className={styles.formTextarea}
              placeholder="请输入活动介绍，让队员更好地了解活动内容..."
              value={form.description}
              onInput={(e) => handleInputChange('description', e.detail.value)}
              maxlength={500}
            />
          </View>
        </View>

        {recommendedEquipment.length > 0 && (
          <>
            <Text className={styles.sectionTitle}>智能装备推荐</Text>
            <View className={styles.equipmentPreviewCard}>
              <View className={styles.equipmentHeader}>
                <Text className={styles.equipmentTitle}>
                  🎒 系统为您推荐以下装备
                </Text>
                <Text className={styles.equipmentCount}>
                  共 {recommendedEquipment.length} 件
                </Text>
              </View>
              
              {Object.entries(equipmentByCategory).map(([category, items]) => (
                <View key={category} style={{ marginBottom: '24rpx' }}>
                  <Text style={{ 
                    fontSize: '26rpx', 
                    color: '#5A6B5D', 
                    marginBottom: '12rpx',
                    fontWeight: 500 
                  }}>
                    {EQUIPMENT_CATEGORY_NAMES[category as EquipmentCategory]}
                  </Text>
                  <View className={styles.equipmentCategories}>
                    {items.slice(0, 5).map(item => (
                      <View
                        key={item.id}
                        className={classnames(
                          styles.equipmentTag,
                          item.isEssential && styles.essentialBadge
                        )}
                      >
                        {item.name}
                        {item.count && item.count > 1 && ` x${item.count}`}
                      </View>
                    ))}
                    {items.length > 5 && (
                      <View className={styles.equipmentTag}>
                        +{items.length - 5}
                      </View>
                    )}
                  </View>
                </View>
              ))}

              <Text style={{ fontSize: '24rpx', color: '#8FA392', marginTop: '16rpx' }}>
                💡 系统根据季节和目的地自动推荐，活动创建后可自行调整
              </Text>
            </View>
          </>
        )}
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.cancelBtn} onClick={handleCancel}>
          取消
        </View>
        <View
          className={classnames(styles.submitBtn, isSubmitting && styles.btnDisabled)}
          onClick={handleSubmit}
        >
          {isSubmitting ? '创建中...' : '创建活动'}
        </View>
      </View>
    </ScrollView>
  );
};

export default CreateActivityPage;
