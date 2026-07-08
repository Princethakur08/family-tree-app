import React from 'react';
import { View, Text } from 'react-native';
import { AnimatedButton } from '../../../components';
import styles from '../FamilyTree.styles';

interface FamilyTreeHeaderProps {
  onNavigateDashboard: () => void;
}

/**
 * Custom header bar for the Family Tree screen.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx lines 455–464.
 * Accepts a callback instead of navigation directly so the component
 * remains navigation-agnostic and easier to test.
 *
 * Usage:
 *   <FamilyTreeHeader onNavigateDashboard={() => navigation.navigate('Dashboard')} />
 */
const FamilyTreeHeader = ({ onNavigateDashboard }: FamilyTreeHeaderProps) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🌳 Family Tree</Text>
      <AnimatedButton
        title="DASHBOARD"
        onPress={onNavigateDashboard}
        style={styles.dashboardBtn}
        textStyle={styles.dashboardBtnText}
      />
    </View>
  );
};

export default FamilyTreeHeader;
