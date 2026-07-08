import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './FamilyTree.styles';
import { Member } from './types';

// Hooks
import useFamilyTree from './hooks/useFamilyTree';
import useMemberActions from './hooks/useMemberActions';
import useToast from './hooks/useToast';

// Components
import Toast from './components/Toast';
import FamilyTreeHeader from './components/FamilyTreeHeader';
import EmptyState from './components/EmptyState';
import TreeView from './components/TreeView';
import MemberDetailsModal from './components/MemberDetailsModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';

/**
 * FamilyTreeScreen — lightweight orchestrator.
 *
 * Responsibilities:
 *   - Load hooks and connect them together
 *   - Manage screen-level state: selectedMember, deleteTarget
 *   - Render top-level layout and compose child components
 *   - Pass navigation callbacks down as props
 *
 * All business logic   → hooks/useMemberActions
 * All data loading     → hooks/useFamilyTree
 * All toast animation  → hooks/useToast
 * All modal UI         → components/MemberDetailsModal
 * All form state       → components/EditMemberForm, AddChildForm, AddSpouseForm
 * Tree rendering       → components/TreeView, TreeNode
 * Utilities            → utils/treeHelpers, validation, relationHelpers
 */
const FamilyTreeScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();

  // Data & actions
  const { members, loadMembers } = useFamilyTree();
  const { showToast, toastMessage, toastY, triggerToast } = useToast();
  const { saveChild, saveSpouse, saveChanges, executeDelete, saveAncestor } = useMemberActions(
    members,
    loadMembers,
    triggerToast
  );

  // Screen-level state
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Member | null>(null);

  const hasNoMembers = members.filter(m => !m.isSpouse).length === 0;

  // Opens the details modal for any member (used by tree nodes and "View Spouse" button)
  const handleOpenDetails = (member: Member) => {
    setSelectedMember(member);
  };

  const handleCloseModal = () => {
    setSelectedMember(null);
  };

  // Called by EditMemberForm on successful save — keeps modal open with updated data
  const handleUpdateMember = (updated: Member) => {
    setSelectedMember(updated);
  };

  // Triggers the delete confirmation dialog without performing the delete yet
  const handleDeleteRequest = (member: Member) => {
    setDeleteTarget(member);
  };

  // Runs after the user confirms deletion in the dialog
  const handleConfirmDelete = async (member: Member) => {
    setDeleteTarget(null);  // Close confirmation dialog
    setSelectedMember(null); // Close details modal
    await executeDelete(member);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F0F4FF' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={{ height: insets.top, backgroundColor: '#1E3A8A' }} />

      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
        {/* Toast notification overlay */}
        <Toast visible={showToast} message={toastMessage} translateY={toastY} />

        {/* Custom header bar */}
        <FamilyTreeHeader
          onNavigateDashboard={() => navigation.navigate('Dashboard')}
        />

        {/* Main content: empty state or populated tree */}
        {hasNoMembers ? (
          <EmptyState onAddMember={() => navigation.navigate('AddMember')} />
        ) : (
          <TreeView
            members={members}
            onNodePress={handleOpenDetails}
            onAddMember={() => navigation.navigate('AddMember')}
          />
        )}

        {/* Member details / edit / add-child / add-spouse modal.
            key={selectedMember.id} ensures internal modal state (isEditMode,
            showChildForm, showSpouseForm) resets when a different member is opened. */}
        {selectedMember && (
          <MemberDetailsModal
            key={selectedMember.id}
            selectedMember={selectedMember}
            members={members}
            onClose={handleCloseModal}
            onUpdateMember={handleUpdateMember}
            onSaveChild={saveChild}
            onSaveSpouse={saveSpouse}
            onSaveAncestor={saveAncestor}
            onSaveChanges={saveChanges}
            onDeleteRequest={handleDeleteRequest}
            onViewSpouse={handleOpenDetails}
          />
        )}

        {/* Delete confirmation dialog */}
        <DeleteConfirmationModal
          member={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      </SafeAreaView>
    </View>
  );
};

export default FamilyTreeScreen;
