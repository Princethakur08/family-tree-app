import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './MemberDetails.styles';

import {
  Header,
  Button,
} from '../../components';

const MemberDetailsScreen = () => {
  const insets = useSafeAreaInsets();
  const member = {
    id: '1',
    name: 'John Doe',
    dob: '01 Jan 1950',
    phone: '9876543210',
    address: 'New York',
    father: '-',
    mother: '-',
    children: 'Robert Doe',
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={{ height: insets.top, backgroundColor: '#1E3A8A' }} />
      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header title="Member Details" />

        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>
            {member.name}
          </Text>

          <Text style={styles.label}>Date of Birth</Text>
          <Text style={styles.value}>
            {member.dob}
          </Text>

          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>
            {member.phone}
          </Text>

          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>
            {member.address}
          </Text>

          <Text style={styles.label}>Father</Text>
          <Text style={styles.value}>
            {member.father}
          </Text>

          <Text style={styles.label}>Mother</Text>
          <Text style={styles.value}>
            {member.mother}
          </Text>

          <Text style={styles.label}>Children</Text>
          <Text style={styles.value}>
            {member.children}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Edit Member"
            onPress={() => {
              console.log('Edit Member');
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
    </View>
  );
};

export default MemberDetailsScreen;