import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface TreeNodeProps {
  name: string;
}

const TreeNode: React.FC<TreeNodeProps> = ({
  name,
}) => {
  return (
    <View style={styles.node}>
      <Text style={styles.name}>
        {name}
      </Text>
    </View>
  );
};

export default TreeNode;

const styles = StyleSheet.create({
  node: {
    minWidth: 120,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2563EB',
  },

  name: {
    fontWeight: '600',
    color: '#1E3A8A',
  },
});