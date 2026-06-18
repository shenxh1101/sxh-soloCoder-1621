import { Equipment, EquipmentCategory } from '@/types';
import { getSeason } from './date';

const baseEquipment: Record<EquipmentCategory, Equipment[]> = {
  tent: [
    { id: 'tent-1', name: '帐篷', category: 'tent', isEssential: true, count: 1 },
    { id: 'tent-2', name: '天幕', category: 'tent', isEssential: false, count: 1 },
    { id: 'tent-3', name: '地垫', category: 'tent', isEssential: true, count: 1 },
    { id: 'tent-4', name: '防潮垫', category: 'tent', isEssential: true, count: 1 },
  ],
  sleep: [
    { id: 'sleep-1', name: '睡袋', category: 'sleep', isEssential: true, count: 1 },
    { id: 'sleep-2', name: '充气枕头', category: 'sleep', isEssential: false, count: 1 },
    { id: 'sleep-3', name: '眼罩耳塞', category: 'sleep', isEssential: false, count: 1 },
  ],
  cook: [
    { id: 'cook-1', name: '炉头', category: 'cook', isEssential: true, count: 1 },
    { id: 'cook-2', name: '气罐', category: 'cook', isEssential: true, count: 2 },
    { id: 'cook-3', name: '锅具套装', category: 'cook', isEssential: true, count: 1 },
    { id: 'cook-4', name: '餐具', category: 'cook', isEssential: true, count: 1 },
    { id: 'cook-5', name: '保温杯', category: 'cook', isEssential: false, count: 1 },
    { id: 'cook-6', name: '食材', category: 'cook', isEssential: true, count: 1 },
  ],
  clothing: [
    { id: 'cloth-1', name: '冲锋衣', category: 'clothing', isEssential: true, count: 1 },
    { id: 'cloth-2', name: '徒步鞋', category: 'clothing', isEssential: true, count: 1 },
    { id: 'cloth-3', name: '运动袜', category: 'clothing', isEssential: true, count: 2 },
    { id: 'cloth-4', name: '帽子', category: 'clothing', isEssential: false, count: 1 },
    { id: 'cloth-5', name: '手套', category: 'clothing', isEssential: false, count: 1 },
  ],
  tool: [
    { id: 'tool-1', name: '头灯/手电筒', category: 'tool', isEssential: true, count: 1 },
    { id: 'tool-2', name: '充电宝', category: 'tool', isEssential: true, count: 1 },
    { id: 'tool-3', name: '瑞士军刀', category: 'tool', isEssential: false, count: 1 },
    { id: 'tool-4', name: '登山杖', category: 'tool', isEssential: false, count: 2 },
    { id: 'tool-5', name: '急救包', category: 'tool', isEssential: true, count: 1 },
    { id: 'tool-6', name: '驱蚊水', category: 'tool', isEssential: false, count: 1 },
    { id: 'tool-7', name: '防晒霜', category: 'tool', isEssential: false, count: 1 },
  ],
  other: [
    { id: 'other-1', name: '身份证', category: 'other', isEssential: true, count: 1 },
    { id: 'other-2', name: '现金', category: 'other', isEssential: false, count: 1 },
    { id: 'other-3', name: '垃圾袋', category: 'other', isEssential: true, count: 1 },
  ]
};

const seasonalEquipment: Record<string, Equipment[]> = {
  spring: [
    { id: 'spring-1', name: '薄款睡袋', category: 'sleep', isEssential: false, count: 1 },
    { id: 'spring-2', name: '雨披', category: 'tool', isEssential: true, count: 1 },
  ],
  summer: [
    { id: 'summer-1', name: '夏季睡袋', category: 'sleep', isEssential: true, count: 1 },
    { id: 'summer-2', name: '凉感速干衣', category: 'clothing', isEssential: true, count: 1 },
    { id: 'summer-3', name: '冰袖', category: 'clothing', isEssential: false, count: 1 },
    { id: 'summer-4', name: '防蚊液', category: 'tool', isEssential: true, count: 1 },
  ],
  autumn: [
    { id: 'autumn-1', name: '抓绒衣', category: 'clothing', isEssential: true, count: 1 },
    { id: 'autumn-2', name: '厚睡袋', category: 'sleep', isEssential: false, count: 1 },
  ],
  winter: [
    { id: 'winter-1', name: '羽绒服', category: 'clothing', isEssential: true, count: 1 },
    { id: 'winter-2', name: '零下睡袋', category: 'sleep', isEssential: true, count: 1 },
    { id: 'winter-3', name: '保暖帽', category: 'clothing', isEssential: true, count: 1 },
    { id: 'winter-4', name: '暖宝宝', category: 'other', isEssential: false, count: 1 },
  ]
};

const mountainEquipment: Equipment[] = [
  { id: 'mountain-1', name: '高帮登山鞋', category: 'clothing', isEssential: true, count: 1 },
  { id: 'mountain-2', name: '登山杖', category: 'tool', isEssential: true, count: 2 },
  { id: 'mountain-3', name: '护膝', category: 'tool', isEssential: false, count: 1 },
];

const waterfrontEquipment: Equipment[] = [
  { id: 'water-1', name: '凉鞋/涉水鞋', category: 'clothing', isEssential: false, count: 1 },
  { id: 'water-2', name: '防水袋', category: 'tool', isEssential: true, count: 1 },
  { id: 'water-3', name: '泳衣', category: 'clothing', isEssential: false, count: 1 },
];

export const getRecommendedEquipment = (
  startDate: string,
  destination: string
): Equipment[] => {
  const season = getSeason(startDate);
  const result: Equipment[] = [];

  Object.values(baseEquipment).forEach(categoryEquip => {
    result.push(...categoryEquip);
  });

  result.push(...seasonalEquipment[season]);

  const destLower = destination.toLowerCase();
  if (destLower.includes('山') || destLower.includes('峰') || destLower.includes('岭')) {
    result.push(...mountainEquipment);
  }
  if (destLower.includes('湖') || destLower.includes('海') || destLower.includes('河') || destLower.includes('溪')) {
    result.push(...waterfrontEquipment);
  }

  return result;
};

export const calculatePackProgress = (equipmentList: Equipment[]): number => {
  if (equipmentList.length === 0) return 0;
  const packedCount = equipmentList.filter(e => e.isPacked).length;
  return Math.round((packedCount / equipmentList.length) * 100);
};

export const getEquipmentByCategory = (
  equipmentList: Equipment[]
): Record<EquipmentCategory, Equipment[]> => {
  const result: Record<string, Equipment[]> = {};
  equipmentList.forEach(item => {
    if (!result[item.category]) {
      result[item.category] = [];
    }
    result[item.category].push(item);
  });
  return result as Record<EquipmentCategory, Equipment[]>;
};
