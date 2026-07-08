import { useRef, useState } from 'react';
import { Animated } from 'react-native';

/**
 * Manages the slide-in / slide-out toast notification.
 *
 * Extracted verbatim from FamilyTreeScreen.tsx:
 *   - toastY ref (line 175)
 *   - showToast state (line 173)
 *   - toastMessage state (line 174)
 *   - triggerToast function (lines 241–259)
 *
 * Usage:
 *   const { showToast, toastMessage, toastY, triggerToast } = useToast();
 *   ...
 *   triggerToast('MEMBER ADDED');
 */
const useToast = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastY = useRef(new Animated.Value(-100)).current;

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    Animated.sequence([
      Animated.timing(toastY, {
        toValue: 20,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.delay(1800),
      Animated.timing(toastY, {
        toValue: -100,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowToast(false);
    });
  };

  return { showToast, toastMessage, toastY, triggerToast };
};

export default useToast;
