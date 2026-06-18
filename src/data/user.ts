import { User, LeaderLevel } from '@/types';

export const currentUser: User = {
  id: 'user-1',
  name: '露营达人小王',
  avatar: 'https://picsum.photos/id/64/200/200',
  level: 'gold',
  activityCount: 15,
  rating: 4.7
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: 'user-2',
    name: '山野行者',
    avatar: 'https://picsum.photos/id/91/200/200',
    level: 'diamond',
    activityCount: 58,
    rating: 4.9
  },
  {
    id: 'user-3',
    name: '星空守望者',
    avatar: 'https://picsum.photos/id/177/200/200',
    level: 'platinum',
    activityCount: 32,
    rating: 4.6
  },
  {
    id: 'user-4',
    name: '背包客阿明',
    avatar: 'https://picsum.photos/id/338/200/200',
    level: 'silver',
    activityCount: 8,
    rating: 4.3
  },
  {
    id: 'user-5',
    name: '自然爱好者',
    avatar: 'https://picsum.photos/id/1027/200/200',
    level: 'bronze',
    activityCount: 2,
    rating: 4.0
  },
  {
    id: 'user-6',
    name: '户外摄影师',
    avatar: 'https://picsum.photos/id/1025/200/200',
    level: 'gold',
    activityCount: 20,
    rating: 4.8
  }
];

export const levelConfig: Record<LeaderLevel, { minCount: number; discount: number; benefits: string[] }> = {
  bronze: {
    minCount: 0,
    discount: 0,
    benefits: ['基础功能使用', '活动创建权限']
  },
  silver: {
    minCount: 5,
    discount: 5,
    benefits: ['装备租赁95折', '优先报名活动', '活动创建权限']
  },
  gold: {
    minCount: 15,
    discount: 10,
    benefits: ['装备租赁9折', '优先推荐展示', '免费活动保险']
  },
  platinum: {
    minCount: 30,
    discount: 15,
    benefits: ['装备租赁85折', '首页推荐位', '专属客服支持']
  },
  diamond: {
    minCount: 50,
    discount: 20,
    benefits: ['装备租赁8折', '顶级推荐位', '免费装备借用', 'VIP专属活动']
  }
};
