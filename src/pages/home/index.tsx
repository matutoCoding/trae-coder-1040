import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import StatCard from '@/components/StatCard';
import QuickActionGrid from '@/components/QuickActionGrid';
import ProgressBar from '@/components/ProgressBar';
import SectionHeader from '@/components/SectionHeader';
import {
  dashboardStats,
  nucleationRecords,
  waterAreas,
  harvestRecords
} from '@/data/mockData';
import dayjs from 'dayjs';

const HomePage: React.FC = () => {
  const [loading, setLoading] = useState(false);

  useDidShow(() => {
    console.log('[Home] 页面显示');
  });

  usePullDownRefresh(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const today = dayjs().format('YYYY年MM月DD日 dddd');

  const warningWaters = waterAreas.filter((w) => w.status !== 'normal');

  const culturingRecords = nucleationRecords
    .filter((r) => r.status === 'culturing' || r.status === 'ready')
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 3);

  const recentHarvests = harvestRecords.slice(0, 3);

  const handleWaterClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/water-detail/index?id=${id}`
    });
  };

  const handleHarvestClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/harvest-detail/index?id=${id}`
    });
  };

  return (
    <ScrollView
      className={styles.homePage}
      scrollY
      refresherEnabled
      onRefresherRefresh={() => {
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }}
    >
      {/* 顶部问候区 */}
      <View className={styles.header}>
        <Text className={styles.greeting}>您好，养殖户</Text>
        <Text className={styles.subGreeting}>欢迎使用珍珠养殖管理系统</Text>
        <View className={styles.dateInfo}>
          <Text>{today}</Text>
        </View>
      </View>

      <View className={styles.content}>
        {/* 数据概览卡片 */}
        <View className={styles.statsGrid}>
          <StatCard
            label="养殖水域"
            value={dashboardStats.totalWaterAreas}
            unit="个"
            icon="💧"
            iconColor="#0077B6"
            subText="正常运营"
          />
          <StatCard
            label="在养母贝"
            value={dashboardStats.totalShells.toLocaleString()}
            unit="只"
            icon="🐚"
            iconColor="#00B4D8"
            subText="5个养殖批次"
          />
          <StatCard
            label="养殖网笼"
            value={dashboardStats.culturingCages}
            unit="个"
            icon="🔲"
            iconColor="#06D6A0"
            subText="全部在养"
          />
          <StatCard
            label="本月产量"
            value={dashboardStats.totalPearlWeight}
            unit="克"
            icon="💎"
            iconColor="#FFD166"
            trend={12.5}
          />
        </View>

        {/* 快捷操作 */}
        <View className={styles.quickSection}>
          <SectionHeader title="快捷操作" />
          <QuickActionGrid />
        </View>

        {/* 育珠进度 */}
        <View>
          <SectionHeader title="育珠进度" showMore moreText="全部" />
          <View className={styles.progressList}>
            {culturingRecords.map((record) => (
              <View key={record.id} className={styles.progressItem}>
                <View className={styles.progressHeader}>
                  <Text className={styles.progressTitle}>{record.batchNo}</Text>
                  <Text className={styles.progressMeta}>
                    {record.waterAreaName}
                  </Text>
                </View>
                <ProgressBar value={record.progress} />
              </View>
            ))}
          </View>
        </View>

        {/* 水质预警 */}
        {warningWaters.length > 0 && (
          <View className={styles.warningList}>
            <SectionHeader title="水质预警" />
            {warningWaters.map((water) => (
              <View
                key={water.id}
                className={styles.warningItem}
                onClick={() => handleWaterClick(water.id)}
              >
                <Text className={styles.warningIcon}>⚠️</Text>
                <View className={styles.warningContent}>
                  <Text className={styles.warningTitle}>{water.name}</Text>
                  <Text className={styles.warningDesc}>
                    溶氧量 {water.dissolvedOxygen}mg/L，偏低需关注
                  </Text>
                </View>
                <Text>{'>'}</Text>
              </View>
            ))}
          </View>
        )}

        {/* 近期采收 */}
        <View>
          <SectionHeader title="近期采收" showMore moreText="更多" />
          <View className={styles.harvestList}>
            {recentHarvests.map((harvest) => (
              <View
                key={harvest.id}
                className={styles.harvestItem}
                onClick={() => handleHarvestClick(harvest.id)}
              >
                <View className={styles.harvestInfo}>
                  <Text className={styles.harvestBatch}>{harvest.batchNo}</Text>
                  <Text className={styles.harvestMeta}>
                    {harvest.waterAreaName} · {harvest.harvestDate}
                  </Text>
                </View>
                <View className={styles.harvestStats}>
                  <Text className={styles.harvestValue}>
                    {harvest.pearlWeight}g
                  </Text>
                  <Text className={styles.harvestLabel}>珍珠重量</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default HomePage;
