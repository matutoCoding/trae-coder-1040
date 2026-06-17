import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import SimpleChart from '@/components/SimpleChart';
import ProgressBar from '@/components/ProgressBar';
import { waterAreas, waterQualityRecords, nucleationRecords } from '@/data/mockData';

type MetricType = 'temperature' | 'dissolvedOxygen' | 'ph' | 'salinity';

const metricLabels: Record<MetricType, { label: string; unit: string; color: string }> = {
  temperature: { label: '水温', unit: '°C', color: '#EF476F' },
  dissolvedOxygen: { label: '溶氧量', unit: 'mg/L', color: '#06D6A0' },
  ph: { label: 'PH值', unit: '', color: '#FFD166' },
  salinity: { label: '盐度', unit: '‰', color: '#9B59B6' }
};

const MonitorPage: React.FC = () => {
  const [selectedWater, setSelectedWater] = useState(waterAreas[0].id);
  const [activeMetric, setActiveMetric] = useState<MetricType>('dissolvedOxygen');
  const [refreshing, setRefreshing] = useState(false);

  usePullDownRefresh(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const currentWater = waterAreas.find((w) => w.id === selectedWater) || waterAreas[0];

  const chartData = useMemo(() => {
    const records = waterQualityRecords
      .filter((r) => r.waterAreaId === selectedWater)
      .sort((a, b) => new Date(a.recordTime).getTime() - new Date(b.recordTime).getTime())
      .slice(-7);

    return records.map((r) => {
      const date = new Date(r.recordTime);
      const label = `${date.getMonth() + 1}/${date.getDate()}`;
      let value = 0;
      switch (activeMetric) {
        case 'temperature':
          value = r.temperature;
          break;
        case 'dissolvedOxygen':
          value = r.dissolvedOxygen;
          break;
        case 'ph':
          value = r.ph;
          break;
        case 'salinity':
          value = r.salinity;
          break;
      }
      return { label, value };
    });
  }, [selectedWater, activeMetric]);

  const qualityItems = [
    { key: 'temperature', label: '水温', value: currentWater.temperature, unit: '°C', icon: '🌡️', status: 'normal' as const },
    { key: 'dissolvedOxygen', label: '溶氧量', value: currentWater.dissolvedOxygen, unit: 'mg/L', icon: '💧', status: currentWater.dissolvedOxygen < 6 ? 'warning' as const : 'normal' as const },
    { key: 'ph', label: 'PH值', value: currentWater.ph, unit: '', icon: '⚗️', status: 'normal' as const },
    { key: 'salinity', label: '盐度', value: 32.5, unit: '‰', icon: '🧂', status: 'normal' as const },
    { key: 'turbidity', label: '浊度', value: 5, unit: 'NTU', icon: '💨', status: 'normal' as const },
    { key: 'ammoniaNitrogen', label: '氨氮', value: 0.02, unit: 'mg/L', icon: '🧪', status: 'normal' as const }
  ];

  const culturingBatches = nucleationRecords.filter(
    (r) => r.status === 'culturing' || r.status === 'ready'
  );

  const handleNucleationClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/nucleation-detail/index?id=${id}`
    });
  };

  return (
    <ScrollView scrollY className={styles.monitorPage}>
      <View className={styles.content}>
        {/* 统计概览 */}
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{waterAreas.length}</Text>
            <Text className={styles.statLabel}>监测水域</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>
              {waterAreas.filter((w) => w.status === 'normal').length}
            </Text>
            <Text className={styles.statLabel}>水质正常</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>
              {waterAreas.filter((w) => w.status === 'warning').length}
            </Text>
            <Text className={styles.statLabel}>预警水域</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{culturingBatches.length}</Text>
            <Text className={styles.statLabel}>在养批次</Text>
          </View>
        </View>

        {/* 水质趋势图 */}
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <Text>水质趋势</Text>
          </View>

          {/* 水域选择 */}
          <ScrollView scrollX className={styles.waterSelect}>
            {waterAreas.map((water) => (
              <View
                key={water.id}
                className={classnames(styles.waterSelectItem, {
                  [styles.active]: selectedWater === water.id
                })}
                onClick={() => setSelectedWater(water.id)}
              >
                <Text>{water.name}</Text>
              </View>
            ))}
          </ScrollView>

          {/* 指标切换 */}
          <View className={styles.chartTabs}>
            {(Object.keys(metricLabels) as MetricType[]).map((key) => (
              <View
                key={key}
                className={classnames(styles.chartTab, {
                  [styles.active]: activeMetric === key
                })}
                onClick={() => setActiveMetric(key)}
              >
                <Text>{metricLabels[key].label}</Text>
              </View>
            ))}
          </View>

          <SimpleChart
            title={`${metricLabels[activeMetric].label}趋势`}
            subtitle="最近7天"
            data={chartData}
            color={metricLabels[activeMetric].color}
          />
        </View>

        {/* 水质详情 */}
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <Text>水质详情</Text>
          </View>
          <View className={styles.waterQualityCard}>
            <View className={styles.qualityHeader}>
              <Text className={styles.qualityTitle}>{currentWater.name}</Text>
              <Text className={styles.updateTime}>更新于 08:00</Text>
            </View>
            <View className={styles.qualityGrid}>
              {qualityItems.map((item) => (
                <View key={item.key} className={styles.qualityItem}>
                  <View className={styles.qualityLabel}>
                    <Text>{item.icon}</Text>
                    <Text>{item.label}</Text>
                  </View>
                  <View className={styles.qualityValue}>
                    <Text>{item.value}</Text>
                    <Text className={styles.unit}>{item.unit}</Text>
                  </View>
                  <View
                    className={classnames(
                      styles.qualityStatus,
                      styles[item.status]
                    )}
                  >
                    <Text>{item.status === 'normal' ? '正常' : '偏低'}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 育珠周期跟踪 */}
        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <Text>育珠周期跟踪</Text>
          </View>
          <View className={styles.cycleList}>
            {culturingBatches.map((batch) => (
              <View
                key={batch.id}
                className={styles.cycleItem}
                onClick={() => handleNucleationClick(batch.id)}
              >
                <View className={styles.cycleHeader}>
                  <Text className={styles.cycleBatch}>{batch.batchNo}</Text>
                  <Text className={styles.cycleDays}>
                    {batch.progress}%
                  </Text>
                </View>
                <View className={styles.cycleInfo}>
                  <Text>{batch.waterAreaName}</Text>
                  <Text>|</Text>
                  <Text>{batch.shellQuantity.toLocaleString()}只母贝</Text>
                </View>
                <View className={styles.cycleProgress}>
                  <ProgressBar value={batch.progress} />
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default MonitorPage;
