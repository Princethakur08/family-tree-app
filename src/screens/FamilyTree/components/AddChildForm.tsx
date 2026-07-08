import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { GenderSelector, CalendarPickerModal } from '../../../components';
import styles from '../FamilyTree.styles';
import { Member, DynamicStyles } from '../types';
import { ChildFormData } from '../hooks/useMemberActions';
import { validateName, validatePhone, validatePhoneInline } from '../utils/validation';
import { getParentNames } from '../utils/relationHelpers';

interface AddChildFormProps {
  selectedMember: Member;
  spouseRecord: Member | null;
  dynamicStyles: DynamicStyles;
  onSave: (data: ChildFormData) => void;
  onClose: () => void;
}

/**
 * Add Child card form shown inside the member details modal.
 *
 * Owns all local child-field state:
 *   childName, childDob, childGender, childPhone, childAddress
 *
 * Extracted from FamilyTreeScreen.tsx lines 529–646.
 * Validates internally before calling onSave(data).
 * Father/Mother display uses getParentNames() from relationHelpers.
 * CalendarPickerModal is managed locally by this component.
 */
const AddChildForm = ({
  selectedMember,
  spouseRecord,
  dynamicStyles,
  onSave,
  onClose,
}: AddChildFormProps) => {
  const [childName, setChildName] = useState('');
  const [childDob, setChildDob] = useState('');
  const [childGender, setChildGender] = useState('');
  const [childPhone, setChildPhone] = useState('');
  const [childAddress, setChildAddress] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { fatherName, motherName } = getParentNames(selectedMember, spouseRecord);

  const handleSave = () => {
    const nameErr = validateName(childName);
    if (nameErr) { setNameError(nameErr); return; }
    setNameError('');

    const phoneErr = validatePhone(childPhone);
    if (phoneErr) { setPhoneError(phoneErr); return; }
    setPhoneError('');

    onSave({ name: childName, dob: childDob, phone: childPhone, address: childAddress, gender: childGender });
  };

  return (
    <View style={[styles.modalCard, dynamicStyles.formCardStyle]}>
      {/* Top-Right Absolute Close Control */}
      <View style={styles.modalTopRightControls}>
        <TouchableOpacity
          onPress={onClose}
          style={[styles.controlPillBtn, styles.controlCloseBtn]}
        >
          <Text style={styles.controlCloseText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Overlapping Avatar Badge */}
      <View style={[styles.avatarContainer, styles.avatarContainerGreen, dynamicStyles.avatarStyle]}>
        <Text style={styles.avatarText}>+</Text>
      </View>

      {/* Title */}
      <Text style={[styles.detailsName, dynamicStyles.nameStyle]}>Add Child</Text>
      <Text style={styles.detailsId}>FOR: {selectedMember.name}</Text>

      {/* Divider Line */}
      <View style={[styles.headerDivider, dynamicStyles.dividerStyle]} />

      {/* Zebra-style Input Rows */}
      <View style={[styles.zebraGrid, dynamicStyles.gridStyle]}>
        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Full Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={childName}
            onChangeText={text => {
              setChildName(text);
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

        <TouchableOpacity
          style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.zebraLabel}>Date of Birth:</Text>
          <Text style={[styles.inlineInput, !childDob && { color: '#94A3B8' }]}>
            {childDob || 'Select Date'}
          </Text>
        </TouchableOpacity>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, { zIndex: 10 }]}>
          <Text style={styles.zebraLabel}>Gender:</Text>
          <GenderSelector value={childGender} onChange={setChildGender} label="" />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Phone:</Text>
          <TextInput
            style={styles.inlineInput}
            value={childPhone}
            onChangeText={text => {
              setChildPhone(text);
              setPhoneError(validatePhoneInline(text));
            }}
            placeholder="10-digit number"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Address:</Text>
          <TextInput
            style={styles.inlineInput}
            value={childAddress}
            onChangeText={setChildAddress}
            placeholder="Enter address"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Father:</Text>
          <Text style={styles.zebraValue}>{fatherName}</Text>
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Mother:</Text>
          <Text style={styles.zebraValue}>{motherName}</Text>
        </View>
      </View>

      {phoneError ? <Text style={styles.innerErrorText}>{phoneError}</Text> : null}

      {/* Save Child Button */}
      <TouchableOpacity
        style={[styles.formSaveBtn, { backgroundColor: '#0284C7', shadowColor: '#0284C7' }]}
        onPress={handleSave}
      >
        <Text style={styles.formSaveBtnText}>SAVE</Text>
      </TouchableOpacity>

      {/* Calendar Picker — managed locally */}
      <CalendarPickerModal
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        onSelectDate={dateStr => {
          setChildDob(dateStr);
          setShowDatePicker(false);
        }}
        selectedDate={childDob}
      />
    </View>
  );
};

export default AddChildForm;
