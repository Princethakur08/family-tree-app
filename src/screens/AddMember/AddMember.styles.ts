import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    position: 'relative',
    overflow: 'hidden',
  },

  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 12,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E3A8A',
    letterSpacing: 0.5,
  },

  backBtn: {
    height: 36,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    borderRadius: 18,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'transparent',
    elevation: 0,
  },

  backBtnText: {
    color: '#3B82F6',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
  },

  sectionHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 10,
    marginBottom: 15,
  },

  sectionHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  errorText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
    marginTop: -8,
    marginBottom: 12,
  },

  parentMatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  parentMatchLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
    marginRight: 8,
  },

  parentMatchValue: {
    fontSize: 14,
    fontWeight: '700',
  },

  matchedText: {
    color: '#10B981', // Green for valid parent ID match
  },

  unmatchedText: {
    color: '#94A3B8', // Gray for no match
  },

  buttonContainer: {
    marginTop: 10,
    marginBottom: 40,
    alignItems: 'center',
    width: '100%',
  },

  saveBtn: {
    height: 52,
    width: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 26,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  toast: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#005F73', // Petroleum blue background
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    maxWidth: '50%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    zIndex: 1000,
  },

  toastText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});