export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/breeding/index',
    'pages/monitor/index',
    'pages/harvest/index',
    'pages/mine/index',
    'pages/water-detail/index',
    'pages/shell-detail/index',
    'pages/nucleation-detail/index',
    'pages/harvest-detail/index',
    'pages/order-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0077B6',
    navigationBarTitleText: '珍珠养殖管理',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F8FAFC'
  },
  tabBar: {
    color: '#94A3B8',
    selectedColor: '#0077B6',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/breeding/index',
        text: '养殖'
      },
      {
        pagePath: 'pages/monitor/index',
        text: '监控'
      },
      {
        pagePath: 'pages/harvest/index',
        text: '采收'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
