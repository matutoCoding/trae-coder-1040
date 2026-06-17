// 水域档案
export interface WaterArea {
  id: string;
  name: string;
  location: string;
  area: number; // 面积（亩）
  depth: number; // 平均深度（米）
  type: string; // 类型：海域/淡水湖/池塘
  temperature: number; // 当前水温
  dissolvedOxygen: number; // 溶氧量 mg/L
  ph: number; // PH值
  status: 'normal' | 'warning' | 'danger';
  createdAt: string;
  description: string;
}

// 母贝
export interface Shell {
  id: string;
  species: string; // 品种
  batchNo: string; // 批次号
  quantity: number; // 数量
  age: number; // 月龄
  weight: number; // 平均重量（克）
  healthStatus: 'healthy' | 'normal' | 'sick';
  fatteningDays: number; // 育肥天数
  waterAreaId: string;
  waterAreaName: string;
  purchaseDate: string;
  expectedNucleationDate: string;
  notes: string;
}

// 插核记录
export interface NucleationRecord {
  id: string;
  batchNo: string;
  shellBatchNo: string;
  shellQuantity: number; // 插核母贝数量
  operator: string; // 操作人员
  nucleationDate: string; // 插核日期
  cageId: string; // 网笼编号
  waterAreaId: string;
  waterAreaName: string;
  position: string; // 吊养位置
  depth: number; // 吊养深度（米）
  expectedHarvestDate: string; // 预计采收日期
  status: 'nucleating' | 'culturing' | 'ready' | 'harvested';
  progress: number; // 育珠进度百分比
  notes: string;
}

// 网笼
export interface Cage {
  id: string;
  cageNo: string;
  waterAreaId: string;
  waterAreaName: string;
  position: string;
  depth: number;
  capacity: number;
  currentCount: number;
  nucleationDate: string;
  status: 'empty' | 'culturing' | 'harvesting';
}

// 水质监测记录
export interface WaterQualityRecord {
  id: string;
  waterAreaId: string;
  waterAreaName: string;
  recordTime: string;
  temperature: number;
  dissolvedOxygen: number;
  ph: number;
  salinity: number; // 盐度
  turbidity: number; // 浊度
  ammoniaNitrogen: number; // 氨氮
}

// 采收记录
export interface HarvestRecord {
  id: string;
  batchNo: string;
  nucleationBatchNo: string;
  harvestDate: string;
  waterAreaId: string;
  waterAreaName: string;
  shellQuantity: number; // 采收母贝数量
  pearlQuantity: number; // 珍珠总数量
  pearlWeight: number; // 珍珠总重量（克）
  survivalRate: number; // 成活率 %
  operator: string;
  status: 'harvesting' | 'grading' | 'completed';
  grades: PearlGrade[];
}

// 珍珠分级
export interface PearlGrade {
  grade: 'AAAA' | 'AAA' | 'AA' | 'A' | 'B';
  name: string;
  quantity: number;
  weight: number;
  luster: string; // 光泽
  roundness: string; // 圆度
  size: string; // 尺寸范围
  price: number; // 单价（元/克）
}

// 加工记录
export interface ProcessingRecord {
  id: string;
  batchNo: string;
  productType: string; // 产品类型：项链/耳环/戒指/吊坠
  name: string;
  quantity: number;
  pearlGrade: string;
  pearlQuantity: number; // 用珠数量
  startDate: string;
  endDate: string;
  operator: string;
  status: 'processing' | 'completed';
  cost: number;
}

// 订单
export interface Order {
  id: string;
  orderNo: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  products: OrderProduct[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  channel: 'live' | 'online' | 'offline'; // 渠道：直播/电商/线下
  createTime: string;
  payTime: string;
  shipTime: string;
  address: string;
  trackingNo: string;
  remarks: string;
}

export interface OrderProduct {
  id: string;
  name: string;
  type: string;
  pearlGrade: string;
  price: number;
  quantity: number;
}

// 客户
export interface Customer {
  id: string;
  name: string;
  phone: string;
  level: 'normal' | 'vip' | 'svip';
  totalOrders: number;
  totalAmount: number;
  createTime: string;
  lastOrderTime: string;
  address: string;
  notes: string;
}

// 统计数据
export interface DashboardStats {
  totalWaterAreas: number;
  totalShells: number;
  culturingCages: number;
  totalPearlWeight: number;
  todayHarvest: number;
  monthSales: number;
  pendingOrders: number;
  activeCustomers: number;
}

// 快捷操作
export interface QuickAction {
  id: string;
  name: string;
  icon: string;
  color: string;
  page: string;
}
