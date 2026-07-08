import React from 'react';
import { ScrollView, View } from 'react-native';
import TreeNode from './TreeNode';
import FloatingAddButton from './FloatingAddButton';
import styles from '../FamilyTree.styles';
import { Member } from '../types';
import { getRootMembers } from '../utils/treeHelpers';

interface TreeViewProps {
  members: Member[];
  onNodePress: (member: Member) => void;
  onAddMember: () => void;
}

/**
 * Scrollable family tree view.
 *
 * Responsible for:
 *   - Finding root members via getRootMembers()
 *   - Rendering each root as a recursive TreeNode
 *   - Providing both vertical and horizontal scroll
 *   - Rendering the FloatingAddButton at the bottom
 *
 * Extracted from FamilyTreeScreen.tsx lines 488–520.
 * All scroll content styles are unchanged.
 *
 * Usage:
 *   <TreeView
 *     members={members}
 *     onNodePress={handleOpenDetails}
 *     onAddMember={() => navigation.navigate('AddMember')}
 *   />
 */
const TreeView = ({ members, onNodePress, onAddMember }: TreeViewProps) => {
  const roots = getRootMembers(members);

  return (
    <ScrollView contentContainerStyle={styles.treeScrollContent}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalTreeScrollContent}
      >
        <View style={styles.treeWrapper}>
          {roots.map(root => (
            <TreeNode
              key={root.id}
              member={root}
              members={members}
              onNodePress={onNodePress}
            />
          ))}
        </View>
      </ScrollView>

      <FloatingAddButton onPress={onAddMember} />
    </ScrollView>
  );
};

export default TreeView;
