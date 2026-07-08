import React from 'react';
import { View, Text } from 'react-native';
import { AnimatedButton } from '../../../components';
import styles from '../FamilyTree.styles';

interface EmptyStateProps {
  onAddMember: () => void;
}

/**
 * Empty state card shown when no members exist in the family tree.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx lines 467–486.
 * All styles, text, emoji, and layout are identical.
 *
 * Usage:
 *   <EmptyState onAddMember={() => navigation.navigate('AddMember')} />
 */
const EmptyState = ({ onAddMember }: EmptyStateProps) => {
  return (
    <View style={styles.emptyStateContainer}>
      <View style={styles.emptyCardContainer}>
        <View style={styles.emptyIconCircle}>
          <Text style={styles.emptyIconEmoji}>🌳</Text>
        </View>

        <Text style={styles.emptyCardTitle}>Begin Your Legacy</Text>
        <Text style={styles.emptyCardSubtitle}>
          Your family tree is currently empty. Add your first member to start mapping your generations in this beautiful lineage visualizer!
        </Text>

        <AnimatedButton
          title="+ ADD MEMBER"
          onPress={onAddMember}
          style={styles.emptyAddBtn}
          pulse={true}
        />
      </View>
    </View>
  );
};

export default EmptyState;
