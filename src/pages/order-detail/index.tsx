import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { orders } from '@/data/mockData';

const statusConfig = {
  pending: { icon: '⏳', text: '待付款', desc: '请尽快完成付款' },
  paid: { icon: '📦', text: '待发货', desc: '商家正在准备发货' },
  shipped: { icon: '🚚', text: '已发货', desc: '商品正在配送中' },
  completed: { icon: '✅', text: '已完成', desc: '订单已完成' },
  cancelled: { icon: '❌', text: '已取消', desc: '订单已取消' }
};

const channelMap = {
  live: { text: '直播', className: 'live' },
  online: { text: '电商', className: 'online' },
  offline: { text: '线下', className: 'offline' }
};

const productIcons: Record<string, string> = {
  '项链': '📿',
  '耳环': '💎',
  '吊坠': '💫',
  '戒指': '💍',
  '手链': '⌚'
};

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const [order, setOrder] = useState(orders[0]);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = orders.find((o) => o.id === id);
      if (found) {
        setOrder(found);
      }
    }
  }, [router.params.id]);

  const status = statusConfig[order.status];
  const channel = channelMap[order.channel];

  const totalProducts = order.products.reduce((sum, p) => sum + p.quantity, 0);

  const handleContact = () => {
    Taro.showToast({
      title: '联系客服功能开发中',
      icon: 'none'
    });
  };

  const handleAction = (action: string) => {
    Taro.showToast({
      title: `${action}功能开发中`,
      icon: 'none'
    });
  };

  const getProductIcon = (type: string) => {
    return productIcons[type] || '💎';
  };

  return (
    <View className={styles.orderDetailPage}>
      {/* 状态头部 */}
      <View className={styles.statusHeader}>
        <Text className={styles.statusIcon}>{status.icon}</Text>
        <Text className={styles.statusText}>{status.text}</Text>
        <Text className={styles.statusDesc}>{status.desc}</Text>
      </View>

      <ScrollView scrollY>
        <View className={styles.content}>
          {/* 物流信息 */}
          {order.status === 'shipped' && order.trackingNo && (
            <View className={styles.trackingInfo}>
              <Text className={styles.trackingIcon}>🚚</Text>
              <Text className={styles.trackingText}>
                商品正在配送中
              </Text>
              <Text className={styles.trackingNo}>{order.trackingNo}</Text>
            </View>
          )}

          {/* 订单信息 */}
          <View className={styles.card}>
            <Text className={styles.cardTitle}>订单信息</Text>
            <View className={styles.orderInfo}>
              <Text className={styles.orderLabel}>订单编号</Text>
              <Text className={styles.orderValue}>
                <View
                  className={classnames(styles.channelTag, styles[channel.className])}
                >
                  <Text>{channel.text}</Text>
                </View>
                {order.orderNo}
              </Text>
            </View>
            <View className={styles.orderInfo}>
              <Text className={styles.orderLabel}>下单时间</Text>
              <Text className={styles.orderValue}>{order.createTime}</Text>
            </View>
            {order.payTime && (
              <View className={styles.orderInfo}>
                <Text className={styles.orderLabel}>付款时间</Text>
                <Text className={styles.orderValue}>{order.payTime}</Text>
              </View>
            )}
            {order.shipTime && (
              <View className={styles.orderInfo}>
                <Text className={styles.orderLabel}>发货时间</Text>
                <Text className={styles.orderValue}>{order.shipTime}</Text>
              </View>
            )}
            {order.remarks && (
              <View className={styles.orderInfo}>
                <Text className={styles.orderLabel}>订单备注</Text>
                <Text className={styles.orderValue}>{order.remarks}</Text>
              </View>
            )}
          </View>

          {/* 商品信息 */}
          <View className={styles.card}>
            <Text className={styles.cardTitle}>
              商品信息
              <Text style={{ fontSize: '24rpx', color: '#94A3B8', fontWeight: 'normal', marginLeft: '8rpx' }}>
                共{totalProducts}件
              </Text>
            </Text>
            <View className={styles.productList}>
              {order.products.map((product) => (
                <View key={product.id} className={styles.productItem}>
                  <View className={styles.productIcon}>
                    <Text>{getProductIcon(product.type)}</Text>
                  </View>
                  <View className={styles.productInfo}>
                    <View>
                      <Text className={styles.productName}>{product.name}</Text>
                      <Text className={styles.productDesc}>
                        {product.pearlGrade}级珍珠 · {product.type}
                      </Text>
                    </View>
                    <View className={styles.productPriceRow}>
                      <Text className={styles.productPrice}>¥{product.price}</Text>
                      <Text className={styles.productQuantity}>x{product.quantity}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* 收货地址 */}
          {order.address && (
            <View className={styles.addressCard}>
              <Text className={styles.cardTitle}>收货地址</Text>
              <View className={styles.addressHeader}>
                <Text className={styles.addressIcon}>📍</Text>
                <View className={styles.addressContent}>
                  <View className={styles.addressName}>
                    <Text>{order.customerName}</Text>
                    <Text className={styles.addressPhone}>{order.customerPhone}</Text>
                  </View>
                  <Text className={styles.addressDetail}>{order.address}</Text>
                </View>
              </View>
            </View>
          )}

          {/* 价格明细 */}
          <View className={styles.card}>
            <Text className={styles.cardTitle}>价格明细</Text>
            <View className={styles.priceSummary}>
              <View className={styles.priceRow}>
                <Text>商品总价</Text>
                <Text>¥{order.totalAmount.toLocaleString()}</Text>
              </View>
              <View className={styles.priceRow}>
                <Text>运费</Text>
                <Text>免运费</Text>
              </View>
              <View className={classnames(styles.priceRow, styles.total)}>
                <Text className={styles.totalLabel}>实付款</Text>
                <Text className={styles.totalValue}>
                  ¥{order.totalAmount.toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 底部操作栏 */}
      <View className={styles.bottomBar}>
        <View className={styles.bottomPrice}>
          <Text>实付款:</Text>
          <Text className={styles.bottomPriceValue}>
            ¥{order.totalAmount.toLocaleString()}
          </Text>
        </View>
        <View className={styles.buttonGroup}>
          <Button
            className={classnames(styles.button, styles.outline)}
            onClick={handleContact}
          >
            联系客服
          </Button>
          {order.status === 'pending' && (
            <Button
              className={classnames(styles.button, styles.primary)}
              onClick={() => handleAction('付款')}
            >
              立即付款
            </Button>
          )}
          {order.status === 'shipped' && (
            <Button
              className={classnames(styles.button, styles.primary)}
              onClick={() => handleAction('确认收货')}
            >
              确认收货
            </Button>
          )}
          {order.status === 'completed' && (
            <Button
              className={classnames(styles.button, styles.primary)}
              onClick={() => handleAction('再次购买')}
            >
              再次购买
            </Button>
          )}
        </View>
      </View>
    </View>
  );
};

export default OrderDetailPage;
