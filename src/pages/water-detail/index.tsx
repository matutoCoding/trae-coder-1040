import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { waterAreas, waterQualityRecords } from '@/data/mockData';
import SimpleChart from '@/components/SimpleChart';

const WaterDetailPage: React.FC = () => {
  const router = useRouter();
  const [water, setWater] = useState(waterAreas[0]);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = waterAreas.find((w) => w.id === id);
      if (found) {
        setWater(found);
      }
    }
  }, [router.params.id]);

  const statusText = {
    normal: '水质正常',
    warning: '水质预警',
    danger: '水质异常'
  }[water.status];

  const chartData = waterQualityRecords
    .filter((r) => r.waterAreaId === water.id)
    .sort((a, b) => new Date(a.recordTime).getTime() - new Date(b.recordTime).getTime())
    .slice(-7)
    .map((r) => {
      const date = new Date(r.recordTime);
      return {
        label: `${date.getMonth() + 1}/${date.getDate()}`,
        value: r.dissolvedOxygen
      };
    });

  const metrics = [
    { key: 'temperature', label: '水温', value: water.temperature, unit: '°C', icon: '🌡️', status: 'normal' as const },
    { key: 'dissolvedOxygen', label: '溶氧量', value: water.dissolvedOxygen, unit: 'mg/L', icon: '💧', status: water.dissolvedOxygen < 6 ? 'warning' as const : 'normal' as const },
    { key: 'ph', label: 'PH值', value: water.ph, unit: '', icon: '⚗️', status: 'normal' as const },
    { key: 'salinity', label: '盐度', value: 32.5, unit: '‰', icon: '🧂', status: 'normal' as const },
    { key: 'turbidity', label: '浊度', value: 5, unit: 'NTU', icon: '💨', status: 'normal' as const },
    { key: 'ammoniaNitrogen', label: '氨氮', value: 0.02, unit: 'mg/L', icon: '🧪', status: 'normal' as const }
  ];

  return (
    <ScrollView scrollY className={styles.waterDetailPage}>
      <View className={styles.header}>
        <Text className={styles.waterName}>{water.name}</Text>
        <View className={styles.waterLocation}>
          <Text>📍</Text>
          <Text>{water.location}</Text>
        </View>
        <View className={styles.waterStatus}>
          <Text>{statusText}</Text>
        </View>
      </View>

      <View className={styles.content}>
        {/* 基础信息 */}
        <View className={styles.infoCard}>
          <Text className={styles.cardTitle}>基础信息</Text>
          <View className={styles.infoGrid}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>水域面积</Text>
              <View className={styles.infoValue}>
                <Text>{water.area}</Text>
                <Text className={styles.infoUnit}>亩</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>平均深度</Text>
              <View className={styles.infoValue}>
                <Text>{water.depth}</Text>
                <Text className={styles.infoUnit}>米</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>水域类型</Text>
              <View className={styles.infoValue}>
                <Text>{water.type}</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>投入使用</Text>
              <View className={styles.infoValue}>
                <Text style={{ fontSize: '24rpx' }}>{water.createdAt}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 水质指标 */}
        <View className={styles.metricsCard}>
          <Text className={styles.cardTitle}>实时水质</Text>
          {metrics.map((metric) => (
            <View key={metric.key} className={styles.metricRow}>
              <View className={styles.metricLabel}>
                <Text className={styles.metricIcon}>{metric.icon}</Text>
                <Text>{metric.label}</Text>
              </View>
              <View style={{ display: 'flex', alignItems: 'center' }}>
                <Text className={styles.metricValue}>
                  {metric.value}
                  <Text style={{ fontSize: '22rpx', fontWeight: 'normal', color: '#94A3B8' }}>
                    {metric.unit}
                  </Text>
                </Text>
                <View
                  className={classnames(
                    styles.metricStatus,
                    styles[metric.status]
                  )}
                >
                  <Text>{metric.status === 'normal' ? '正常' : '偏低'}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* 溶氧趋势图 */}
        {chartData.length > 0 && (
          <View className={styles.infoCard}>
            <Text className={styles.cardTitle}>溶氧趋势</Text>
            <SimpleChart
              title=""
              subtitle="最近7天"
              data={chartData}
              color="#06D6A0"
            />
          </View>
        )}

        {/* 水域描述 */}
        <View className={styles.descCard}>
          <Text className={styles.cardTitle}>水域说明</Text>
          <Text className={styles.descText}>{water.description}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default WaterDetailPage;
