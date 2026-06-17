import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { harvestRecords } from '@/data/mockData';

const gradeColors = {
  AAAA: '#FFD700',
  AAA: '#C0C0C0',
  AA: '#CD7F32',
  A: '#808080',
  B: '#A0A0A0'
};

const HarvestDetailPage: React.FC = () => {
  const router = useRouter();
  const [harvest, setHarvest] = useState(harvestRecords[0]);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = harvestRecords.find((h) => h.id === id);
      if (found) {
        setHarvest(found);
      }
    }
  }, [router.params.id]);

  const statusMap = {
    harvesting: { text: '采集中', className: 'harvesting' },
    grading: { text: '分级中', className: 'grading' },
    completed: { text: '已完成', className: 'completed' }
  };

  const status = statusMap[harvest.status];

  const totalValue = harvest.grades.reduce(
    (sum, grade) => sum + grade.weight * grade.price,
    0
  );

  return (
    <ScrollView scrollY className={styles.harvestDetailPage}>
      <View className={styles.header}>
        <Text className={styles.batchNo}>{harvest.batchNo}</Text>
        <Text className={styles.batchInfo}>
          {harvest.harvestDate} · {harvest.waterAreaName}
        </Text>
        <View className={styles.statusBadge}>
          <Text>{status.text}</Text>
        </View>
      </View>

      <View className={styles.content}>
        {/* 产量统计 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>产量统计</Text>
          <View className={styles.statsRow}>
            <View className={styles.statItem}>
              <View className={styles.statValue}>
                <Text>{harvest.shellQuantity.toLocaleString()}</Text>
                <Text className={styles.unit}>只</Text>
              </View>
              <Text className={styles.statLabel}>母贝数量</Text>
            </View>
            <View className={styles.statItem}>
              <View className={styles.statValue}>
                <Text>{harvest.pearlQuantity.toLocaleString()}</Text>
                <Text className={styles.unit}>颗</Text>
              </View>
              <Text className={styles.statLabel}>珍珠数量</Text>
            </View>
            <View className={styles.statItem}>
              <View className={styles.statValue}>
                <Text>{harvest.pearlWeight}</Text>
                <Text className={styles.unit}>g</Text>
              </View>
              <Text className={styles.statLabel}>珍珠重量</Text>
            </View>
          </View>
        </View>

        {/* 采收信息 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>采收信息</Text>
          <View className={styles.infoGrid}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>对应插核批次</Text>
              <Text className={styles.infoValue}>{harvest.nucleationBatchNo}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>操作人员</Text>
              <Text className={styles.infoValue}>{harvest.operator}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>成活率</Text>
              <Text className={styles.infoValue}>{harvest.survivalRate}%</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>平均单产</Text>
              <Text className={styles.infoValue}>
                {(harvest.pearlWeight / harvest.shellQuantity).toFixed(3)}g/只
              </Text>
            </View>
          </View>
        </View>

        {/* 分级结果 */}
        {harvest.grades.length > 0 && (
          <View className={styles.card}>
            <Text className={styles.cardTitle}>分级结果</Text>
            <View className={styles.gradeList}>
              {harvest.grades.map((grade) => (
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
                      光泽：{grade.luster} · {grade.roundness} · {grade.size}
                    </Text>
                  </View>
                  <View className={styles.gradeStats}>
                    <Text className={styles.gradeQuantity}>
                      {grade.quantity.toLocaleString()}颗
                    </Text>
                    <Text className={styles.gradeWeight}>{grade.weight}g</Text>
                    <Text className={styles.gradePrice}>¥{grade.price}/g</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* 价值估算 */}
        {harvest.grades.length > 0 && (
          <View className={styles.summaryCard}>
            <Text className={styles.summaryTitle}>💰 价值估算</Text>
            {harvest.grades.map((grade) => (
              <View key={grade.grade} className={styles.summaryRow}>
                <Text className={styles.summaryLabel}>
                  {grade.grade}级 ({grade.weight}g)
                </Text>
                <Text className={styles.summaryValue}>
                  ¥{(grade.weight * grade.price).toLocaleString()}
                </Text>
              </View>
            ))}
            <View className={styles.summaryRow}>
              <Text className={styles.summaryLabel}>总价值</Text>
              <Text className={`${styles.summaryValue} ${styles.total}`}>
                ¥{totalValue.toLocaleString()}
              </Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default HarvestDetailPage;
