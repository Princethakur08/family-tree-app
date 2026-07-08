import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  View,
  Text,
  Animated,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './AddMember.styles';
import { Input, AnimatedButton, CalendarPickerModal, GenderSelector } from '../../components';
import { getMembers, addMember } from '../../services/memberService';
import { Member } from '../../types/member.types';

const AddMemberScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [existingMembers, setExistingMembers] = useState<Member[]>([]);
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [father, setFather] = useState('');
  const [mother, setMother] = useState('');
  const [resolvedParentId, setResolvedParentId] = useState('');
  
  // Validation and Toast states
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const fetchMembers = async () => {
      const data = await getMembers();
      setExistingMembers(data);
    };
    fetchMembers();
  }, []);

  // Match Father's/Mother's name to resolve parent ID dynamically
  useEffect(() => {
    const fatherMatch = existingMembers.find(
      m => m.name.trim().toLowerCase() === father.trim().toLowerCase()
    );
    const motherMatch = existingMembers.find(
      m => m.name.trim().toLowerCase() === mother.trim().toLowerCase()
    );

    if (fatherMatch) {
      setResolvedParentId(fatherMatch.id);
    } else if (motherMatch) {
      setResolvedParentId(motherMatch.id);
    } else {
      setResolvedParentId('');
    }
  }, [father, mother, existingMembers]);

  const handleSave = async () => {
    // Name validation: required
    if (!name.trim()) {
      setNameError('Name is required');
      return;
    }
    setNameError('');

    // Phone validation: optional
    if (phone.length > 0) {
      const digitsOnly = phone.replace(/[^0-9]/g, '');
      if (phone.length !== 10 || digitsOnly.length !== 10) {
        setPhoneError('Phone number must be exactly 10 digits');
        return;
      }
    }
    setPhoneError('');

    // Match resolved parent IDs
    const matchedFather = existingMembers.find(
      m => m.name.trim().toLowerCase() === father.trim().toLowerCase()
    );
    const matchedMother = existingMembers.find(
      m => m.name.trim().toLowerCase() === mother.trim().toLowerCase()
    );

    const newMemberData = {
      name,
      dob,
      phone,
      address,
      gender,
      fatherId: matchedFather?.id,
      motherId: matchedMother?.id,
    };

    await addMember(newMemberData);

    // Trigger Toast Animation within the safe area preview
    setShowToast(true);
    Animated.sequence([
      Animated.timing(toastY, {
        toValue: 20, // Slide down
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.delay(1800), // Display duration
      Animated.timing(toastY, {
        toValue: -100, // Slide up
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowToast(false);
      navigation.navigate('FamilyTree');
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={{ height: insets.top, backgroundColor: '#1E3A8A' }} />
      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
        {/* Toast Notification Container */}
        {showToast && (
          <Animated.View
            style={[
              styles.toast,
              { transform: [{ translateY: toastY }] },
            ]}
          >
            <Text style={styles.toastText}>SUCCESS !!!</Text>
          </Animated.View>
        )}

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Add Family Member</Text>
          <AnimatedButton
            title="BACK"
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            textStyle={styles.backBtnText}
          />
        </View>

        {/* Card Section 1: Personal Details */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>Personal Information</Text>
          </View>

          <Input
            label="Full Name"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (nameError) setNameError('');
            }}
            placeholder="Enter full name"
          />
          {nameError ? (
            <Text style={styles.errorText}>{nameError}</Text>
          ) : null}

          <TouchableOpacity onPress={() => setShowDatePicker(true)} activeOpacity={0.7}>
            <View pointerEvents="none">
              <Input
                label="Date of Birth"
                value={dob}
                onChangeText={() => {}}
                placeholder="Select date (YYYY-MM-DD)"
              />
            </View>
          </TouchableOpacity>

          <GenderSelector value={gender} onChange={setGender} />

          <Input
            label="Phone Number"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              if (phoneError) setPhoneError('');
            }}
            placeholder="10-digit number"
          />
          {phoneError ? (
            <Text style={styles.errorText}>{phoneError}</Text>
          ) : null}

          <Input
            label="Address"
            value={address}
            onChangeText={setAddress}
            placeholder="Enter physical address"
          />
        </View>

        {/* Card Section 2: Family Relations */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>Family Relations</Text>
          </View>

          <Input
            label="Father's Name"
            value={father}
            onChangeText={setFather}
            placeholder="Enter father's name"
          />

          <Input
            label="Mother's Name"
            value={mother}
            onChangeText={setMother}
            placeholder="Enter mother's name"
          />

          {/* Dynamic Parent ID Display */}
          <View style={styles.parentMatchRow}>
            <Text style={styles.parentMatchLabel}>Resolved Parent ID:</Text>
            <Text
              style={[
                styles.parentMatchValue,
                resolvedParentId ? styles.matchedText : styles.unmatchedText,
              ]}
            >
              {resolvedParentId || 'No matching parent found'}
            </Text>
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.buttonContainer}>
          <AnimatedButton
            title="+ SAVE"
            onPress={handleSave}
            style={styles.saveBtn}
          />
        </View>

        <CalendarPickerModal
          visible={showDatePicker}
          onClose={() => setShowDatePicker(false)}
          onSelectDate={setDob}
          selectedDate={dob}
        />
      </ScrollView>
    </SafeAreaView>
    </View>
  );
};

export default AddMemberScreen;