import React from 'react';
import {
  View,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './Dashboard.styles';
import { AnimatedButton } from '../../components';

const DashboardScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={{ height: insets.top, backgroundColor: '#1E3A8A' }} />
      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
        {/* Decorative premium background shapes */}
        <View style={styles.bgGlowTop} />
        <View style={styles.bgGlowBottom} />

        {/* Navbar Container */}
        <View style={styles.navbar}>
          <Text style={styles.logoText}>Family Tree</Text>
          <AnimatedButton
            title="VIEW"
            onPress={() => navigation.navigate('FamilyTree')}
            style={styles.viewButton}
            textStyle={styles.viewButtonText}
          />
        </View>

        {/* Centered Add Member Area */}
        <View style={styles.centerContainer}>
          <Text style={styles.welcomeText}>Build Your Legacy</Text>
          <Text style={styles.subtitleText}>
            Add family members to map your generations
          </Text>
          
          <AnimatedButton
            title="+ ADD"
            onPress={() => navigation.navigate('AddMember')}
            style={styles.addButton}
            textStyle={styles.addButtonText}
            pulse={true}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default DashboardScreen;