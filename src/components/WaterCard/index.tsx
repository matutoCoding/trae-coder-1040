import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import type { WaterArea } from '@/types';

interface WaterCardProps {
  water: WaterArea;
  onClick?: () => void;
}

const statusMap = {
  normal: { text: '正常', className: 'normal' },
  warning: { text: '预警', className: 'warning' },
  danger: { text: '危险', className: 'danger' }
};

const WaterCard: React.FC<WaterCardProps> = ({ water, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/water-detail/index?id=${water.id}`
      });
    }
  };

  const status = statusMap[water.status];

  return (
    <View className={styles.waterCard} onClick={handleClick}>
      <View className={styles.cardHeader}>
        <Text className={styles.cardTitle}>{water.name}</Text>
        <View className={classnames(styles.statusBadge, styles[status.className])}>
          <Text>{status.text}</Text>
        </View>
      </View>
      <View className={styles.cardLocation}>
        <Text>📍</Text>
        <Text>{water.location}</Text>
      </View>
      <View className={styles.cardInfo}>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>水域面积</Text>
          <View className={styles.infoValue}>
            <Text>{water.area}</Text>
            <Text className={styles.unit}>亩</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>平均深度</Text>
          <View className={styles.infoValue}>
            <Text>{water.depth}</Text>
            <Text className={styles.unit}>米</Text>
          </View>
        </View>
        <View className={styles.infoItem}>
          <Text className={styles.infoLabel}>水域类型</Text>
          <View className={styles.infoValue}>
            <Text>{water.type}</Text>
          </View>
        </View>
      </View>
      <View className={styles.metricsRow}>
        <View className={styles.metricItem}>
          <Text className={styles.metricValue}>{water.temperature}°C</Text>
          <Text className={styles.metricLabel}>水温</Text>
        </View>
        <View className={styles.metricItem}>
          <Text className={styles.metricValue}>{water.dissolvedOxygen}</Text>
          <Text className={styles.metricLabel}>溶氧(mg/L)</Text>
        </View>
        <View className={styles.metricItem}>
          <Text className={styles.metricValue}>PH {water.ph}</Text>
          <Text className={styles.metricLabel}>酸碱度</Text>
        </View>
      </View>
    </View>
  );
};

export default WaterCard;
