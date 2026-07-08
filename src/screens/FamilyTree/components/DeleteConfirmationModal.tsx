import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../FamilyTree.styles';
import { Member } from '../types';

interface DeleteConfirmationModalProps {
  member: Member | null;
  onCancel: () => void;
  onConfirm: (member: Member) => void;
}

/**
 * Confirmation dialog shown before permanently deleting a member.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx lines 1005–1032.
 * Renders nothing when member is null.
 *
 * Usage:
 *   <DeleteConfirmationModal
 *     member={deleteTarget}
 *     onCancel={() => setDeleteTarget(null)}
 *     onConfirm={member => executeDelete(member)}
 *   />
 */
const DeleteConfirmationModal = ({
  member,
  onCancel,
  onConfirm,
}: DeleteConfirmationModalProps) => {
  if (!member) return null;

  return (
    <Modal transparent animationType="fade" visible={!!member}>
      <View style={styles.alertBackdrop}>
        <View style={styles.alertCard}>
          <Text style={[styles.alertSubtitle, { fontSize: 16, marginTop: 8, fontWeight: '700' }]}>
            Are you sure you want to delete{' '}
            <Text style={{ fontWeight: '800', color: '#1E3A8A' }}>{member.name}</Text>?
          </Text>
          <Text style={styles.alertWarningText}>
            This will permanently remove them and clean up all family relationships.
          </Text>
          <View style={styles.alertButtonRow}>
            <TouchableOpacity
              style={[styles.alertBtn, styles.alertBtnCancel]}
              onPress={onCancel}
            >
              <Text style={styles.alertBtnTextCancel}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.alertBtn, styles.alertBtnDelete]}
              onPress={() => onConfirm(member)}
            >
              <Text style={styles.alertBtnTextDelete}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteConfirmationModal;
