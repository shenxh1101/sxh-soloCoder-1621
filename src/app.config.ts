export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/equipment/index',
    'pages/messages/index',
    'pages/mine/index',
    'pages/activity-detail/index',
    'pages/create-activity/index',
    'pages/activity-journal/index',
    'pages/activity-rating/index',
    'pages/monthly-report/index',
    'pages/leader-level/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#2E7D32',
    navigationBarTitleText: '露营管家',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F5F8F2'
  },
  tabBar: {
    color: '#8FA392',
    selectedColor: '#2E7D32',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '活动'
      },
      {
        pagePath: 'pages/equipment/index',
        text: '装备'
      },
      {
        pagePath: 'pages/messages/index',
        text: '消息'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
