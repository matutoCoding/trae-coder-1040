import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import {
  harvestRecords,
  pearlGrades,
  processingRecords,
  orders
} from '@/data/mockData';

type TabType = 'harvest' | 'grade' | 'process';

const tabs = [
  { key: 'harvest', label: '采收记录' },
  { key: 'grade', label: '珍珠分级' },
  { key: 'process', label: '加工销售' }
];

const harvestStatusMap = {
  harvesting: { text: '采集中', className: 'harvesting' },
  grading: { text: '分级中', className: 'grading' },
  completed: { text: '已完成', className: 'completed' }
};

const gradeColors = {
  AAAA: '#FFD700',
  AAA: '#C0C0C0',
  AA: '#CD7F32',
  A: '#808080',
  B: '#A0A0A0'
};

const processingStatusMap = {
  processing: { text: '加工中', className: 'processing' },
  completed: { text: '已完成', className: 'completed' }
};

const HarvestPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('harvest');
  const [refreshing, setRefreshing] = useState(false);

  usePullDownRefresh(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const totalHarvestWeight = harvestRecords
    .filter((h) => h.status === 'completed')
    .reduce((sum, h) => sum + h.pearlWeight, 0);

  const totalHarvestCount = harvestRecords
    .filter((h) => h.status === 'completed')
    .reduce((sum, h) => sum + h.pearlQuantity, 0);

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const completedOrders = orders.filter((o) => o.status === 'completed').length;

  const handleHarvestClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/harvest-detail/index?id=${id}`
    });
  };

  const renderHarvestList = () => (
    <View>
      {/* 产量统计 */}
      <View className={styles.statsCard}>
        <Text className={styles.statsTitle}>本月累计采收</Text>
        <View className={styles.statsValue}>
          {totalHarvestWeight.toLocaleString()}
          <Text style={{ fontSize: '28rpx', fontWeight: 'normal', marginLeft: '8rpx' }}>克</Text>
        </View>
        <View className={styles.statsSub}>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>珍珠数量</Text>
            <Text className={styles.statsSubValue}>
              {totalHarvestCount.toLocaleString()} 颗
            </Text>
          </View>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>采收批次</Text>
            <Text className={styles.statsSubValue}>
              {harvestRecords.length} 批
            </Text>
          </View>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>平均成活率</Text>
            <Text className={styles.statsSubValue}>92.5%</Text>
          </View>
        </View>
      </View>

      {/* 采收记录列表 */}
      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <View className={styles.sectionTitle}>
            <Text>采收记录</Text>
          </View>
          <Text className={styles.moreLink}>查看全部 {'>'}</Text>
        </View>
        {harvestRecords.map((harvest) => {
          const status = harvestStatusMap[harvest.status];
          return (
            <View
              key={harvest.id}
              className={styles.harvestCard}
              onClick={() => handleHarvestClick(harvest.id)}
            >
              <View className={styles.harvestHeader}>
                <View>
                  <Text className={styles.harvestBatch}>{harvest.batchNo}</Text>
                  <Text className={styles.harvestDate}>
                    {harvest.harvestDate}
                  </Text>
                </View>
                <View
                  className={classnames(
                    styles.statusBadge,
                    styles[status.className]
                  )}
                >
                  <Text>{status.text}</Text>
                </View>
              </View>
              <View className={styles.harvestInfo}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>母贝数量</Text>
                  <View className={styles.infoValue}>
                    <Text>{harvest.shellQuantity.toLocaleString()}</Text>
                    <Text className={styles.unit}>只</Text>
                  </View>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>珍珠数量</Text>
                  <View className={styles.infoValue}>
                    <Text>{harvest.pearlQuantity.toLocaleString()}</Text>
                    <Text className={styles.unit}>颗</Text>
                  </View>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>珍珠重量</Text>
                  <View className={styles.infoValue}>
                    <Text>{harvest.pearlWeight}</Text>
                    <Text className={styles.unit}>g</Text>
                  </View>
                </View>
              </View>
              <View className={styles.harvestFooter}>
                <Text className={styles.waterName}>{harvest.waterAreaName}</Text>
                <Text className={styles.operator}>操作：{harvest.operator}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  const renderGradeList = () => (
    <View>
      {/* 分级说明 */}
      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <View className={styles.sectionTitle}>
            <Text>珍珠分级标准</Text>
          </View>
        </View>
        <View className={styles.gradeList}>
          {pearlGrades.map((grade) => (
            <View key={grade.grade} className={styles.gradeItem}>
              <View
                className={styles.gradeLevel}
                style={{ backgroundColor: gradeColors[grade.grade] }}
              >
                <Text>{grade.grade}</Text>
              </View>
              <View className={styles.gradeInfo}>
                <Text className={styles.gradeName}>{grade.name}</Text>
                <Text className={styles.gradeDesc}>
                  光泽：{grade.luster} · 圆度：{grade.roundness} · {grade.size}
                </Text>
              </View>
              <View className={styles.gradeStats}>
                <Text className={styles.gradePrice}>
                  ¥{grade.price}/克
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 最新批次分级结果 */}
      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <View className={styles.sectionTitle}>
            <Text>最新分级结果</Text>
          </View>
          <Text className={styles.moreLink}>CS202406001 {'>'}</Text>
        </View>
        <View className={styles.gradeList}>
          {harvestRecords[0]?.grades.map((grade) => (
            <View key={grade.grade} className={styles.gradeItem}>
              <View
                className={styles.gradeLevel}
                style={{ backgroundColor: gradeColors[grade.grade] }}
              >
                <Text>{grade.grade}</Text>
              </View>
              <View className={styles.gradeInfo}>
                <Text className={styles.gradeName}>{grade.name}</Text>
                <Text className={styles.gradeDesc}>
                  {grade.quantity.toLocaleString()} 颗 · {grade.weight}g
                </Text>
              </View>
              <View className={styles.gradeStats}>
                <Text className={styles.gradeQuantity}>
                  {((grade.weight / harvestRecords[0].pearlWeight) * 100).toFixed(1)}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderProcessList = () => (
    <View>
      {/* 销售统计 */}
      <View className={styles.statsCard}>
        <Text className={styles.statsTitle}>本月销售额</Text>
        <View className={styles.statsValue}>
          ¥{totalSales.toLocaleString()}
        </View>
        <View className={styles.statsSub}>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>订单数</Text>
            <Text className={styles.statsSubValue}>{orders.length} 单</Text>
          </View>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>已完成</Text>
            <Text className={styles.statsSubValue}>{completedOrders} 单</Text>
          </View>
          <View className={styles.statsSubItem}>
            <Text className={styles.statsSubLabel}>客单价</Text>
            <Text className={styles.statsSubValue}>
              ¥{Math.round(totalSales / orders.length)}
            </Text>
          </View>
        </View>
      </View>

      {/* 销售渠道 */}
      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <View className={styles.sectionTitle}>
            <Text>销售渠道</Text>
          </View>
        </View>
        <View className={styles.salesCard}>
          <View className={styles.salesRow}>
            <View className={styles.salesItem}>
              <Text className={styles.salesValue}>
                {orders.filter((o) => o.channel === 'live').length}
              </Text>
              <Text className={styles.salesLabel}>直播订单</Text>
            </View>
            <View className={styles.salesItem}>
              <Text className={styles.salesValue}>
                {orders.filter((o) => o.channel === 'online').length}
              </Text>
              <Text className={styles.salesLabel}>电商订单</Text>
            </View>
            <View className={styles.salesItem}>
              <Text className={styles.salesValue}>
                {orders.filter((o) => o.channel === 'offline').length}
              </Text>
              <Text className={styles.salesLabel}>线下订单</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 加工记录 */}
      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <View className={styles.sectionTitle}>
            <Text>加工记录</Text>
          </View>
          <Text className={styles.moreLink}>更多 {'>'}</Text>
        </View>
        <View className={styles.processingList}>
          {processingRecords.map((record) => {
            const status = processingStatusMap[record.status];
            return (
              <View key={record.id} className={styles.processingItem}>
                <View className={styles.processingHeader}>
                  <Text className={styles.processingName}>{record.name}</Text>
                  <View
                    className={classnames(
                      styles.processingStatus,
                      styles[status.className]
                    )}
                  >
                    <Text>{status.text}</Text>
                  </View>
                </View>
                <View className={styles.processingInfo}>
                  <Text>{record.batchNo}</Text>
                  <Text>·</Text>
                  <Text>{record.quantity}件</Text>
                  <Text>·</Text>
                  <Text>{record.pearlGrade}级珍珠</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'harvest':
        return renderHarvestList();
      case 'grade':
        return renderGradeList();
      case 'process':
        return renderProcessList();
      default:
        return null;
    }
  };

  return (
    <View className={styles.harvestPage}>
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
            <Text className={styles.tabText}>{tab.label}</Text>
            {activeTab === tab.key && (
              <View className={styles.tabIndicator} />
            )}
          </View>
        ))}
      </View>

      <ScrollView scrollY style={{ height: 'calc(100vh - 88rpx)' }}>
        <View className={styles.content}>{renderContent()}</View>
      </ScrollView>
    </View>
  );
};

export default HarvestPage;
