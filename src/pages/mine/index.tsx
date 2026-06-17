import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { customers, orders } from '@/data/mockData';

const orderStatusMap = {
  pending: { text: '待付款', className: 'pending' },
  paid: { text: '待发货', className: 'paid' },
  shipped: { text: '已发货', className: 'shipped' },
  completed: { text: '已完成', className: 'completed' },
  cancelled: { text: '已取消', className: 'cancelled' }
};

const levelMap = {
  normal: { text: '普通会员', className: 'normal' },
  vip: { text: 'VIP会员', className: 'vip' },
  svip: { text: 'SVIP会员', className: 'svip' }
};

const channelMap = {
  live: { text: '直播', className: 'live' },
  online: { text: '电商', className: 'online' },
  offline: { text: '线下', className: 'offline' }
};

const MinePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'customer' | 'order'>('customer');
  const [refreshing, setRefreshing] = useState(false);

  usePullDownRefresh(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const totalCustomers = customers.length;
  const totalOrders = orders.length;
  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'paid' || o.status === 'shipped').length;

  const handleCustomerClick = (id: string) => {
    console.log('[Mine] 查看客户详情:', id);
    Taro.showToast({
      title: '客户详情功能开发中',
      icon: 'none'
    });
  };

  const handleOrderClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/order-detail/index?id=${id}`
    });
  };

  const handleMenuClick = (menu: string) => {
    console.log('[Mine] 点击菜单:', menu);
    Taro.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  };

  const renderCustomerList = () => (
    <View>
      {customers.slice(0, 5).map((customer) => {
        const level = levelMap[customer.level];
        return (
          <View
            key={customer.id}
            className={styles.customerCard}
            onClick={() => handleCustomerClick(customer.id)}
          >
            <View className={styles.customerHeader}>
              <View className={styles.customerInfo}>
                <View className={styles.customerAvatar}>
                  <Text>{customer.name.charAt(0)}</Text>
                </View>
                <View>
                  <Text className={styles.customerName}>{customer.name}</Text>
                  <Text className={styles.customerPhone}>{customer.phone}</Text>
                </View>
              </View>
              <View
                className={classnames(styles.levelBadge, styles[level.className])}
              >
                <Text>{level.text}</Text>
              </View>
            </View>
            <View className={styles.customerStats}>
              <Text className={styles.customerStatItem}>
                订单数:
                <Text className={styles.customerStatValue}>
                  {customer.totalOrders}
                </Text>
              </Text>
              <Text className={styles.customerStatItem}>
                累计消费:
                <Text className={styles.customerStatValue}>
                  ¥{customer.totalAmount.toLocaleString()}
                </Text>
              </Text>
              <Text className={styles.customerStatItem}>
                最近下单:
                <Text className={styles.customerStatValue}>
                  {customer.lastOrderTime}
                </Text>
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderOrderList = () => (
    <View>
      {orders.slice(0, 3).map((order) => {
        const status = orderStatusMap[order.status];
        const channel = channelMap[order.channel];
        return (
          <View
            key={order.id}
            className={styles.orderCard}
            onClick={() => handleOrderClick(order.id)}
          >
            <View className={styles.orderHeader}>
              <Text className={styles.orderNo}>
                <View
                  className={classnames(styles.channelTag, styles[channel.className])}
                >
                  <Text>{channel.text}</Text>
                </View>
                {order.orderNo}
              </Text>
              <Text
                className={classnames(styles.orderStatus, styles[status.className])}
              >
                {status.text}
              </Text>
            </View>
            <View className={styles.orderProducts}>
              {order.products.map((p, idx) => (
                <Text key={idx} className={styles.orderProduct}>
                  {p.name} x{p.quantity}
                </Text>
              ))}
            </View>
            <View className={styles.orderFooter}>
              <Text className={styles.orderDate}>{order.createTime}</Text>
              <Text className={styles.orderAmount}>
                ¥{order.totalAmount.toLocaleString()}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );

  return (
    <ScrollView scrollY className={styles.minePage}>
      {/* 用户头部 */}
      <View className={styles.userHeader}>
        <View className={styles.userInfo}>
          <View className={styles.avatar}>
            <Text>👤</Text>
          </View>
          <View className={styles.userDetail}>
            <Text className={styles.userName}>养殖户老张</Text>
            <Text className={styles.userRole}>珍珠养殖场 · 管理员</Text>
          </View>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{totalCustomers}</Text>
            <Text className={styles.statLabel}>客户数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{totalOrders}</Text>
            <Text className={styles.statLabel}>总订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>¥{totalSales.toLocaleString()}</Text>
            <Text className={styles.statLabel}>总销售额</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{pendingOrders}</Text>
            <Text className={styles.statLabel}>待处理</Text>
          </View>
        </View>
      </View>

      <View className={styles.content}>
        {/* 功能菜单 */}
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>常用功能</Text>
          </View>
          <View className={styles.menuList}>
            <View
              className={styles.menuItem}
              onClick={() => setActiveTab('customer')}
            >
              <View
                className={styles.menuIcon}
                style={{ background: 'rgba(0, 119, 182, 0.1)' }}
              >
                <Text>👥</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuText}>客户管理</Text>
                <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
                  <Text
                    className={styles.menuBadge}
                    style={{ display: activeTab === 'customer' ? 'none' : 'inline-block' }}
                  >
                    {totalCustomers}
                  </Text>
                  <Text className={styles.menuArrow}>{'>'}</Text>
                </View>
              </View>
            </View>
            <View
              className={styles.menuItem}
              onClick={() => setActiveTab('order')}
            >
              <View
                className={styles.menuIcon}
                style={{ background: 'rgba(239, 71, 111, 0.1)' }}
              >
                <Text>📦</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuText}>订单管理</Text>
                <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
                  <Text className={styles.menuBadge}>{pendingOrders}</Text>
                  <Text className={styles.menuArrow}>{'>'}</Text>
                </View>
              </View>
            </View>
            <View
              className={styles.menuItem}
              onClick={() => handleMenuClick('live')}
            >
              <View
                className={styles.menuIcon}
                style={{ background: 'rgba(231, 76, 60, 0.1)' }}
              >
                <Text>📺</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuText}>直播销售</Text>
                <Text className={styles.menuArrow}>{'>'}</Text>
              </View>
            </View>
            <View
              className={styles.menuItem}
              onClick={() => handleMenuClick('settings')}
            >
              <View
                className={styles.menuIcon}
                style={{ background: 'rgba(148, 163, 184, 0.2)' }}
              >
                <Text>⚙️</Text>
              </View>
              <View className={styles.menuContent}>
                <Text className={styles.menuText}>系统设置</Text>
                <Text className={styles.menuArrow}>{'>'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 客户/订单列表 */}
        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>
              {activeTab === 'customer' ? '最近客户' : '最近订单'}
            </Text>
            <Text className={styles.moreLink}>查看全部 {'>'}</Text>
          </View>
          {activeTab === 'customer' ? renderCustomerList() : renderOrderList()}
        </View>
      </View>
    </ScrollView>
  );
};

export default MinePage;
