import { Activity, Participant, JournalEntry, TimelineItem } from '@/types';
import { mockUsers } from './user';
import { getRecommendedEquipment } from '@/utils/equipment';

const generateParticipants = (count: number, includeLeader: boolean = true): Participant[] => {
  const participants: Participant[] = [];
  const shuffled = [...mockUsers].sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < count && i < shuffled.length; i++) {
    participants.push({
      id: `p-${i}`,
      user: shuffled[i],
      status: 'approved',
      isCheckedIn: i < Math.floor(count * 0.6)
    });
  }
  
  return participants;
};

const generateTimeline = (): TimelineItem[] => {
  return [
    {
      id: 't1',
      time: '08:00',
      title: '集合出发',
      description: '在指定地点集合，乘车前往目的地',
      type: 'info'
    },
    {
      id: 't2',
      time: '10:30',
      title: '到达营地',
      description: '抵达露营地，开始搭建帐篷',
      type: 'checkin'
    },
    {
      id: 't3',
      time: '12:00',
      title: '午餐时间',
      description: '分享美食，交流户外经验',
      type: 'info'
    },
    {
      id: 't4',
      time: '14:00',
      title: '徒步探索',
      description: '周边徒步，欣赏自然风光',
      type: 'info'
    },
    {
      id: 't5',
      time: '18:00',
      title: '晚餐BBQ',
      description: '烧烤晚宴，星空下的狂欢',
      type: 'info'
    },
    {
      id: 't6',
      time: '21:00',
      title: '篝火晚会',
      description: '围坐篝火，分享故事',
      type: 'info'
    }
  ];
};

const generateJournal = (): JournalEntry[] => {
  return [
    {
      id: 'j1',
      userId: 'user-2',
      userName: '山野行者',
      userAvatar: 'https://picsum.photos/id/91/200/200',
      date: '2024-06-15',
      content: '今天天气真不错，山顶的风景太美了！大家玩得都很开心。',
      photos: [
        'https://picsum.photos/id/1015/400/300',
        'https://picsum.photos/id/1018/400/300',
        'https://picsum.photos/id/1036/400/300'
      ]
    },
    {
      id: 'j2',
      userId: 'user-3',
      userName: '星空守望者',
      userAvatar: 'https://picsum.photos/id/177/200/200',
      date: '2024-06-15',
      content: '晚上的星空超级棒，拍了好多照片！下次还要来。',
      photos: [
        'https://picsum.photos/id/1039/400/300',
        'https://picsum.photos/id/1044/400/300'
      ]
    }
  ];
};

export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    title: '周末莫干山星空露营',
    destination: '浙江莫干山',
    startDate: '2026-07-05',
    endDate: '2026-07-06',
    maxParticipants: 20,
    currentParticipants: 12,
    weather: '晴转多云 22-28℃',
    description: '逃离城市喧嚣，来一场说走就走的星空露营之旅。莫干山以竹、泉、云和清、绿、冰、静的环境著称，是放松身心的绝佳去处。',
    leader: mockUsers[1],
    status: 'upcoming',
    participants: generateParticipants(12),
    equipmentList: getRecommendedEquipment('2026-07-05', '莫干山'),
    timeline: generateTimeline(),
    journal: [],
    coverImage: 'https://picsum.photos/id/1015/750/400'
  },
  {
    id: 'act-2',
    title: '千岛湖环湖露营大会',
    destination: '浙江千岛湖',
    startDate: '2026-07-12',
    endDate: '2026-07-14',
    maxParticipants: 30,
    currentParticipants: 25,
    weather: '晴 25-32℃',
    description: '千岛湖环湖三天两夜深度露营体验。游湖、钓鱼、烧烤，尽享湖光山色。',
    leader: mockUsers[2],
    status: 'upcoming',
    participants: generateParticipants(25),
    equipmentList: getRecommendedEquipment('2026-07-12', '千岛湖'),
    timeline: generateTimeline(),
    journal: [],
    coverImage: 'https://picsum.photos/id/1036/750/400'
  },
  {
    id: 'act-3',
    title: '黄山脚下轻露营',
    destination: '安徽黄山',
    startDate: '2026-06-20',
    endDate: '2026-06-22',
    maxParticipants: 15,
    currentParticipants: 15,
    weather: '多云 18-25℃',
    description: '黄山脚下的轻度露营体验，适合新手。周边有成熟的徒步路线，风景秀丽。',
    leader: mockUsers[3],
    status: 'ongoing',
    participants: generateParticipants(15),
    equipmentList: getRecommendedEquipment('2026-06-20', '黄山').map(e => ({ ...e, isPacked: Math.random() > 0.3 })),
    timeline: generateTimeline(),
    journal: generateJournal(),
    coverImage: 'https://picsum.photos/id/1018/750/400'
  },
  {
    id: 'act-4',
    title: '崇明岛亲子露营',
    destination: '上海崇明岛',
    startDate: '2026-06-01',
    endDate: '2026-06-02',
    maxParticipants: 25,
    currentParticipants: 20,
    weather: '晴 24-30℃',
    description: '专为家庭设计的亲子露营活动，有丰富的亲子游戏和自然教育内容。',
    leader: mockUsers[5],
    status: 'ended',
    participants: generateParticipants(20),
    equipmentList: getRecommendedEquipment('2026-06-01', '崇明岛').map(e => ({ ...e, isPacked: true })),
    timeline: generateTimeline(),
    journal: generateJournal(),
    ratings: {
      facility: 4.5,
      route: 4.2,
      average: 4.35,
      totalCount: 18
    },
    coverImage: 'https://picsum.photos/id/1039/750/400'
  },
  {
    id: 'act-5',
    title: '天目溪漂流露营',
    destination: '浙江天目溪',
    startDate: '2026-05-18',
    endDate: '2026-05-19',
    maxParticipants: 20,
    currentParticipants: 18,
    weather: '晴 26-33℃',
    description: '夏日清凉首选，漂流加露营的完美组合。天目溪水质清澈，两岸风景如画。',
    leader: mockUsers[4],
    status: 'ended',
    participants: generateParticipants(18),
    equipmentList: getRecommendedEquipment('2026-05-18', '天目溪').map(e => ({ ...e, isPacked: true })),
    timeline: generateTimeline(),
    journal: generateJournal(),
    ratings: {
      facility: 4.0,
      route: 4.7,
      average: 4.35,
      totalCount: 16
    },
    coverImage: 'https://picsum.photos/id/1044/750/400'
  },
  {
    id: 'act-6',
    title: '四明山秋日徒步露营',
    destination: '浙江四明山',
    startDate: '2026-10-18',
    endDate: '2026-10-19',
    maxParticipants: 16,
    currentParticipants: 8,
    weather: '晴 15-22℃',
    description: '秋日的四明山层林尽染，是徒步摄影的黄金季节。徒步难度适中，适合有一定基础的户外爱好者。',
    leader: mockUsers[1],
    status: 'upcoming',
    participants: generateParticipants(8),
    equipmentList: getRecommendedEquipment('2026-10-18', '四明山'),
    timeline: generateTimeline(),
    journal: [],
    coverImage: 'https://picsum.photos/id/1082/750/400'
  }
];

export const getActivityById = (id: string): Activity | undefined => {
  return mockActivities.find(act => act.id === id);
};

export const getMyActivities = (userId: string): Activity[] => {
  return mockActivities.filter(act => 
    act.leader.id === userId || 
    act.participants.some(p => p.user.id === userId)
  );
};
