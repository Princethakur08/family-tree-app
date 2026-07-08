import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { GenderSelector, CalendarPickerModal } from '../../../components';
import styles from '../FamilyTree.styles';
import { Member, DynamicStyles } from '../types';
import { SpouseFormData } from '../hooks/useMemberActions';
import { validateName, validatePhone, validatePhoneInline } from '../utils/validation';
import { resolveSpouseGender } from '../utils/relationHelpers';

interface AddSpouseFormProps {
  selectedMember: Member;
  dynamicStyles: DynamicStyles;
  onSave: (data: SpouseFormData) => void;
  onClose: () => void;
}

/**
 * Add Spouse card form shown inside the member details modal.
 *
 * Owns all local spouse-field state:
 *   spouseName, spouseDob, spouseAddress, spousePhone,
 *   spouseFatherName, spouseMotherName, spouseGender
 *
 * Extracted from FamilyTreeScreen.tsx lines 648–770.
 * Initial spouseGender is pre-set to the opposite of selectedMember's
 * gender using resolveSpouseGender() — matching the original inline logic
 * (lines 969–976).
 *
 * Validates internally before calling onSave(data).
 * CalendarPickerModal is managed locally by this component.
 */
const AddSpouseForm = ({
  selectedMember,
  dynamicStyles,
  onSave,
  onClose,
}: AddSpouseFormProps) => {
  const [spouseName, setSpouseName] = useState('');
  const [spouseDob, setSpouseDob] = useState('');
  const [spouseAddress, setSpouseAddress] = useState('');
  const [spousePhone, setSpousePhone] = useState('');
  const [spouseFatherName, setSpouseFatherName] = useState('');
  const [spouseMotherName, setSpouseMotherName] = useState('');
  // Pre-select opposite gender — mirrors original lines 969–976
  const [spouseGender, setSpouseGender] = useState(resolveSpouseGender(selectedMember.gender));

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    const nameErr = validateName(spouseName);
    if (nameErr) { setNameError(nameErr); return; }
    setNameError('');

    const phoneErr = validatePhone(spousePhone);
    if (phoneErr) { setPhoneError(phoneErr); return; }
    setPhoneError('');

    onSave({
      name: spouseName,
      dob: spouseDob,
      address: spouseAddress,
      phone: spousePhone,
      gender: spouseGender,
      fatherName: spouseFatherName,
      motherName: spouseMotherName,
    });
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
      <View style={[styles.avatarContainer, styles.avatarContainerPurple, dynamicStyles.avatarStyle]}>
        <Text style={styles.avatarText}>+</Text>
      </View>

      {/* Title */}
      <Text style={[styles.detailsName, dynamicStyles.nameStyle]}>Add Spouse</Text>
      <Text style={styles.detailsId}>
        FOR: {selectedMember.name} (ID: {selectedMember.id})
      </Text>

      {/* Divider Line */}
      <View style={[styles.headerDivider, dynamicStyles.dividerStyle]} />

      {/* Zebra-style Input Rows */}
      <View style={[styles.zebraGrid, dynamicStyles.gridStyle]}>
        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Full Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={spouseName}
            onChangeText={text => {
              setSpouseName(text);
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
          <Text style={[styles.inlineInput, !spouseDob && { color: '#94A3B8' }]}>
            {spouseDob || 'Select Date'}
          </Text>
        </TouchableOpacity>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, { zIndex: 10 }]}>
          <Text style={styles.zebraLabel}>Gender:</Text>
          <GenderSelector value={spouseGender} onChange={setSpouseGender} label="" />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Phone:</Text>
          <TextInput
            style={styles.inlineInput}
            value={spousePhone}
            onChangeText={text => {
              setSpousePhone(text);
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
            value={spouseAddress}
            onChangeText={setSpouseAddress}
            placeholder="Enter address"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle, styles.zebraRowAlternate]}>
          <Text style={styles.zebraLabel}>Father's Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={spouseFatherName}
            onChangeText={setSpouseFatherName}
            placeholder="Father's name"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={[styles.zebraRow, dynamicStyles.rowStyle]}>
          <Text style={styles.zebraLabel}>Mother's Name:</Text>
          <TextInput
            style={styles.inlineInput}
            value={spouseMotherName}
            onChangeText={setSpouseMotherName}
            placeholder="Mother's name"
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      {phoneError ? <Text style={styles.innerErrorText}>{phoneError}</Text> : null}

      {/* Save Spouse Button */}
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
          setSpouseDob(dateStr);
          setShowDatePicker(false);
        }}
        selectedDate={spouseDob}
      />
    </View>
  );
};

export default AddSpouseForm;
