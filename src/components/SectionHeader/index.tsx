import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface SectionHeaderProps {
  title: string;
  showMore?: boolean;
  moreText?: string;
  onMoreClick?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  showMore = false,
  moreText = '查看更多',
  onMoreClick
}) => {
  return (
    <View className={styles.sectionHeader}>
      <View className={styles.title}>
        <View className={styles.titleDot} />
        <Text>{title}</Text>
      </View>
      {showMore && (
        <View className={styles.more} onClick={onMoreClick}>
          <Text>{moreText}</Text>
          <Text>{'>'}</Text>
        </View>
      )}
    </View>
  );
};

export default SectionHeader;
