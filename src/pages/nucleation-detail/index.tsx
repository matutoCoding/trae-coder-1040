import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { nucleationRecords } from '@/data/mockData';
import ProgressBar from '@/components/ProgressBar';

const NucleationDetailPage: React.FC = () => {
  const router = useRouter();
  const [record, setRecord] = useState(nucleationRecords[0]);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = nucleationRecords.find((n) => n.id === id);
      if (found) {
        setRecord(found);
      }
    }
  }, [router.params.id]);

  const statusMap = {
    nucleating: { text: '插核中', className: 'culturing' },
    culturing: { text: '育珠中', className: 'culturing' },
    ready: { text: '待采收', className: 'ready' },
    harvested: { text: '已采收', className: 'harvested' }
  };

  const status = statusMap[record.status];

  const stages = [
    { label: '插核', done: true },
    { label: '初期养护', done: true },
    { label: '快速生长期', done: record.progress > 30 },
    { label: '成熟期', done: record.progress > 70 },
    { label: '采收', done: record.status === 'harvested' }
  ];

  const currentStageIndex = stages.findIndex((s) => !s.done);
  const currentStage = currentStageIndex === -1 ? stages.length - 1 : currentStageIndex;

  return (
    <ScrollView scrollY className={styles.nucleationDetailPage}>
      <View className={styles.header}>
        <Text className={styles.batchNo}>{record.batchNo}</Text>
        <Text className={styles.batchInfo}>
          插核日期：{record.nucleationDate} · {record.operator}
        </Text>
        <View className={styles.statusBadge}>
          <Text>{status.text}</Text>
        </View>
      </View>

      <View className={styles.content}>
        {/* 育珠进度 */}
        <View className={styles.progressCard}>
          <View className={styles.progressHeader}>
            <Text className={styles.progressTitle}>育珠进度</Text>
            <Text className={styles.progressValue}>{record.progress}%</Text>
          </View>
          <ProgressBar value={record.progress} color="#06D6A0" />
          <View className={styles.stages}>
            {stages.map((stage, index) => (
              <View
                key={index}
                className={classnames(styles.stage, {
                  [styles.done]: stage.done,
                  [styles.current]: index === currentStage
                })}
              >
                <View className={styles.stageCircle}>
                  <Text>{stage.done ? '✓' : index + 1}</Text>
                </View>
                <Text className={styles.stageLabel}>{stage.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 基础信息 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>基础信息</Text>
          <View className={styles.infoGrid}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>母贝批次</Text>
              <View className={styles.infoValue}>
                <Text>{record.shellBatchNo}</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>母贝数量</Text>
              <View className={styles.infoValue}>
                <Text>{record.shellQuantity.toLocaleString()}</Text>
                <Text className={styles.unit}>只</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>养殖水域</Text>
              <View className={styles.infoValue}>
                <Text style={{ fontSize: '22rpx' }}>{record.waterAreaName}</Text>
              </View>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>操作人员</Text>
              <View className={styles.infoValue}>
                <Text>{record.operator}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 吊养信息 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>吊养信息</Text>
          <View className={styles.cageInfo}>
            <View className={styles.cageItem}>
              <Text className={styles.cageLabel}>网笼编号</Text>
              <Text className={styles.cageValue}>{record.cageId}</Text>
            </View>
            <View className={styles.cageItem}>
              <Text className={styles.cageLabel}>吊养位置</Text>
              <Text className={styles.cageValue}>{record.position}</Text>
            </View>
            <View className={styles.cageItem}>
              <Text className={styles.cageLabel}>吊养深度</Text>
              <Text className={styles.cageValue}>{record.depth}m</Text>
            </View>
          </View>
        </View>

        {/* 时间线 */}
        <View className={styles.card}>
          <Text className={styles.cardTitle}>育珠周期</Text>
          <View className={styles.timeline}>
            <View className={classnames(styles.timelineItem, styles.done)}>
              <Text className={styles.timelineDate}>{record.nucleationDate}</Text>
              <Text className={styles.timelineTitle}>插核手术</Text>
              <Text className={styles.timelineDesc}>
                {record.operator}完成{record.shellQuantity.toLocaleString()}只母贝插核手术
              </Text>
            </View>
            <View
              className={classnames(styles.timelineItem, {
                [styles.done]: record.progress > 30,
                [styles.current]: record.progress <= 30 && record.progress > 10
              })}
            >
              <Text className={styles.timelineDate}>初期养护</Text>
              <Text className={styles.timelineTitle}>伤口愈合期</Text>
              <Text className={styles.timelineDesc}>
                母贝术后恢复，确保珠核稳定
              </Text>
            </View>
            <View
              className={classnames(styles.timelineItem, {
                [styles.done]: record.progress > 70,
                [styles.current]: record.progress > 30 && record.progress <= 70
              })}
            >
              <Text className={styles.timelineDate}>快速生长期</Text>
              <Text className={styles.timelineTitle}>珍珠层沉积</Text>
              <Text className={styles.timelineDesc}>
                珍珠层快速生长，光泽逐渐形成
              </Text>
            </View>
            <View
              className={classnames(styles.timelineItem, {
                [styles.done]: record.status === 'ready' || record.status === 'harvested',
                [styles.current]: record.progress > 70 && record.status === 'culturing'
              })}
            >
              <Text className={styles.timelineDate}>成熟期</Text>
              <Text className={styles.timelineTitle}>品质提升期</Text>
              <Text className={styles.timelineDesc}>
                珍珠光泽和圆度进一步提升
              </Text>
            </View>
            <View
              className={classnames(styles.timelineItem, {
                [styles.done]: record.status === 'harvested'
              })}
            >
              <Text className={styles.timelineDate}>{record.expectedHarvestDate}</Text>
              <Text className={styles.timelineTitle}>预计采收</Text>
              <Text className={styles.timelineDesc}>
                达到采收标准后进行开蚌采珠
              </Text>
            </View>
          </View>
        </View>

        {/* 备注 */}
        <View className={styles.notesCard}>
          <Text className={styles.cardTitle}>备注</Text>
          <Text className={styles.notesText}>{record.notes}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default NucleationDetailPage;
