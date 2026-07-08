import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface GenderProps {
  value: string;
  onChange: (val: string) => void;
  label?: string;
}

const GenderSelector = ({
  value,
  onChange,
  label = 'Gender',
}: GenderProps) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const options = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'None', value: 'none' },
  ];

  const handleSelect = (option: string) => {
    onChange(option);
    setShowDropdown(false);
  };

  const isInline = label === '';

  // Find the label for the selected value
  const selectedLabel =
    options.find(opt => opt.value === value)?.label ||
    (isInline ? 'Select' : 'Select Gender');

  return (
    <View
      style={[
        styles.container,
        isInline ? styles.containerInline : styles.containerForm,
      ]}
    >
      {!isInline && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity
        style={[
          isInline
            ? styles.dropdownButtonInline
            : styles.dropdownButtonForm,
          showDropdown && !isInline && styles.dropdownButtonActive,
        ]}
        onPress={() => setShowDropdown(prev => !prev)}
        activeOpacity={0.8}
      >
        <Text
          style={[
            isInline
              ? styles.selectedValueInline
              : styles.selectedValueForm,
            !value && styles.placeholderText,
          ]}
        >
          {selectedLabel}
        </Text>

        <Text style={styles.dropdownArrow}>
          {showDropdown ? ' ▲' : ' ▼'}
        </Text>
      </TouchableOpacity>

      {showDropdown && (
        <View
          style={[
            styles.dropdownMenu,
            isInline
              ? styles.dropdownMenuInline
              : styles.dropdownMenuForm,
          ]}
        >
          {options.map(opt => {
            const isSelected = value === opt.value;

            return (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.dropdownItem,
                  isSelected && styles.dropdownItemActive,
                ]}
                onPress={() => handleSelect(opt.value)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    isSelected && styles.dropdownItemTextActive,
                  ]}
                >
                  {opt.label}
                </Text>

                {isSelected && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};



export default GenderSelector;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  containerForm: {
    marginBottom: 15,
    width: '100%',
    zIndex: 100,
  },
  containerInline: {
    flex: 1,
    alignItems: 'flex-end',
    zIndex: 100,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#374151',
    fontWeight: '500',
  },
  dropdownButtonForm: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    height: 50,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  dropdownButtonInline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
    paddingVertical: 4,
    minWidth: 100,
  },
  dropdownButtonActive: {
    borderColor: '#3B82F6',
  },
  selectedValueForm: {
    fontSize: 14,
    color: '#111827',
  },
  selectedValueInline: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'right',
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  dropdownArrow: {
    fontSize: 11,
    color: '#6B7280',
  },
  dropdownMenu: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 1000,
    overflow: 'hidden',
  },
  dropdownMenuForm: {
    top: 76,
    left: 0,
    right: 0,
  },
  dropdownMenuInline: {
    top: 32,
    right: 0,
    width: 140,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownItemActive: {
    backgroundColor: '#EFF6FF',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#374151',
  },
  dropdownItemTextActive: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 14,
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
});
