import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { GenderSelector, CalendarPickerModal } from '../../../components';
import styles from '../FamilyTree.styles';
import { Member, DynamicStyles } from '../types';
import { EditFormData } from '../hooks/useMemberActions';
import { validateName, validatePhone, validatePhoneInline } from '../utils/validation';

interface EditMemberFormProps {
  member: Member;
  dynamicStyles: DynamicStyles;
  onSave: (data: EditFormData) => void;
  onClose: () => void;
}

/**
 * Edit mode form card shown inside the member details modal.
 *
 * Owns all local edit-field state:
 *   editName, editDob, editGender, editPhone, editAddress
 *
 * Extracted from FamilyTreeScreen.tsx lines 775–875 (the isEditMode branch).
 * All field layout, styles, CalendarPickerModal integration, and
 * GenderSelector usage are identical.
 *
 * Validates internally before calling onSave(data).
 */
const EditMemberForm = ({
  member,
  dynamicStyles,
  onSave,
  onClose,
}: EditMemberFormProps) => {
  const [editName, setEditName] = useState(member.name || '');
  const [editDob, setEditDob] = useState(member.dob || '');
  const [editGender, setEditGender] = useState(member.gender || '');
  const [editPhone, setEditPhone] = useState(member.phone || '');
  const [editAddress, setEditAddress] = useState(member.address || '');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    const nameErr = validateName(editName);
    if (nameErr) { setNameError(nameErr); return; }
    setNameError('');

    const phoneErr = validatePhone(editPhone);
    if (phoneErr) { setPhoneError(phoneErr); return; }
    setPhoneError('');

    onSave({ name: editName, dob: editDob, gender: editGender, phone: editPhone, address: editAddress });
  };

  return (
    <>
      {/* Top-Right Absolute Controls for Edit Mode */}
      <View style={styles.modalTopRightControls}>
        <TouchableOpacity
          style={[styles.controlPillBtn, styles.controlCloseBtn]}
          onPress={onClose}
        >
          <Text style={styles.controlCloseText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Avatar with member initial */}
      <View style={[styles.avatarContainer, dynamicStyles.avatarStyle]}>
        <Text style={styles.avatarText}>
          {member.name ? member.name.charAt(0).toUpperCase() : '?'}
        </Text>
      </View>

      {/* Title */}
      <Text style={[styles.detailsName, dynamicStyles.nameStyle]}>Edit Details</Text>
      <Text style={styles.detailsId}>MEMBER ID: {member.id}</Text>

      {/* Divider */}
      <View style={[styles.headerDivider, dynamicStyles.dividerStyle]} />

      {/* Zebra Input Rows */}
      <View style={[styles.zebraGrid, dynamicStyles.gridStyle]}>
        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Full Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={editName}
            onChangeText={text => {
              setEditName(text);
              if (nameError) setNameError('');
            }}
            placeholderTextColor="#94A3B8"
          />
        </View>
        {nameError ? (
          <Text style={[styles.innerErrorText, { paddingHorizontal: 16, marginTop: -4, marginBottom: 4 }]}>
            {nameError}
          </Text>
        ) : null}

        <TouchableOpacity
          style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.zebraLabel}>Date of Birth:</Text>
          <Text style={[styles.inlineInput, !editDob && { color: '#94A3B8' }]}>
            {editDob || 'Select Date'}
          </Text>
        </TouchableOpacity>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, { zIndex: 10 }]}>
          <Text style={styles.zebraLabel}>Gender:</Text>
          <GenderSelector value={editGender} onChange={setEditGender} label="" />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Phone:</Text>
          <TextInput
            style={styles.inlineInput}
            value={editPhone}
            onChangeText={text => {
              setEditPhone(text);
              setPhoneError(validatePhoneInline(text));
            }}
            placeholder="10-digit number"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            maxLength={10}
          />
        </View>
        {phoneError ? (
          <Text style={[styles.innerErrorText, { paddingHorizontal: 16, marginTop: -4, marginBottom: 4 }]}>
            {phoneError}
          </Text>
        ) : null}

        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Address:</Text>
          <TextInput
            style={styles.inlineInput}
            value={editAddress}
            onChangeText={setEditAddress}
            placeholder="Enter address"
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      {/* Save Changes Button */}
      <TouchableOpacity
        style={[styles.formSaveBtn, { backgroundColor: '#0284C7', shadowColor: '#0284C7' }]}
        onPress={handleSave}
      >
        <Text style={styles.formSaveBtnText}>UPDATE</Text>
      </TouchableOpacity>

      {/* Calendar Picker — managed locally by this form */}
      <CalendarPickerModal
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        onSelectDate={dateStr => {
          setEditDob(dateStr);
          setShowDatePicker(false);
        }}
        selectedDate={editDob}
      />
    </>
  );
};

export default EditMemberForm;
