export interface User {
  id: string;
  name: string;
  avatar: string;
  level: LeaderLevel;
  activityCount: number;
  rating: number;
}

export type LeaderLevel = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export const LEVEL_NAMES: Record<LeaderLevel, string> = {
  bronze: '青铜',
  silver: '白银',
  gold: '黄金',
  platinum: '铂金',
  diamond: '钻石'
};

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  isEssential: boolean;
  isPacked?: boolean;
  count?: number;
}

export type EquipmentCategory = 'tent' | 'sleep' | 'cook' | 'clothing' | 'tool' | 'other';

export const EQUIPMENT_CATEGORY_NAMES: Record<EquipmentCategory, string> = {
  tent: '帐篷天幕',
  sleep: '睡眠装备',
  cook: '炊具餐具',
  clothing: '服饰穿戴',
  tool: '工具配件',
  other: '其他物品'
};

export interface Activity {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  maxParticipants: number;
  currentParticipants: number;
  weather: string;
  description: string;
  leader: User;
  status: ActivityStatus;
  participants: Participant[];
  equipmentList: Equipment[];
  timeline: TimelineItem[];
  journal: JournalEntry[];
  ratings?: ActivityRatings;
  coverImage: string;
}

export type ActivityStatus = 'upcoming' | 'ongoing' | 'ended';

export const ACTIVITY_STATUS_NAMES: Record<ActivityStatus, string> = {
  upcoming: '即将出发',
  ongoing: '进行中',
  ended: '已结束'
};

export interface Participant {
  id: string;
  user: User;
  status: 'pending' | 'approved' | 'rejected';
  isCheckedIn?: boolean;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: 'info' | 'checkin' | 'equipment' | 'journal';
}

export interface JournalEntry {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  date: string;
  content: string;
  photos: string[];
}

export interface ActivityRatings {
  facility: number;
  route: number;
  average: number;
  totalCount: number;
}

export interface Message {
  id: string;
  type: MessageType;
  title: string;
  content: string;
  time: string;
  isRead: boolean;
  activityId?: string;
  activityTitle?: string;
}

export type MessageType = 'apply' | 'reminder' | 'system' | 'approval';

export const MESSAGE_TYPE_NAMES: Record<MessageType, string> = {
  apply: '入队申请',
  reminder: '打包提醒',
  system: '系统通知',
  approval: '审批结果'
};

export interface MonthlyReport {
  month: string;
  totalActivities: number;
  totalParticipants: number;
  equipmentUsage: { name: string; count: number }[];
  campRatings: { name: string; rating: number }[];
  levelProgress: number;
}

export interface CreateActivityForm {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  maxParticipants: number;
  weather: string;
  description: string;
}

export interface ValidationResult {
  valid: boolean;
  message?: string;
}
