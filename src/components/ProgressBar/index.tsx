import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showValue = true,
  color
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <View className={styles.progressWrapper}>
      {(label || showValue) && (
        <View className={styles.progressHeader}>
          {label && <Text className={styles.progressLabel}>{label}</Text>}
          {showValue && <Text className={styles.progressValue}>{percentage.toFixed(0)}%</Text>}
        </View>
      )}
      <View className={styles.progressBar}>
        <View
          className={styles.progressFill}
          style={{
            width: `${percentage}%`,
            background: color
              ? `linear-gradient(90deg, ${color} 0%, ${color}aa 100%)`
              : undefined
          }}
        />
      </View>
    </View>
  );
};

export default ProgressBar;
