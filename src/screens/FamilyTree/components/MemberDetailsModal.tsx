import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import styles from '../FamilyTree.styles';
import { Member, DynamicStyles } from '../types';
import { ChildFormData, EditFormData, SpouseFormData, AncestorFormData } from '../hooks/useMemberActions';
import { getSpouse, getFather, getMother, isRootMember } from '../utils/treeHelpers';
import { getDisplayName } from '../utils/relationHelpers';
import EditMemberForm from './EditMemberForm';
import AddChildForm from './AddChildForm';
import AddSpouseForm from './AddSpouseForm';
import AddAncestorForm from './AddAncestorForm';




interface MemberDetailsModalProps {
  selectedMember: Member;
  members: Member[];
  onClose: () => void;
  onUpdateMember: (updated: Member) => void;
  onSaveChild: (member: Member, data: ChildFormData) => Promise<{ success: boolean }>;
  onSaveSpouse: (member: Member, data: SpouseFormData) => Promise<{ success: boolean }>;
  onSaveAncestor: (member: Member, data: AncestorFormData) => Promise<{ success: boolean }>;
  onSaveChanges: (
    member: Member,
    data: EditFormData
  ) => Promise<{ success: boolean; updatedMember?: Member }>;
  onDeleteRequest: (member: Member) => void;
  onViewSpouse: (member: Member) => void;
}

/**
 * Modal orchestrator for member details, editing, and adding relations.
 *
 * Extracted from FamilyTreeScreen.tsx lines 523–998.
 * Manages internal UI state:
 *   - isEditMode      (view vs edit form)
 *   - showChildForm   (add child card)
 *   - showSpouseForm  (add spouse card)
 *
 * Dynamic responsive styles are computed here (previously in the screen).
 * Uses key={selectedMember.id} in the parent so state resets on member change.
 */
const MemberDetailsModal = ({
  selectedMember,
  members,
  onClose,
  onUpdateMember,
  onSaveChild,
  onSaveSpouse,
  onSaveAncestor,
  onSaveChanges,
  onDeleteRequest,
  onViewSpouse,
}: MemberDetailsModalProps) => {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isSmallScreen = screenHeight < 720;

  const [isEditMode, setIsEditMode] = useState(false);
  const [showChildForm, setShowChildForm] = useState(false);
  const [showSpouseForm, setShowSpouseForm] = useState(false);
  const [showAncestorForm, setShowAncestorForm] = useState(false);

  // Dynamic responsive styles — extracted verbatim from FamilyTreeScreen lines 92–133
  const dynamicStyles: DynamicStyles = {
    cardStyle: {
      maxWidth: screenWidth > 500 ? 440 : screenWidth * 0.92,
      borderRadius: isSmallScreen ? 24 : 28,
      padding: isSmallScreen ? 18 : 24,
      marginTop: isSmallScreen ? 30 : 40,
    },
    formCardStyle: {
      maxWidth: screenWidth > 500 ? 440 : screenWidth * 0.92,
      borderRadius: isSmallScreen ? 24 : 28,
      padding: isSmallScreen ? 18 : 24,
      marginTop: 10,
    },
    avatarStyle: {
      width: isSmallScreen ? 76 : 88,
      height: isSmallScreen ? 76 : 88,
      borderRadius: isSmallScreen ? 38 : 44,
      top: isSmallScreen ? -38 : -46,
    },
    nameStyle: {
      marginTop: isSmallScreen ? 34 : 42,
      fontSize: isSmallScreen ? 20 : 24,
    },
    dividerStyle: {
      marginVertical: isSmallScreen ? 12 : 18,
    },
    rowStyle: {
      paddingVertical: isSmallScreen ? 8 : 11,
      paddingHorizontal: isSmallScreen ? 12 : 16,
    },
    gridStyle: {
      marginBottom: isSmallScreen ? 12 : 20,
    },
    buttonHeight: {
      height: isSmallScreen ? 42 : 48,
    },
  };

  const spouseRecord = getSpouse(selectedMember, members);
  const fatherRecord = getFather(selectedMember, members);
  const motherRecord = getMother(selectedMember, members);

  // Handlers for form saves
  const handleSaveChanges = async (data: EditFormData) => {
    const result = await onSaveChanges(selectedMember, data);
    if (result.success && result.updatedMember) {
      onUpdateMember(result.updatedMember);
      setIsEditMode(false);
    }
  };

  const handleSaveChild = async (data: ChildFormData) => {
    const result = await onSaveChild(selectedMember, data);
    if (result.success) {
      setShowChildForm(false);
      onClose(); // matches original: setSelectedMember(null)
    }
  };

  const handleSaveSpouse = async (data: SpouseFormData) => {
    const result = await onSaveSpouse(selectedMember, data);
    if (result.success) {
      setShowSpouseForm(false);
      onClose(); // matches original: setSelectedMember(null)
    }
  };

  const handleSaveAncestor = async (data: AncestorFormData) => {
    const result = await onSaveAncestor(selectedMember, data);
    if (result.success) {
      setShowAncestorForm(false);
      onClose(); // close modal — tree auto-updates via getRootMembers()
    }
  };

  const isRoot = isRootMember(selectedMember);

  return (
    <View style={styles.modalBackdrop}>
      <ScrollView contentContainerStyle={styles.modalScrollContainer}>

        {/* ── 1. Add Child Card ── */}
        {showChildForm && (
          <AddChildForm
            selectedMember={selectedMember}
            spouseRecord={spouseRecord}
            dynamicStyles={dynamicStyles}
            onSave={handleSaveChild}
            onClose={() => setShowChildForm(false)}
          />
        )}

        {/* ── 2. Add Spouse Card ── */}
        {showSpouseForm && (
          <AddSpouseForm
            selectedMember={selectedMember}
            dynamicStyles={dynamicStyles}
            onSave={handleSaveSpouse}
            onClose={() => setShowSpouseForm(false)}
          />
        )}

        {/* ── 3. Add Ancestor Card ── */}
        {showAncestorForm && (
          <AddAncestorForm
            selectedMember={selectedMember}
            dynamicStyles={dynamicStyles}
            onSave={handleSaveAncestor}
            onClose={() => setShowAncestorForm(false)}
          />
        )}

        {/* ── 4. Member Details / Edit Card ── */}
        {!showChildForm && !showSpouseForm && !showAncestorForm && (
          <View style={[styles.modalCard, dynamicStyles.cardStyle]}>
            {isEditMode ? (
              /* ── Edit Mode ── */
              <EditMemberForm
                member={selectedMember}
                dynamicStyles={dynamicStyles}
                onSave={handleSaveChanges}
                onClose={() => setIsEditMode(false)}
              />
            ) : (
              /* ── View Mode ── */
              <>
                {/* Top-Right Controls */}
                <View style={styles.modalTopRightControls}>
                  <TouchableOpacity
                    style={styles.controlPillBtn}
                    onPress={() => setIsEditMode(true)}
                  >
                    <Text style={styles.controlPillText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.controlPillBtn, styles.controlCloseBtn]}
                    onPress={onClose}
                  >
                    <Text style={styles.controlCloseText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Avatar Badge */}
                <View style={[styles.avatarContainer, dynamicStyles.avatarStyle]}>
                  <Text style={styles.avatarText}>
                    {selectedMember.name ? selectedMember.name.charAt(0).toUpperCase() : '?'}
                  </Text>
                </View>

                {/* Centered Name (with spouse label) and ID */}
                <Text style={[styles.detailsName, dynamicStyles.nameStyle]}>
                  {getDisplayName(selectedMember, members)}
                </Text>
                <Text style={styles.detailsId}>MEMBER ID: {selectedMember.id}</Text>

                {/* Divider */}
                <View style={[styles.headerDivider, dynamicStyles.dividerStyle]} />

                {/* Zebra Details List */}
                <View style={[styles.zebraGrid, dynamicStyles.gridStyle]}>
                  {[
                    { label: 'DOB:', value: selectedMember.dob || '-' },
                    { label: 'Gender:', value: selectedMember.gender || '-' },
                    { label: 'Phone:', value: selectedMember.phone || '-' },
                    { label: 'Address:', value: selectedMember.address || '-' },
                    { label: 'Father:', value: fatherRecord ? fatherRecord.name : 'None' },
                    { label: 'Mother:', value: motherRecord ? motherRecord.name : 'None' },
                    {
                      label: 'Parent ID:',
                      value: selectedMember.fatherId || selectedMember.motherId || 'None (Root)',
                    },
                  ].map((item, index) => (
                    <View
                      key={item.label}
                      style={[
                        styles.zebraRow,
                        dynamicStyles.rowStyle,
                        index % 2 === 1 && styles.zebraRowAlternate,
                      ]}
                    >
                      <Text style={styles.zebraLabel}>{item.label}</Text>
                      <Text style={styles.zebraValue}>{item.value}</Text>
                    </View>
                  ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.modalBottomActions}>
                  <View style={styles.actionButtonsRow}>
                    <TouchableOpacity
                      style={[styles.actionBtnChild, dynamicStyles.buttonHeight]}
                      onPress={() => setShowChildForm(true)}
                    >
                      <Text style={styles.actionBtnText}>+ Child</Text>
                    </TouchableOpacity>

                    {spouseRecord ? (
                      <TouchableOpacity
                        style={[styles.actionBtnViewSpouse, dynamicStyles.buttonHeight]}
                        onPress={() => onViewSpouse(spouseRecord)}
                      >
                        <Text style={styles.actionBtnViewSpouseText}>Spouse ⚭</Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        style={[styles.actionBtnSpouse, dynamicStyles.buttonHeight]}
                        onPress={() => setShowSpouseForm(true)}
                      >
                        <Text style={styles.actionBtnText}>+ Spouse</Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  {/* Ancestor button — full width, amber */}
                  {isRoot && (
                    <TouchableOpacity
                      style={[
                        styles.actionBtnAncestor,
                        dynamicStyles.buttonHeight,
                      ]}
                      onPress={() => setShowAncestorForm(true)}
                    >
                      <Text style={styles.actionBtnAncestorText}>
                        + Add Ancestor
                      </Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={[styles.actionBtnDeleteMember, dynamicStyles.buttonHeight]}
                    onPress={() => onDeleteRequest(selectedMember)}
                  >
                    <Text style={styles.actionBtnDeleteMemberText}>Delete Member</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MemberDetailsModal;
