import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: string;
  iconColor?: string;
  trend?: number;
  subText?: string;
  onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  icon,
  iconColor = '#0077B6',
  trend,
  subText,
  onClick
}) => {
  return (
    <View className={styles.statCard} onClick={onClick}>
      <View className={styles.cardHeader}>
        <Text className={styles.cardLabel}>{label}</Text>
        {icon && (
          <View
            className={styles.cardIcon}
            style={{ backgroundColor: iconColor }}
          >
            <Text>{icon}</Text>
          </View>
        )}
      </View>
      <View className={styles.cardValue}>
        {value}
        {unit && <Text className={styles.cardUnit}>{unit}</Text>}
      </View>
      {trend !== undefined && (
        <View
          className={classnames(styles.cardTrend, trend >= 0 ? styles.up : styles.down)}
        >
          <Text>{trend >= 0 ? '↑' : '↓'}</Text>
          <Text>{Math.abs(trend)}% 较昨日</Text>
        </View>
      )}
      {subText && <Text className={styles.cardSub}>{subText}</Text>}
    </View>
  );
};

export default StatCard;
