import { create } from 'zustand';
import { User, LeaderLevel, Message, MonthlyReport } from '@/types';
import { currentUser, levelConfig } from '@/data/user';
import { mockMessages } from '@/data/messages';

interface UserState {
  user: User;
  messages: Message[];
  unreadCount: number;
  monthlyReport: MonthlyReport | null;

  setUser: (user: User) => void;
  setMessages: (messages: Message[]) => void;
  markMessageRead: (id: string) => void;
  markAllRead: () => void;
  getUserLevel: () => LeaderLevel;
  getLevelProgress: () => number;
  generateMonthlyReport: () => MonthlyReport;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: currentUser,
  messages: mockMessages,
  unreadCount: mockMessages.filter(m => !m.isRead).length,
  monthlyReport: null,

  setUser: (user) => set({ user }),

  setMessages: (messages) => set({
    messages,
    unreadCount: messages.filter(m => !m.isRead).length
  }),

  markMessageRead: (id) => {
    set((state) => {
      const newMessages = state.messages.map(m =>
        m.id === id ? { ...m, isRead: true } : m
      );
      return {
        messages: newMessages,
        unreadCount: newMessages.filter(m => !m.isRead).length
      };
    });
    console.log('[UserStore] Message marked read:', id);
  },

  markAllRead: () => {
    set((state) => ({
      messages: state.messages.map(m => ({ ...m, isRead: true })),
      unreadCount: 0
    }));
    console.log('[UserStore] All messages marked read');
  },

  getUserLevel: () => {
    return get().user.level;
  },

  getLevelProgress: () => {
    const user = get().user;
    const levels: LeaderLevel[] = ['bronze', 'silver', 'gold', 'platinum', 'diamond'];
    const currentLevelIndex = levels.indexOf(user.level);
    
    if (currentLevelIndex >= levels.length - 1) return 100;
    
    const currentMin = levelConfig[user.level].minCount;
    const nextLevel = levels[currentLevelIndex + 1];
    const nextMin = levelConfig[nextLevel].minCount;
    
    const progress = ((user.activityCount - currentMin) / (nextMin - currentMin)) * 100;
    return Math.min(Math.max(Math.round(progress), 0), 100);
  },

  generateMonthlyReport: (): MonthlyReport => {
    const report: MonthlyReport = {
      month: '2026年6月',
      totalActivities: 4,
      totalParticipants: 42,
      equipmentUsage: [
        { name: '帐篷', count: 4 },
        { name: '睡袋', count: 4 },
        { name: '炉头', count: 3 },
        { name: '头灯', count: 4 },
        { name: '登山杖', count: 2 },
        { name: '急救包', count: 4 },
      ],
      campRatings: [
        { name: '莫干山', rating: 4.6 },
        { name: '千岛湖', rating: 4.8 },
        { name: '崇明岛', rating: 4.3 },
        { name: '天目溪', rating: 4.5 },
      ],
      levelProgress: get().getLevelProgress()
    };

    set({ monthlyReport: report });
    console.log('[UserStore] Monthly report generated');
    return report;
  }
}));
