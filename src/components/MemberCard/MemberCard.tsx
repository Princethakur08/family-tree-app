import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface MemberCardProps {
  name: string;
  dob: string;
}

const MemberCard: React.FC<MemberCardProps> = ({
  name,
  dob,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>
        {name}
      </Text>

      <Text style={styles.dob}>
        DOB: {dob}
      </Text>
    </View>
  );
};

export default MemberCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
  },

  dob: {
    marginTop: 5,
    color: '#6B7280',
  },
});