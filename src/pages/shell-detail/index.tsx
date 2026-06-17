import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { shells } from '@/data/mockData';
import ProgressBar from '@/components/ProgressBar';

const ShellDetailPage: React.FC = () => {
  const router = useRouter();
  const [shell, setShell] = useState(shells[0]);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = shells.find((s) => s.id === id);
      if (found) {
        setShell(found);
      }
    }
  }, [router.params.id]);

  const healthStatus = {
    healthy: { text: '健康', className: 'healthy' },
    normal: { text: '一般', className: 'normal' },
    sick: { text: '患病', className: 'sick' }
  }[shell.healthStatus];

  const totalFatteningDays = 90;
  const fatteningProgress = Math.min(100, (shell.fatteningDays / totalFatteningDays) * 100);

  return (
    <ScrollView scrollY className={styles.shellDetailPage}>
      <View className={styles.header}>
        <Text className={styles.shellBatch}>{shell.batchNo}</Text>
        <Text className={styles.shellSpecies}>{shell.species}</Text>
        <View
          className={classnames(styles.healthBadge, styles[healthStatus.className])}
        >
          <Text>{healthStatus.text}</Text>
        </View>
      </View>

      <View className={styles.content}>
        {/* 基础信息 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>基础信息</Text>
          <View className={styles.infoGrid}>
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
              <Text className={styles.infoLabel}>平均重量</Text>
              <View className={styles.infoValue}>
                <Text>{shell.weight}</Text>
                <Text className={styles.unit}>g</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>养殖水域</Text>
              <View className={styles.infoValue}>
                <Text style={{ fontSize: '22rpx' }}>{shell.waterAreaName}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 育肥进度 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>育肥进度</Text>
          <View className={styles.fatteningInfo}>
            <Text>已育肥 {shell.fatteningDays} 天</Text>
            <Text>预计还需 {totalFatteningDays - shell.fatteningDays} 天</Text>
          </View>
          <ProgressBar value={fatteningProgress} color="#00B4D8" />
          <View style={{ marginTop: '24rpx' }}>
            <View className={styles.sectionTitle}>育肥时间线</View>
            <View className={styles.timeline}>
              <View className={classnames(styles.timelineItem, styles.done)}>
                <Text className={styles.timelineDate}>{shell.purchaseDate}</Text>
                <Text className={styles.timelineTitle}>采购入塘</Text>
                <Text className={styles.timelineDesc}>
                  {shell.quantity.toLocaleString()}只{shell.species}入塘
                </Text>
              </View>
              <View className={classnames(styles.timelineItem, styles.current)}>
                <Text className={styles.timelineDate}>育肥中</Text>
                <Text className={styles.timelineTitle}>育肥阶段</Text>
                <Text className={styles.timelineDesc}>
                  已育肥{shell.fatteningDays}天，生长状况{healthStatus.text}
                </Text>
              </View>
              <View className={styles.timelineItem}>
                <Text className={styles.timelineDate}>{shell.expectedNucleationDate}</Text>
                <Text className={styles.timelineTitle}>预计插核</Text>
                <Text className={styles.timelineDesc}>达到插核标准后进行插核手术</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 备注 */}
        <View className={styles.notesCard}>
          <Text className={styles.cardTitle}>备注</Text>
          <Text className={styles.notesText}>{shell.notes}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ShellDetailPage;
