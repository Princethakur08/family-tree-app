import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { GenderSelector, CalendarPickerModal } from '../../../components';
import styles from '../FamilyTree.styles';
import { Member, DynamicStyles } from '../types';
import { AncestorFormData } from '../hooks/useMemberActions';
import { validateName, validatePhone, validatePhoneInline } from '../utils/validation';

interface AddAncestorFormProps {
  selectedMember: Member;
  dynamicStyles: DynamicStyles;
  onSave: (data: AncestorFormData) => void;
  onClose: () => void;
}

/**
 * Add Ancestor card form shown inside the member details modal.
 *
 * Owns all local ancestor-field state:
 *   name, dob, gender, phone, address, relationship ('father' | 'mother')
 *
 * Follows the exact same architecture as AddChildForm and AddSpouseForm:
 *   - Local state
 *   - Local CalendarPickerModal
 *   - Internal validation via validateName / validatePhone
 *   - Calls onSave(data) only when all fields are valid
 *
 * The avatar colour is amber (#F59E0B) to distinguish upward-tree direction.
 *
 * Tree impact: after save, getRootMembers() in TreeView automatically
 * promotes the new ancestor to the root — no manual tree rebuild needed.
 */
const AddAncestorForm = ({
  selectedMember,
  dynamicStyles,
  onSave,
  onClose,
}: AddAncestorFormProps) => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [relationship, setRelationship] = useState<'father' | 'mother'>('father');

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    const nameErr = validateName(name);
    if (nameErr) { setNameError(nameErr); return; }
    setNameError('');

    const phoneErr = validatePhone(phone);
    if (phoneErr) { setPhoneError(phoneErr); return; }
    setPhoneError('');

    onSave({ name, dob, gender, phone, address, relationship });
  };

  return (
    <View style={[styles.modalCard, dynamicStyles.formCardStyle]}>

      {/* Top-Right Close Control */}
      <View style={styles.modalTopRightControls}>
        <TouchableOpacity
          onPress={onClose}
          style={[styles.controlPillBtn, styles.controlCloseBtn]}
        >
          <Text style={styles.controlCloseText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Overlapping Avatar Badge — amber to signal upward direction */}
      <View style={[styles.avatarContainer, localStyles.avatarAmber, dynamicStyles.avatarStyle]}>
        <Text style={styles.avatarText}>↑</Text>
      </View>

      {/* Title */}
      <Text style={[styles.detailsName, dynamicStyles.nameStyle]}>Add Ancestor</Text>
      <Text style={styles.detailsId}>FOR: {selectedMember.name}</Text>

      {/* Divider */}
      <View style={[styles.headerDivider, dynamicStyles.dividerStyle]} />

      {/* ── Relationship Toggle: Father / Mother ── */}
      <View style={localStyles.relationshipRow}>
        <Text style={styles.zebraLabel}>Relationship:</Text>
        <View style={localStyles.toggleGroup}>
          <TouchableOpacity
            style={[
              localStyles.toggleBtn,
              relationship === 'father' && localStyles.toggleBtnActive,
            ]}
            onPress={() => setRelationship('father')}
          >
            <Text
              style={[
                localStyles.toggleBtnText,
                relationship === 'father' && localStyles.toggleBtnTextActive,
              ]}
            >
              Father
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              localStyles.toggleBtn,
              relationship === 'mother' && localStyles.toggleBtnActive,
            ]}
            onPress={() => setRelationship('mother')}
          >
            <Text
              style={[
                localStyles.toggleBtnText,
                relationship === 'mother' && localStyles.toggleBtnTextActive,
              ]}
            >
              Mother
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Zebra Input Rows ── */}
      <View style={[styles.zebraGrid, dynamicStyles.gridStyle]}>

        {/* Full Name */}
        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Full Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={name}
            onChangeText={text => {
              setName(text);
              if (nameError) setNameError('');
            }}
            placeholder="Enter full name"
            placeholderTextColor="#94A3B8"
          />
        </View>
        {nameError ? (
          <Text style={[styles.innerErrorText, { paddingHorizontal: 16, marginTop: -4, marginBottom: 4 }]}>
            {nameError}
          </Text>
        ) : null}

        {/* Date of Birth */}
        <TouchableOpacity
          style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.zebraLabel}>Date of Birth:</Text>
          <Text style={[styles.inlineInput, !dob && { color: '#94A3B8' }]}>
            {dob || 'Select Date'}
          </Text>
        </TouchableOpacity>

        {/* Gender */}
        <View style={[styles.zebraRow, dynamicStyles.rowStyle, { zIndex: 10 }]}>
          <Text style={styles.zebraLabel}>Gender:</Text>
          <GenderSelector value={gender} onChange={setGender} label="" />
        </View>

        {/* Phone */}
        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Phone:</Text>
          <TextInput
            style={styles.inlineInput}
            value={phone}
            onChangeText={text => {
              setPhone(text);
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

        {/* Address */}
        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Address:</Text>
          <TextInput
            style={styles.inlineInput}
            value={address}
            onChangeText={setAddress}
            placeholder="Enter address"
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Preview row — shows who becomes the parent of whom */}
        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>
            {relationship === 'father' ? 'Father of:' : 'Mother of:'}
          </Text>
          <Text style={styles.zebraValue}>{selectedMember.name}</Text>
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={[styles.formSaveBtn, { backgroundColor: '#F59E0B', shadowColor: '#F59E0B' }]}
        onPress={handleSave}
      >
        <Text style={styles.formSaveBtnText}>SAVE</Text>
      </TouchableOpacity>

      {/* Calendar Picker — managed locally by this form */}
      <CalendarPickerModal
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        onSelectDate={dateStr => {
          setDob(dateStr);
          setShowDatePicker(false);
        }}
        selectedDate={dob}
      />
    </View>
  );
};

// Local styles scoped to this component only
const localStyles = StyleSheet.create({
  avatarAmber: {
    backgroundColor: '#F59E0B',
  },

  relationshipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 12,
  },

  toggleGroup: {
    flexDirection: 'row',
    gap: 8,
  },

  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    backgroundColor: 'transparent',
  },

  toggleBtnActive: {
    backgroundColor: '#F59E0B',
  },

  toggleBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F59E0B',
  },

  toggleBtnTextActive: {
    color: '#FFFFFF',
  },
});

export default AddAncestorForm;
