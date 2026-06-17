import type {
  WaterArea,
  Shell,
  NucleationRecord,
  Cage,
  WaterQualityRecord,
  HarvestRecord,
  PearlGrade,
  ProcessingRecord,
  Order,
  Customer,
  DashboardStats,
  QuickAction
} from '@/types';

// 水域数据
export const waterAreas: WaterArea[] = [
  {
    id: 'wa001',
    name: '东海一号养殖场',
    location: '浙江省舟山市普陀区',
    area: 500,
    depth: 15,
    type: '海域',
    temperature: 24.5,
    dissolvedOxygen: 7.2,
    ph: 8.1,
    status: 'normal',
    createdAt: '2023-03-15',
    description: '深海养殖区，水质优良，适合高档珍珠养殖'
  },
  {
    id: 'wa002',
    name: '南湖养殖基地',
    location: '浙江省嘉兴市南湖区',
    area: 200,
    depth: 8,
    type: '淡水湖',
    temperature: 26.8,
    dissolvedOxygen: 6.5,
    ph: 7.5,
    status: 'normal',
    createdAt: '2023-06-20',
    description: '淡水珍珠养殖基地，产量稳定'
  },
  {
    id: 'wa003',
    name: '西海岸养殖区',
    location: '福建省厦门市同安区',
    area: 350,
    depth: 12,
    type: '海域',
    temperature: 25.3,
    dissolvedOxygen: 5.8,
    ph: 8.0,
    status: 'warning',
    createdAt: '2024-01-10',
    description: '新进养殖区，溶氧偏低需要关注'
  },
  {
    id: 'wa004',
    name: '北塘生态养殖场',
    location: '江苏省苏州市吴江区',
    area: 150,
    depth: 6,
    type: '池塘',
    temperature: 28.1,
    dissolvedOxygen: 7.8,
    ph: 7.8,
    status: 'normal',
    createdAt: '2023-09-01',
    description: '生态养殖池塘，高品质淡水珠'
  },
  {
    id: 'wa005',
    name: '南沙深水养殖区',
    location: '广东省广州市南沙区',
    area: 800,
    depth: 20,
    type: '海域',
    temperature: 27.5,
    dissolvedOxygen: 6.9,
    ph: 8.2,
    status: 'normal',
    createdAt: '2022-12-01',
    description: '大型深水养殖场，南洋珠养殖基地'
  }
];

// 母贝数据
export const shells: Shell[] = [
  {
    id: 'sh001',
    species: '马氏珠母贝',
    batchNo: 'MB202403001',
    quantity: 50000,
    age: 8,
    weight: 25,
    healthStatus: 'healthy',
    fatteningDays: 60,
    waterAreaId: 'wa001',
    waterAreaName: '东海一号养殖场',
    purchaseDate: '2024-03-15',
    expectedNucleationDate: '2024-06-15',
    notes: '优质种苗，育肥良好，准备插核'
  },
  {
    id: 'sh002',
    species: '三角帆蚌',
    batchNo: 'MB202405002',
    quantity: 30000,
    age: 12,
    weight: 180,
    healthStatus: 'healthy',
    fatteningDays: 90,
    waterAreaId: 'wa002',
    waterAreaName: '南湖养殖基地',
    purchaseDate: '2024-05-10',
    expectedNucleationDate: '2024-08-10',
    notes: '淡水蚌，生长状况良好'
  },
  {
    id: 'sh003',
    species: '白蝶贝',
    batchNo: 'MB202402003',
    quantity: 10000,
    age: 24,
    weight: 800,
    healthStatus: 'normal',
    fatteningDays: 120,
    waterAreaId: 'wa005',
    waterAreaName: '南沙深水养殖区',
    purchaseDate: '2024-02-20',
    expectedNucleationDate: '2024-07-20',
    notes: '大型白蝶贝，用于南洋珠养殖'
  },
  {
    id: 'sh004',
    species: '马氏珠母贝',
    batchNo: 'MB202404004',
    quantity: 45000,
    age: 6,
    weight: 18,
    healthStatus: 'sick',
    fatteningDays: 30,
    waterAreaId: 'wa003',
    waterAreaName: '西海岸养殖区',
    purchaseDate: '2024-04-05',
    expectedNucleationDate: '2024-09-05',
    notes: '部分感染，需隔离观察'
  },
  {
    id: 'sh005',
    species: '褶纹冠蚌',
    batchNo: 'MB202401005',
    quantity: 20000,
    age: 10,
    weight: 150,
    healthStatus: 'healthy',
    fatteningDays: 75,
    waterAreaId: 'wa004',
    waterAreaName: '北塘生态养殖场',
    purchaseDate: '2024-01-20',
    expectedNucleationDate: '2024-05-20',
    notes: '生态养殖，品质优良'
  }
];

// 插核记录
export const nucleationRecords: NucleationRecord[] = [
  {
    id: 'nu001',
    batchNo: 'CH202405001',
    shellBatchNo: 'MB202403001',
    shellQuantity: 48000,
    operator: '李师傅',
    nucleationDate: '2024-05-15',
    cageId: 'cage001',
    waterAreaId: 'wa001',
    waterAreaName: '东海一号养殖场',
    position: 'A区-12排',
    depth: 8,
    expectedHarvestDate: '2025-05-15',
    status: 'culturing',
    progress: 35,
    notes: '第一批插核，手术成功率95%'
  },
  {
    id: 'nu002',
    batchNo: 'CH202403002',
    shellBatchNo: 'MB202309002',
    shellQuantity: 28000,
    operator: '王师傅',
    nucleationDate: '2024-03-20',
    cageId: 'cage002',
    waterAreaId: 'wa002',
    waterAreaName: '南湖养殖基地',
    position: 'B区-8排',
    depth: 5,
    expectedHarvestDate: '2025-03-20',
    status: 'culturing',
    progress: 55,
    notes: '淡水珠养殖，生长良好'
  },
  {
    id: 'nu003',
    batchNo: 'CH202401003',
    shellBatchNo: 'MB202307003',
    shellQuantity: 8000,
    operator: '张师傅',
    nucleationDate: '2024-01-10',
    cageId: 'cage003',
    waterAreaId: 'wa005',
    waterAreaName: '南沙深水养殖区',
    position: 'C区-15排',
    depth: 15,
    expectedHarvestDate: '2026-01-10',
    status: 'culturing',
    progress: 22,
    notes: '南洋珠养殖，周期较长'
  },
  {
    id: 'nu004',
    batchNo: 'CH202402004',
    shellBatchNo: 'MB202311004',
    shellQuantity: 35000,
    operator: '李师傅',
    nucleationDate: '2024-02-28',
    cageId: 'cage004',
    waterAreaId: 'wa001',
    waterAreaName: '东海一号养殖场',
    position: 'A区-20排',
    depth: 10,
    expectedHarvestDate: '2025-02-28',
    status: 'ready',
    progress: 95,
    notes: '接近采收期，珍珠饱满'
  },
  {
    id: 'nu005',
    batchNo: 'CH202406005',
    shellBatchNo: 'MB202401005',
    shellQuantity: 18000,
    operator: '赵师傅',
    nucleationDate: '2024-06-01',
    cageId: 'cage005',
    waterAreaId: 'wa004',
    waterAreaName: '北塘生态养殖场',
    position: 'D区-5排',
    depth: 4,
    expectedHarvestDate: '2025-06-01',
    status: 'culturing',
    progress: 15,
    notes: '生态养殖，无核珠为主'
  }
];

// 网笼数据
export const cages: Cage[] = [
  { id: 'cage001', cageNo: 'WL-A001', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', position: 'A区-12排', depth: 8, capacity: 10000, currentCount: 9600, nucleationDate: '2024-05-15', status: 'culturing' },
  { id: 'cage002', cageNo: 'WL-B002', waterAreaId: 'wa002', waterAreaName: '南湖养殖基地', position: 'B区-8排', depth: 5, capacity: 8000, currentCount: 7200, nucleationDate: '2024-03-20', status: 'culturing' },
  { id: 'cage003', cageNo: 'WL-C003', waterAreaId: 'wa005', waterAreaName: '南沙深水养殖区', position: 'C区-15排', depth: 15, capacity: 3000, currentCount: 2400, nucleationDate: '2024-01-10', status: 'culturing' },
  { id: 'cage004', cageNo: 'WL-A004', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', position: 'A区-20排', depth: 10, capacity: 10000, currentCount: 9800, nucleationDate: '2024-02-28', status: 'culturing' },
  { id: 'cage005', cageNo: 'WL-D005', waterAreaId: 'wa004', waterAreaName: '北塘生态养殖场', position: 'D区-5排', depth: 4, capacity: 5000, currentCount: 4500, nucleationDate: '2024-06-01', status: 'culturing' },
  { id: 'cage006', cageNo: 'WL-A006', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', position: 'B区-3排', depth: 9, capacity: 10000, currentCount: 0, nucleationDate: '', status: 'empty' }
];

// 水质监测记录（最近7天）
export const waterQualityRecords: WaterQualityRecord[] = [
  { id: 'wq001', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-17 08:00', temperature: 24.5, dissolvedOxygen: 7.2, ph: 8.1, salinity: 32.5, turbidity: 5, ammoniaNitrogen: 0.02 },
  { id: 'wq002', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-16 08:00', temperature: 24.2, dissolvedOxygen: 7.0, ph: 8.0, salinity: 32.3, turbidity: 6, ammoniaNitrogen: 0.03 },
  { id: 'wq003', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-15 08:00', temperature: 23.8, dissolvedOxygen: 7.5, ph: 8.1, salinity: 32.6, turbidity: 4, ammoniaNitrogen: 0.01 },
  { id: 'wq004', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-14 08:00', temperature: 24.0, dissolvedOxygen: 7.3, ph: 8.0, salinity: 32.4, turbidity: 5, ammoniaNitrogen: 0.02 },
  { id: 'wq005', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-13 08:00', temperature: 24.3, dissolvedOxygen: 7.1, ph: 8.1, salinity: 32.5, turbidity: 7, ammoniaNitrogen: 0.02 },
  { id: 'wq006', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-12 08:00', temperature: 24.1, dissolvedOxygen: 6.9, ph: 8.0, salinity: 32.2, turbidity: 6, ammoniaNitrogen: 0.03 },
  { id: 'wq007', waterAreaId: 'wa001', waterAreaName: '东海一号养殖场', recordTime: '2024-06-11 08:00', temperature: 23.9, dissolvedOxygen: 7.4, ph: 8.1, salinity: 32.7, turbidity: 5, ammoniaNitrogen: 0.02 }
];

// 珍珠分级标准
export const pearlGrades: PearlGrade[] = [
  { grade: 'AAAA', name: '顶级', quantity: 0, weight: 0, luster: '极强', roundness: '正圆', size: '9mm以上', price: 800 },
  { grade: 'AAA', name: '特级', quantity: 0, weight: 0, luster: '强', roundness: '正圆', size: '8-9mm', price: 500 },
  { grade: 'AA', name: '一级', quantity: 0, weight: 0, luster: '中强', roundness: '近圆', size: '7-8mm', price: 280 },
  { grade: 'A', name: '二级', quantity: 0, weight: 0, luster: '中', roundness: '近圆', size: '6-7mm', price: 120 },
  { grade: 'B', name: '三级', quantity: 0, weight: 0, luster: '弱', roundness: '椭圆', size: '6mm以下', price: 50 }
];

// 采收记录
export const harvestRecords: HarvestRecord[] = [
  {
    id: 'hv001',
    batchNo: 'CS202406001',
    nucleationBatchNo: 'CH202402004',
    harvestDate: '2024-06-10',
    waterAreaId: 'wa001',
    waterAreaName: '东海一号养殖场',
    shellQuantity: 9500,
    pearlQuantity: 12350,
    pearlWeight: 1852.5,
    survivalRate: 95.2,
    operator: '李师傅',
    status: 'completed',
    grades: [
      { grade: 'AAAA', name: '顶级', quantity: 617, weight: 148, luster: '极强', roundness: '正圆', size: '9mm以上', price: 800 },
      { grade: 'AAA', name: '特级', quantity: 2470, weight: 463, luster: '强', roundness: '正圆', size: '8-9mm', price: 500 },
      { grade: 'AA', name: '一级', quantity: 4940, weight: 741, luster: '中强', roundness: '近圆', size: '7-8mm', price: 280 },
      { grade: 'A', name: '二级', quantity: 3705, weight: 426, luster: '中', roundness: '近圆', size: '6-7mm', price: 120 },
      { grade: 'B', name: '三级', quantity: 618, weight: 74.5, luster: '弱', roundness: '椭圆', size: '6mm以下', price: 50 }
    ]
  },
  {
    id: 'hv002',
    batchNo: 'CS202405002',
    nucleationBatchNo: 'CH202306002',
    harvestDate: '2024-05-25',
    waterAreaId: 'wa002',
    waterAreaName: '南湖养殖基地',
    shellQuantity: 7200,
    pearlQuantity: 18000,
    pearlWeight: 2160,
    survivalRate: 90.0,
    operator: '王师傅',
    status: 'completed',
    grades: [
      { grade: 'AAAA', name: '顶级', quantity: 540, weight: 108, luster: '极强', roundness: '正圆', size: '9mm以上', price: 800 },
      { grade: 'AAA', name: '特级', quantity: 2700, weight: 432, luster: '强', roundness: '正圆', size: '8-9mm', price: 500 },
      { grade: 'AA', name: '一级', quantity: 5400, weight: 756, luster: '中强', roundness: '近圆', size: '7-8mm', price: 280 },
      { grade: 'A', name: '二级', quantity: 6480, weight: 648, luster: '中', roundness: '近圆', size: '6-7mm', price: 120 },
      { grade: 'B', name: '三级', quantity: 2880, weight: 216, luster: '弱', roundness: '椭圆', size: '6mm以下', price: 50 }
    ]
  },
  {
    id: 'hv003',
    batchNo: 'CS202406003',
    nucleationBatchNo: 'CH202401003',
    harvestDate: '2024-06-15',
    waterAreaId: 'wa004',
    waterAreaName: '北塘生态养殖场',
    shellQuantity: 4500,
    pearlQuantity: 5850,
    pearlWeight: 877.5,
    survivalRate: 92.5,
    operator: '赵师傅',
    status: 'grading',
    grades: []
  }
];

// 加工记录
export const processingRecords: ProcessingRecord[] = [
  { id: 'pr001', batchNo: 'JG202406001', productType: '项链', name: '经典珍珠项链', quantity: 200, pearlGrade: 'AAA', pearlQuantity: 6000, startDate: '2024-06-01', endDate: '2024-06-20', operator: '陈师傅', status: 'processing', cost: 15000 },
  { id: 'pr002', batchNo: 'JG202405002', productType: '耳环', name: '珍珠耳钉套装', quantity: 500, pearlGrade: 'AA', pearlQuantity: 1000, startDate: '2024-05-15', endDate: '2024-06-05', operator: '陈师傅', status: 'completed', cost: 8000 },
  { id: 'pr003', batchNo: 'JG202406003', productType: '吊坠', name: '单珠吊坠', quantity: 300, pearlGrade: 'AAAA', pearlQuantity: 300, startDate: '2024-06-10', endDate: '2024-07-01', operator: '林师傅', status: 'processing', cost: 12000 },
  { id: 'pr004', batchNo: 'JG202404004', productType: '戒指', name: '珍珠戒指', quantity: 400, pearlGrade: 'AA', pearlQuantity: 400, startDate: '2024-04-20', endDate: '2024-05-15', operator: '陈师傅', status: 'completed', cost: 6000 }
];

// 订单数据
export const orders: Order[] = [
  {
    id: 'ord001',
    orderNo: 'DD20240617001',
    customerId: 'cust001',
    customerName: '张女士',
    customerPhone: '138****1234',
    products: [
      { id: 'op001', name: '经典珍珠项链', type: '项链', pearlGrade: 'AAA', price: 2999, quantity: 1 },
      { id: 'op002', name: '珍珠耳钉套装', type: '耳环', pearlGrade: 'AA', price: 599, quantity: 2 }
    ],
    totalAmount: 4197,
    status: 'shipped',
    channel: 'live',
    createTime: '2024-06-17 10:30:00',
    payTime: '2024-06-17 10:35:00',
    shipTime: '2024-06-17 14:00:00',
    address: '北京市朝阳区xxx街道xxx小区',
    trackingNo: 'SF1234567890',
    remarks: '请妥善包装，作为礼物送人'
  },
  {
    id: 'ord002',
    orderNo: 'DD20240616002',
    customerId: 'cust002',
    customerName: '李先生',
    customerPhone: '139****5678',
    products: [
      { id: 'op003', name: '单珠吊坠', type: '吊坠', pearlGrade: 'AAAA', price: 5888, quantity: 1 }
    ],
    totalAmount: 5888,
    status: 'paid',
    channel: 'online',
    createTime: '2024-06-16 20:15:00',
    payTime: '2024-06-16 20:18:00',
    shipTime: '',
    address: '上海市浦东新区xxx路xxx号',
    trackingNo: '',
    remarks: ''
  },
  {
    id: 'ord003',
    orderNo: 'DD20240615003',
    customerId: 'cust003',
    customerName: '王女士',
    customerPhone: '137****9012',
    products: [
      { id: 'op004', name: '珍珠戒指', type: '戒指', pearlGrade: 'AA', price: 399, quantity: 1 },
      { id: 'op005', name: '珍珠耳钉套装', type: '耳环', pearlGrade: 'AA', price: 599, quantity: 1 }
    ],
    totalAmount: 998,
    status: 'completed',
    channel: 'live',
    createTime: '2024-06-15 19:00:00',
    payTime: '2024-06-15 19:05:00',
    shipTime: '2024-06-16 10:00:00',
    address: '广州市天河区xxx街xxx号',
    trackingNo: 'YT9876543210',
    remarks: '直播间秒杀订单'
  },
  {
    id: 'ord004',
    orderNo: 'DD20240617004',
    customerId: 'cust004',
    customerName: '陈女士',
    customerPhone: '136****3456',
    products: [
      { id: 'op006', name: '经典珍珠项链', type: '项链', pearlGrade: 'AAA', price: 2999, quantity: 1 }
    ],
    totalAmount: 2999,
    status: 'pending',
    channel: 'online',
    createTime: '2024-06-17 09:20:00',
    payTime: '',
    shipTime: '',
    address: '深圳市南山区xxx大道xxx号',
    trackingNo: '',
    remarks: '等待付款'
  },
  {
    id: 'ord005',
    orderNo: 'DD20240614005',
    customerId: 'cust005',
    customerName: '刘先生',
    customerPhone: '135****7890',
    products: [
      { id: 'op007', name: '珍珠手链', type: '手链', pearlGrade: 'AA', price: 899, quantity: 2 }
    ],
    totalAmount: 1798,
    status: 'completed',
    channel: 'offline',
    createTime: '2024-06-14 15:30:00',
    payTime: '2024-06-14 15:30:00',
    shipTime: '',
    address: '门店自提',
    trackingNo: '',
    remarks: '门店客户'
  }
];

// 客户数据
export const customers: Customer[] = [
  { id: 'cust001', name: '张女士', phone: '138****1234', level: 'vip', totalOrders: 12, totalAmount: 15680, createTime: '2023-08-15', lastOrderTime: '2024-06-17', address: '北京市朝阳区xxx街道xxx小区', notes: '老客户，喜欢直播购物' },
  { id: 'cust002', name: '李先生', phone: '139****5678', level: 'svip', totalOrders: 28, totalAmount: 68500, createTime: '2023-03-20', lastOrderTime: '2024-06-16', address: '上海市浦东新区xxx路xxx号', notes: '高端客户，定制需求多' },
  { id: 'cust003', name: '王女士', phone: '137****9012', level: 'normal', totalOrders: 3, totalAmount: 2180, createTime: '2024-05-10', lastOrderTime: '2024-06-15', address: '广州市天河区xxx街xxx号', notes: '新客户，直播间转化' },
  { id: 'cust004', name: '陈女士', phone: '136****3456', level: 'normal', totalOrders: 1, totalAmount: 2999, createTime: '2024-06-17', lastOrderTime: '2024-06-17', address: '深圳市南山区xxx大道xxx号', notes: '新注册用户' },
  { id: 'cust005', name: '刘先生', phone: '135****7890', level: 'vip', totalOrders: 8, totalAmount: 8900, createTime: '2023-12-01', lastOrderTime: '2024-06-14', address: '门店自提', notes: '线下门店客户' },
  { id: 'cust006', name: '赵女士', phone: '134****2345', level: 'normal', totalOrders: 2, totalAmount: 1560, createTime: '2024-04-18', lastOrderTime: '2024-06-10', address: '杭州市西湖区xxx路xxx号', notes: '电商平台客户' },
  { id: 'cust007', name: '孙先生', phone: '133****6789', level: 'vip', totalOrders: 15, totalAmount: 23400, createTime: '2023-10-25', lastOrderTime: '2024-06-12', address: '成都市锦江区xxx街xxx号', notes: '忠实客户' }
];

// 首页统计数据
export const dashboardStats: DashboardStats = {
  totalWaterAreas: 5,
  totalShells: 163000,
  culturingCages: 5,
  totalPearlWeight: 4890,
  todayHarvest: 877.5,
  monthSales: 15872,
  pendingOrders: 2,
  activeCustomers: 7
};

// 快捷操作
export const quickActions: QuickAction[] = [
  { id: 'qa001', name: '水域台账', icon: 'water', color: '#0077B6', page: '/pages/breeding/index' },
  { id: 'qa002', name: '母贝管理', icon: 'shell', color: '#00B4D8', page: '/pages/breeding/index' },
  { id: 'qa003', name: '插核育珠', icon: 'nucleus', color: '#06D6A0', page: '/pages/breeding/index' },
  { id: 'qa004', name: '养殖监控', icon: 'monitor', color: '#FFD166', page: '/pages/monitor/index' },
  { id: 'qa005', name: '采收分级', icon: 'harvest', color: '#EF476F', page: '/pages/harvest/index' },
  { id: 'qa006', name: '加工销售', icon: 'process', color: '#9B59B6', page: '/pages/harvest/index' },
  { id: 'qa007', name: '客户管理', icon: 'customer', color: '#F39C12', page: '/pages/mine/index' },
  { id: 'qa008', name: '直播销售', icon: 'live', color: '#E74C3C', page: '/pages/mine/index' }
];
