import React from 'react';
import { View } from 'react-native';
import FamilyTreeNode from '../FamilyTreeNode';
import styles from '../FamilyTree.styles';
import { TreeNodeProps } from '../types';

/**
 * Recursive tree node component.
 *
 * Extracted verbatim from the inline TreeNode component at the top of
 * FamilyTreeScreen.tsx (lines 22–81). Renders a single member card via
 * FamilyTreeNode and recursively renders all its children with connector
 * lines between them.
 *
 * No modal logic lives here — onNodePress propagates upward.
 */
const TreeNode = ({ member, members, onNodePress }: TreeNodeProps) => {
  const children = members.filter(
    m => (m.fatherId === member.id || m.motherId === member.id) && !m.isSpouse
  );

  return (
    <View style={styles.treeNodeContainer}>
      <FamilyTreeNode
        name={member.name}
        gender={member.gender}
        onPress={() => onNodePress(member)}
      />

      {children.length > 0 && (
        <View style={styles.childrenContainer}>
          <View style={styles.parentConnectorLine} />
          <View style={styles.childrenRow}>
            {children.map((child, index) => {
              const isFirst = index === 0;
              const isLast = index === children.length - 1;
              return (
                <View key={child.id} style={styles.childColumn}>
                  <View style={styles.connectorRow}>
                    <View
                      style={[
                        styles.connectorHalf,
                        { borderRightWidth: 1, borderRightColor: '#BFDBFE' },
                        isFirst && { opacity: 0 },
                        !isFirst && { borderTopWidth: 2, borderTopColor: '#BFDBFE' },
                      ]}
                    />
                    <View
                      style={[
                        styles.connectorHalf,
                        { borderLeftWidth: 1, borderLeftColor: '#BFDBFE' },
                        isLast && { opacity: 0 },
                        !isLast && { borderTopWidth: 2, borderTopColor: '#BFDBFE' },
                      ]}
                    />
                  </View>
                  <TreeNode
                    member={child}
                    members={members}
                    onNodePress={onNodePress}
                  />
                </View>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
};

export default TreeNode;
