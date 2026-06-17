import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface ChartData {
  label: string;
  value: number;
}

interface SimpleChartProps {
  title: string;
  subtitle?: string;
  data: ChartData[];
  color?: string;
  maxValue?: number;
}

const SimpleChart: React.FC<SimpleChartProps> = ({
  title,
  subtitle,
  data,
  color,
  maxValue
}) => {
  const max = maxValue || Math.max(...data.map((d) => d.value)) * 1.1;
  const yLabels = [
    max.toFixed(0),
    (max * 0.75).toFixed(0),
    (max * 0.5).toFixed(0),
    (max * 0.25).toFixed(0),
    '0'
  ];

  return (
    <View className={styles.simpleChart}>
      <View className={styles.chartHeader}>
        <Text className={styles.chartTitle}>{title}</Text>
        {subtitle && <Text className={styles.chartSubtitle}>{subtitle}</Text>}
      </View>
      <View className={styles.chartContainer}>
        <View className={styles.yAxis}>
          {yLabels.map((label, index) => (
            <Text key={index}>{label}</Text>
          ))}
        </View>
        <View className={styles.chartContent}>
          {data.map((item, index) => {
            const height = Math.max(4, (item.value / max) * 100);
            return (
              <View key={index} className={styles.barItem}>
                <Text className={styles.barValue}>{item.value}</Text>
                <View
                  className={styles.bar}
                  style={{
                    height: `${height}%`,
                    background: color
                      ? `linear-gradient(180deg, ${color}88 0%, ${color} 100%)`
                      : undefined
                  }}
                />
                <Text className={styles.barLabel}>{item.label}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default SimpleChart;
