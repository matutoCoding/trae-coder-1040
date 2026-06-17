import React, { useState } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import WaterCard from '@/components/WaterCard';
import ProgressBar from '@/components/ProgressBar';
import {
  waterAreas,
  shells,
  nucleationRecords,
  cages
} from '@/data/mockData';
import type { WaterArea, Shell, NucleationRecord, Cage } from '@/types';

type TabType = 'water' | 'shell' | 'nucleation' | 'cage';

const tabs = [
  { key: 'water', label: '水域台账', icon: '💧' },
  { key: 'shell', label: '母贝管理', icon: '🐚' },
  { key: 'nucleation', label: '插核育珠', icon: '💎' },
  { key: 'cage', label: '网笼布放', icon: '🔲' }
];

const healthStatusMap = {
  healthy: { text: '健康', className: 'healthy' },
  normal: { text: '一般', className: 'normal' },
  sick: { text: '患病', className: 'sick' }
};

const nucleationStatusMap = {
  nucleating: { text: '插核中', className: 'culturing' },
  culturing: { text: '育珠中', className: 'culturing' },
  ready: { text: '待采收', className: 'ready' },
  harvested: { text: '已采收', className: 'harvested' }
};

const cageStatusMap = {
  empty: { text: '空置', className: 'empty' },
  culturing: { text: '养殖中', className: 'culturing' },
  harvesting: { text: '采收中', className: 'harvesting' }
};

const BreedingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('water');
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  usePullDownRefresh(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const handleWaterClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/water-detail/index?id=${id}`
    });
  };

  const handleShellClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/shell-detail/index?id=${id}`
    });
  };

  const handleNucleationClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/nucleation-detail/index?id=${id}`
    });
  };

  const filteredWater = waterAreas.filter((w) =>
    w.name.includes(searchText) || w.location.includes(searchText)
  );

  const filteredShells = shells.filter(
    (s) =>
      s.batchNo.includes(searchText) ||
      s.species.includes(searchText) ||
      s.waterAreaName.includes(searchText)
  );

  const filteredNucleation = nucleationRecords.filter(
    (n) =>
      n.batchNo.includes(searchText) ||
      n.shellBatchNo.includes(searchText) ||
      n.waterAreaName.includes(searchText)
  );

  const filteredCages = cages.filter(
    (c) =>
      c.cageNo.includes(searchText) ||
      c.waterAreaName.includes(searchText) ||
      c.position.includes(searchText)
  );

  const renderWaterList = () => (
    <View className={styles.list}>
      {filteredWater.map((water) => (
        <WaterCard
          key={water.id}
          water={water}
          onClick={() => handleWaterClick(water.id)}
        />
      ))}
    </View>
  );

  const renderShellList = () => (
    <View className={styles.list}>
      {filteredShells.map((shell) => {
        const healthStatus = healthStatusMap[shell.healthStatus];
        return (
          <View
            key={shell.id}
            className={styles.shellCard}
            onClick={() => handleShellClick(shell.id)}
          >
            <View className={styles.shellHeader}>
              <View>
                <Text className={styles.shellBatch}>{shell.batchNo}</Text>
                <Text className={styles.shellSpecies}>{shell.species}</Text>
              </View>
              <View
                className={classnames(
                  styles.healthBadge,
                  styles[healthStatus.className]
                )}
              >
                <Text>{healthStatus.text}</Text>
              </View>
            </View>
            <View className={styles.shellInfo}>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>数量</Text>
                <View className={styles.infoValue}>
                  <Text>{shell.quantity.toLocaleString()}</Text>
                  <Text className={styles.unit}>只</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>月龄</Text>
                <View className={styles.infoValue}>
                  <Text>{shell.age}</Text>
                  <Text className={styles.unit}>月</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>均重</Text>
                <View className={styles.infoValue}>
                  <Text>{shell.weight}</Text>
                  <Text className={styles.unit}>g</Text>
                </View>
              </View>
            </View>
            <View className={styles.shellFooter}>
              <Text className={styles.waterName}>{shell.waterAreaName}</Text>
              <Text className={styles.fatteningDays}>
                育肥 {shell.fatteningDays} 天
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderNucleationList = () => (
    <View className={styles.list}>
      {filteredNucleation.map((record) => {
        const status = nucleationStatusMap[record.status];
        return (
          <View
            key={record.id}
            className={styles.nucleationCard}
            onClick={() => handleNucleationClick(record.id)}
          >
            <View className={styles.nucleationHeader}>
              <View>
                <Text className={styles.nucleationBatch}>{record.batchNo}</Text>
                <Text className={styles.nucleationDate}>
                  插核日期：{record.nucleationDate}
                </Text>
              </View>
              <View
                className={classnames(styles.statusTag, styles[status.className])}
              >
                <Text>{status.text}</Text>
              </View>
            </View>
            <View className={styles.nucleationInfo}>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>母贝数量</Text>
                <View className={styles.infoValue}>
                  <Text>{record.shellQuantity.toLocaleString()}</Text>
                  <Text className={styles.unit}>只</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>操作人员</Text>
                <View className={styles.infoValue}>
                  <Text>{record.operator}</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>预计采收</Text>
                <View className={styles.infoValue}>
                  <Text style={{ fontSize: '24rpx' }}>
                    {record.expectedHarvestDate}
                  </Text>
                </View>
              </View>
            </View>
            <View className={styles.nucleationFooter}>
              <ProgressBar value={record.progress} label="育珠进度" />
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderCageList = () => (
    <View className={styles.list}>
      {filteredCages.map((cage) => {
        const status = cageStatusMap[cage.status];
        return (
          <View key={cage.id} className={styles.cageCard}>
            <View className={styles.cageHeader}>
              <Text className={styles.cageNo}>{cage.cageNo}</Text>
              <View
                className={classnames(styles.cageStatus, styles[status.className])}
              >
                <Text>{status.text}</Text>
              </View>
            </View>
            <View className={styles.cageInfo}>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>容量</Text>
                <View className={styles.infoValue}>
                  <Text>{cage.capacity.toLocaleString()}</Text>
                  <Text className={styles.unit}>只</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>当前</Text>
                <View className={styles.infoValue}>
                  <Text>{cage.currentCount.toLocaleString()}</Text>
                  <Text className={styles.unit}>只</Text>
                </View>
              </View>
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>利用率</Text>
                <View className={styles.infoValue}>
                  <Text>
                    {cage.capacity > 0
                      ? ((cage.currentCount / cage.capacity) * 100).toFixed(0)
                      : 0}
                  </Text>
                  <Text className={styles.unit}>%</Text>
                </View>
              </View>
            </View>
            <View className={styles.cageFooter}>
              <Text className={styles.cagePosition}>
                {cage.waterAreaName} · {cage.position}
              </Text>
              <Text className={styles.cageDepth}>深度 {cage.depth}m</Text>
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderList = () => {
    switch (activeTab) {
      case 'water':
        return renderWaterList();
      case 'shell':
        return renderShellList();
      case 'nucleation':
        return renderNucleationList();
      case 'cage':
        return renderCageList();
      default:
        return null;
    }
  };

  return (
    <View className={styles.breedingPage}>
      {/* Tab 导航 */}
      <View className={styles.tabBar}>
        {tabs.map((tab) => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, {
              [styles.active]: activeTab === tab.key
            })}
            onClick={() => setActiveTab(tab.key as TabType)}
          >
            <Text className={styles.tabIcon}>{tab.icon}</Text>
            <Text className={styles.tabText}>{tab.label}</Text>
            {activeTab === tab.key && (
              <View className={styles.tabIndicator} />
            )}
          </View>
        ))}
      </View>

      <ScrollView scrollY style={{ height: 'calc(100vh - 120rpx)' }}>
        <View className={styles.content}>
          {/* 搜索栏 */}
          <View className={styles.searchBar}>
            <Text className={styles.searchIcon}>🔍</Text>
            <Input
              className={styles.searchInput}
              placeholder="搜索..."
              value={searchText}
              onInput={(e) => setSearchText(e.detail.value)}
            />
          </View>

          {/* 列表内容 */}
          {renderList()}
        </View>
      </ScrollView>
    </View>
  );
};

export default BreedingPage;
