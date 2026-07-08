import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../FamilyTree.styles';

interface FloatingAddButtonProps {
  onPress: () => void;
}

/**
 * Floating "+ Add Member" button rendered at the bottom of the tree scroll view.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx lines 513–519.
 * All styles and activeOpacity are unchanged.
 *
 * Usage:
 *   <FloatingAddButton onPress={() => navigation.navigate('AddMember')} />
 */
const FloatingAddButton = ({ onPress }: FloatingAddButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.floatingAddBtn}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={styles.floatingAddBtnText}>+ Add Member</Text>
    </TouchableOpacity>
  );
};

export default FloatingAddButton;
