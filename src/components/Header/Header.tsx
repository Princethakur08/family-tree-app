import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
});