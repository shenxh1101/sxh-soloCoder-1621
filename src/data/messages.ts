import { Message } from '@/types';

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    type: 'apply',
    title: '新的入队申请',
    content: '背包客阿明申请加入"周末莫干山星空露营"',
    time: '2026-06-18 14:30',
    isRead: false,
    activityId: 'act-1',
    activityTitle: '周末莫干山星空露营'
  },
  {
    id: 'msg-2',
    type: 'apply',
    title: '新的入队申请',
    content: '自然爱好者申请加入"千岛湖环湖露营大会"',
    time: '2026-06-17 10:15',
    isRead: false,
    activityId: 'act-2',
    activityTitle: '千岛湖环湖露营大会'
  },
  {
    id: 'msg-3',
    type: 'reminder',
    title: '出发前打包提醒',
    content: '"黄山脚下轻露营"明天就要出发啦，别忘了检查装备哦！',
    time: '2026-06-19 09:00',
    isRead: true,
    activityId: 'act-3',
    activityTitle: '黄山脚下轻露营'
  },
  {
    id: 'msg-4',
    type: 'approval',
    title: '入队申请已通过',
    content: '恭喜你！"千岛湖环湖露营大会"申请已通过领队审批',
    time: '2026-06-16 16:45',
    isRead: true,
    activityId: 'act-2',
    activityTitle: '千岛湖环湖露营大会'
  },
  {
    id: 'msg-5',
    type: 'system',
    title: '等级提升通知',
    content: '恭喜你晋升为黄金领队！享受更多专属权益',
    time: '2026-06-10 10:00',
    isRead: true
  },
  {
    id: 'msg-6',
    type: 'system',
    title: '6月活动报告已生成',
    content: '你的6月户外活动报告已生成，点击查看详情',
    time: '2026-06-01 08:00',
    isRead: true
  },
  {
    id: 'msg-7',
    type: 'reminder',
    title: '出发前打包提醒',
    content: '"周末莫干山星空露营"还有2天出发，快准备装备吧！',
    time: '2026-06-18 20:00',
    isRead: false,
    activityId: 'act-1',
    activityTitle: '周末莫干山星空露营'
  }
];
