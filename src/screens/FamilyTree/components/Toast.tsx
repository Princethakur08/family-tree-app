import React from 'react';
import { Animated, Text } from 'react-native';
import styles from '../FamilyTree.styles';

interface ToastProps {
  visible: boolean;
  message: string;
  translateY: Animated.Value;
}

/**
 * Slide-in toast notification overlay.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx lines 443–453.
 * The Animated.Value is created and animated by useToast — this
 * component is a pure renderer.
 *
 * Usage:
 *   <Toast visible={showToast} message={toastMessage} translateY={toastY} />
 */
const Toast = ({ visible, message, translateY }: ToastProps) => {
  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.toast,
        { transform: [{ translateY }] },
      ]}
    >
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

export default Toast;
