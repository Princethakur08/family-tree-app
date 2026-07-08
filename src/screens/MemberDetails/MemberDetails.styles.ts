import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    overflow: 'hidden',
  },

  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginTop: 20,
  },

  label: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 15,
  },

  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
    marginTop: 5,
  },

  buttonContainer: {
    marginTop: 30,
  },
});