import { create } from 'zustand';
import { Activity, CreateActivityForm, Equipment, Participant, JournalEntry, TimelineItem } from '@/types';
import { mockActivities, getActivityById } from '@/data/activities';
import { getRecommendedEquipment } from '@/utils/equipment';
import { currentUser } from '@/data/user';

interface ActivityState {
  activities: Activity[];
  currentActivity: Activity | null;
  setActivities: (activities: Activity[]) => void;
  setCurrentActivity: (activity: Activity | null) => void;
  loadActivity: (id: string) => void;
  createActivity: (form: CreateActivityForm) => Activity;
  applyActivity: (activityId: string) => boolean;
  approveApplication: (activityId: string, participantId: string) => void;
  rejectApplication: (activityId: string, participantId: string) => void;
  toggleEquipmentPacked: (activityId: string, equipmentId: string) => void;
  checkInParticipant: (activityId: string, participantId: string) => void;
  addJournal: (activityId: string, entry: Omit<JournalEntry, 'id'>) => void;
  addTimelineItem: (activityId: string, item: Omit<TimelineItem, 'id'>) => void;
  submitRating: (activityId: string, facility: number, route: number) => void;
}

export const useActivityStore = create<ActivityState>((set, get) => ({
  activities: mockActivities,
  currentActivity: null,

  setActivities: (activities) => set({ activities }),

  setCurrentActivity: (activity) => set({ currentActivity: activity }),

  loadActivity: (id) => {
    const activity = getActivityById(id);
    set({ currentActivity: activity || null });
  },

  createActivity: (form) => {
    const equipmentList = getRecommendedEquipment(form.startDate, form.destination).map(e => ({
      ...e,
      isPacked: false
    }));

    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: form.title,
      destination: form.destination,
      startDate: form.startDate,
      endDate: form.endDate,
      maxParticipants: form.maxParticipants,
      currentParticipants: 1,
      weather: form.weather || '晴',
      description: form.description,
      leader: currentUser,
      status: 'upcoming',
      participants: [
        {
          id: `p-${Date.now()}`,
          user: currentUser,
          status: 'approved',
          isCheckedIn: false
        }
      ],
      equipmentList,
      timeline: [
        {
          id: `t-${Date.now()}`,
          time: form.startDate,
          title: '活动创建',
          description: '活动已创建，开始招募队员',
          type: 'info'
        }
      ],
      journal: [],
      coverImage: 'https://picsum.photos/id/1015/750/400'
    };

    set((state) => ({
      activities: [newActivity, ...state.activities]
    }));

    console.log('[ActivityStore] Activity created:', newActivity.id);
    return newActivity;
  },

  applyActivity: (activityId) => {
    const state = get();
    const activity = state.activities.find(a => a.id === activityId);
    
    if (!activity) {
      console.error('[ActivityStore] Activity not found:', activityId);
      return false;
    }

    if (activity.currentParticipants >= activity.maxParticipants) {
      console.warn('[ActivityStore] Activity is full');
      return false;
    }

    const existingParticipant = activity.participants.find(
      p => p.user.id === currentUser.id
    );

    if (existingParticipant) {
      console.warn('[ActivityStore] Already applied');
      return false;
    }

    const newParticipant: Participant = {
      id: `p-${Date.now()}`,
      user: currentUser,
      status: 'pending',
      isCheckedIn: false
    };

    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? { ...a, participants: [...a.participants, newParticipant] }
          : a
      )
    }));

    console.log('[ActivityStore] Application submitted');
    return true;
  },

  approveApplication: (activityId, participantId) => {
    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? {
              ...a,
              currentParticipants: a.currentParticipants + 1,
              participants: a.participants.map(p =>
                p.id === participantId
                  ? { ...p, status: 'approved' as const }
                  : p
              )
            }
          : a
      )
    }));

    console.log('[ActivityStore] Application approved:', participantId);
  },

  rejectApplication: (activityId, participantId) => {
    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? {
              ...a,
              participants: a.participants.map(p =>
                p.id === participantId
                  ? { ...p, status: 'rejected' as const }
                  : p
              )
            }
          : a
      )
    }));

    console.log('[ActivityStore] Application rejected:', participantId);
  },

  toggleEquipmentPacked: (activityId, equipmentId) => {
    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? {
              ...a,
              equipmentList: a.equipmentList.map(e =>
                e.id === equipmentId
                  ? { ...e, isPacked: !e.isPacked }
                  : e
              )
            }
          : a
      )
    }));

    console.log('[ActivityStore] Equipment toggled:', equipmentId);
  },

  checkInParticipant: (activityId, participantId) => {
    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? {
              ...a,
              participants: a.participants.map(p =>
                p.id === participantId
                  ? { ...p, isCheckedIn: !p.isCheckedIn }
                  : p
              )
            }
          : a
      )
    }));

    console.log('[ActivityStore] Check-in toggled:', participantId);
  },

  addJournal: (activityId, entry) => {
    const newEntry: JournalEntry = {
      ...entry,
      id: `j-${Date.now()}`
    };

    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? { ...a, journal: [newEntry, ...a.journal] }
          : a
      )
    }));

    console.log('[ActivityStore] Journal added');
  },

  addTimelineItem: (activityId, item) => {
    const newItem: TimelineItem = {
      ...item,
      id: `t-${Date.now()}`
    };

    set((state) => ({
      activities: state.activities.map(a =>
        a.id === activityId
          ? { ...a, timeline: [...a.timeline, newItem] }
          : a
      )
    }));

    console.log('[ActivityStore] Timeline item added');
  },

  submitRating: (activityId, facility, route) => {
    set((state) => ({
      activities: state.activities.map(a => {
        if (a.id !== activityId) return a;
        
        const newAverage = (facility + route) / 2;
        
        if (a.ratings) {
          const totalCount = a.ratings.totalCount + 1;
          const average = ((a.ratings.average * a.ratings.totalCount) + newAverage) / totalCount;
          return {
            ...a,
            ratings: {
              facility: ((a.ratings.facility * a.ratings.totalCount) + facility) / totalCount,
              route: ((a.ratings.route * a.ratings.totalCount) + route) / totalCount,
              average: Math.round(average * 10) / 10,
              totalCount
            }
          };
        }
        
        return {
          ...a,
          ratings: {
            facility,
            route,
            average: Math.round(newAverage * 10) / 10,
            totalCount: 1
          }
        };
      })
    }));

    console.log('[ActivityStore] Rating submitted');
  }
}));
