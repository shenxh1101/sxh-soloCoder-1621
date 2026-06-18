import { Equipment, EquipmentCategory } from '@/types';

export const myEquipment: Equipment[] = [
  { id: 'my-1', name: '双人帐篷', category: 'tent', isEssential: true, isPacked: false, count: 1 },
  { id: 'my-2', name: '天幕', category: 'tent', isEssential: false, isPacked: true, count: 1 },
  { id: 'my-3', name: '睡袋', category: 'sleep', isEssential: true, isPacked: true, count: 2 },
  { id: 'my-4', name: '充气枕头', category: 'sleep', isEssential: false, isPacked: false, count: 2 },
  { id: 'my-5', name: '炉头', category: 'cook', isEssential: true, isPacked: true, count: 1 },
  { id: 'my-6', name: '气罐', category: 'cook', isEssential: true, isPacked: false, count: 3 },
  { id: 'my-7', name: '锅具套装', category: 'cook', isEssential: true, isPacked: true, count: 1 },
  { id: 'my-8', name: '冲锋衣', category: 'clothing', isEssential: true, isPacked: false, count: 2 },
  { id: 'my-9', name: '徒步鞋', category: 'clothing', isEssential: true, isPacked: true, count: 2 },
  { id: 'my-10', name: '头灯', category: 'tool', isEssential: true, isPacked: true, count: 2 },
  { id: 'my-11', name: '充电宝', category: 'tool', isEssential: true, isPacked: false, count: 2 },
  { id: 'my-12', name: '急救包', category: 'tool', isEssential: true, isPacked: true, count: 1 },
  { id: 'my-13', name: '登山杖', category: 'tool', isEssential: false, isPacked: false, count: 2 },
  { id: 'my-14', name: '保温杯', category: 'cook', isEssential: false, isPacked: true, count: 2 },
  { id: 'my-15', name: '垃圾袋', category: 'other', isEssential: true, isPacked: true, count: 1 },
];

export const equipmentCategories: { key: EquipmentCategory; name: string; icon: string }[] = [
  { key: 'tent', name: '帐篷天幕', icon: '⛺' },
  { key: 'sleep', name: '睡眠装备', icon: '🛏️' },
  { key: 'cook', name: '炊具餐具', icon: '🍳' },
  { key: 'clothing', name: '服饰穿戴', icon: '🧥' },
  { key: 'tool', name: '工具配件', icon: '🔧' },
  { key: 'other', name: '其他物品', icon: '📦' },
];
