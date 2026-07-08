import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './Splash.styles';

const SplashScreen = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  // Animation values for premium GSAP-like sequence
  const logoFade = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoSlide = useRef(new Animated.Value(30)).current;
  const tagFade = useRef(new Animated.Value(0)).current;
  const loaderFade = useRef(new Animated.Value(0)).current;

  // Tree Nodes joining animation states
  const nodeParentY = useRef(new Animated.Value(-50)).current;
  const nodeParentScale = useRef(new Animated.Value(0)).current;
  const nodeLeftX = useRef(new Animated.Value(-80)).current;
  const nodeLeftScale = useRef(new Animated.Value(0)).current;
  const nodeRightX = useRef(new Animated.Value(80)).current;
  const nodeRightScale = useRef(new Animated.Value(0)).current;
  const connectorsOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Entrance of logo badge & text
    Animated.stagger(200, [
      Animated.parallel([
        Animated.timing(logoFade, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(logoSlide, {
          toValue: 0,
          tension: 80,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 80,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(tagFade, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Sequential joining of tree nodes
    Animated.sequence([
      Animated.delay(650),
      Animated.parallel([
        // Parent drops down & expands
        Animated.parallel([
          Animated.timing(nodeParentY, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.spring(nodeParentScale, {
            toValue: 1,
            tension: 70,
            friction: 6,
            useNativeDriver: true,
          }),
        ]),
        // Left Child slides in & expands
        Animated.parallel([
          Animated.timing(nodeLeftX, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.spring(nodeLeftScale, {
            toValue: 1,
            tension: 70,
            friction: 6,
            useNativeDriver: true,
          }),
        ]),
        // Right Child slides in & expands
        Animated.parallel([
          Animated.timing(nodeRightX, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.spring(nodeRightScale, {
            toValue: 1,
            tension: 70,
            friction: 6,
            useNativeDriver: true,
          }),
        ]),
      ]),
      // 3. Slanted connecting lines fade in
      Animated.timing(connectorsOpacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      // 4. Spinner appears
      Animated.timing(loaderFade, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Dashboard');
    }, 4000);

    return () => clearTimeout(timer);
  }, [
    navigation,
    logoFade,
    logoScale,
    logoSlide,
    tagFade,
    loaderFade,
    nodeParentY,
    nodeParentScale,
    nodeLeftX,
    nodeLeftScale,
    nodeRightX,
    nodeRightScale,
    connectorsOpacity,
  ]);

  return (
    <View style={{ flex: 1, backgroundColor: '#F0F9FF' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={{ height: insets.top, backgroundColor: '#1E3A8A' }} />
      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
      {/* Decorative premium background glows */}
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <View style={styles.content}>
        {/* Stylized Logo Badge */}
        <Animated.View
          style={[
            styles.logoBadge,
            {
              opacity: logoFade,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Text style={styles.logoEmoji}>🌳</Text>
        </Animated.View>

        {/* Brand Text */}
        <Animated.Text
          style={[
            styles.logo,
            {
              opacity: logoFade,
              transform: [{ translateY: logoSlide }],
            },
          ]}
        >
          Family Tree
        </Animated.Text>

        <Animated.View
          style={[
            styles.taglineBadge,
            {
              opacity: tagFade,
            },
          ]}
        >
          <Text style={styles.tagline}>Connect Generations</Text>
        </Animated.View>

        {/* Animated Joining Tree Nodes Visual */}
        <View style={styles.treeVisualContainer}>
          {/* Parent Node */}
          <Animated.View
            style={[
              styles.visualNode,
              styles.visualNodeParent,
              {
                opacity: logoFade,
                transform: [
                  { translateY: nodeParentY },
                  { scale: nodeParentScale },
                ],
              },
            ]}
          >
            <Text style={styles.nodeText}>Grandparent</Text>
          </Animated.View>

          {/* Slanted Connectors */}
          <Animated.View
            style={[
              styles.connectorWrapper,
              { opacity: connectorsOpacity },
            ]}
          >
            <View style={styles.leftSlantConnector} />
            <View style={styles.rightSlantConnector} />
          </Animated.View>

          {/* Children Row */}
          <View style={styles.visualRow}>
            <Animated.View
              style={[
                styles.visualNode,
                {
                  opacity: logoFade,
                  transform: [
                    { translateX: nodeLeftX },
                    { scale: nodeLeftScale },
                  ],
                },
              ]}
            >
              <Text style={styles.nodeText}>Father</Text>
            </Animated.View>

            <Animated.View
              style={[
                styles.visualNode,
                {
                  opacity: logoFade,
                  transform: [
                    { translateX: nodeRightX },
                    { scale: nodeRightScale },
                  ],
                },
              ]}
            >
              <Text style={styles.nodeText}>Uncle</Text>
            </Animated.View>
          </View>
        </View>

        {/* Loading Spinner */}
        <Animated.View style={[styles.loaderContainer, { opacity: loaderFade }]}>
          <ActivityIndicator size="large" color="#0284C7" />
        </Animated.View>
      </View>
    </SafeAreaView>
    </View>
  );
};

export default SplashScreen;