import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  name: string;
  gender?: string;
  spouseRelation?: string;
  onPress?: () => void;
}

const FamilyTreeNode = ({ name, gender, spouseRelation, onPress }: Props) => {
  const firstName = name ? name.trim().split(/\s+/)[0] : '';
  const isMale = gender?.trim().toLowerCase() === 'male';
  const cardStyle = [styles.card, { borderColor: isMale ? '#93C5FD' : '#f473b3',   backgroundColor: isMale? '#EFF6FF': "#f7edf2" }];

  console.log("Name:", name);
  console.log("Gender:", gender);
  console.log("isFeMale:", isMale);

  return (
    <TouchableOpacity
      style={cardStyle}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {/* Name */}
      <Text style={styles.name} numberOfLines={1}>
        {firstName}
        {spouseRelation ? (
          <Text style={styles.spouseRelation}> {spouseRelation}</Text>
        ) : null}
      </Text>
    </TouchableOpacity>
  );
};

export default FamilyTreeNode;

const styles = StyleSheet.create({
  card: {
    // backgroundColor: '#EFF6FF', // Light blue background
    // borderColor is set dynamically based on gender in the component
    borderWidth: 1.5,
    borderRadius: 8,            // Rectangular with slightly rounded corners
    paddingVertical: 10,
    paddingHorizontal: 16,
    minWidth: 100,              // Ensure a minimum size
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    alignSelf: 'center',
  },

  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A8A',          // Dark blue text for readability
  },

  spouseRelation: {
    fontSize: 11,
    fontWeight: '400',
    color: '#64748B',          // Muted slate gray text
  },
});