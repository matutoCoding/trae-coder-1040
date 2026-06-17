import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { quickActions } from '@/data/mockData';

const iconMap: Record<string, string> = {
  water: '💧',
  shell: '🐚',
  nucleus: '💎',
  monitor: '📊',
  harvest: '🌊',
  process: '✨',
  customer: '👥',
  live: '📺'
};

const QuickActionGrid: React.FC = () => {
  const handleActionClick = (page: string) => {
    Taro.switchTab({
      url: page
    }).catch(() => {
      Taro.navigateTo({
        url: page
      });
    });
  };

  return (
    <View className={styles.quickActionGrid}>
      {quickActions.map((action) => (
        <View
          key={action.id}
          className={styles.actionItem}
          onClick={() => handleActionClick(action.page)}
        >
          <View
            className={styles.actionIcon}
            style={{ backgroundColor: `${action.color}15` }}
          >
            <Text style={{ color: action.color }}>{iconMap[action.icon] || '📌'}</Text>
          </View>
          <Text className={styles.actionName}>{action.name}</Text>
        </View>
      ))}
    </View>
  );
};

export default QuickActionGrid;
