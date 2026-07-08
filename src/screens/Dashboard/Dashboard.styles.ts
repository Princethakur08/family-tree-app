import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Premium slate ice background
    position: 'relative',
    overflow: 'hidden',
  },

  bgGlowTop: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#DBEAFE', // Soft light blue glow
    opacity: 0.7,
    zIndex: 0,
  },

  bgGlowBottom: {
    position: 'absolute',
    bottom: -150,
    right: -100,
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: '#EFF6FF', // Extremely soft glow
    opacity: 0.8,
    zIndex: 0,
  },

  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    zIndex: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },

  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E3A8A', // Deep brand blue
    letterSpacing: 0.5,
  },

  viewButton: {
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

  viewButtonText: {
    color: '#3B82F6',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    zIndex: 5,
  },

  welcomeText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },

  subtitleText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 44,
    lineHeight: 22,
    paddingHorizontal: 20,
  },

  addButton: {
    height: 60,
    minWidth: 160,
    backgroundColor: '#2563EB', // Vibrant premium primary blue
    borderRadius: 30,
    paddingHorizontal: 32,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
});