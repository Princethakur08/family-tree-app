import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F3F8FF', // Softest premium sky-blue base
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  content: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  logo: {
    fontSize: 42,
    fontWeight: '900',
    color: '#1E3A8A', // Deep brand blue
    letterSpacing: 1.5,
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: 'rgba(30, 58, 138, 0.1)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 6,
  },

  taglineBadge: {
    backgroundColor: 'rgba(239, 246, 255, 0.95)', // Solid light blue pill background
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 40,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  tagline: {
    fontSize: 12,
    color: '#2563EB', // Vibrant blue for tagline
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },

  logoBadge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // Glass-style white
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.25)', // Very soft translucent blue border
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },

  logoEmoji: {
    fontSize: 46,
  },

  treeVisualContainer: {
    marginTop: 20,
    width: 260,
    height: 130,
    position: 'relative',
    alignItems: 'center',
  },

  visualNode: {
    width: 104,
    paddingVertical: 9,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF', // Clean solid white card
    borderWidth: 1.5,
    borderColor: '#93C5FD', // Soft sky blue border
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  visualNodeParent: {
    position: 'absolute',
    top: 0,
    zIndex: 10,
    borderColor: '#3B82F6', // Highlight parent with slightly deeper border
    borderWidth: 2,
  },

  connectorWrapper: {
    position: 'absolute',
    top: 24,
    width: '100%',
    height: 60,
    zIndex: 1,
  },

  leftSlantConnector: {
    position: 'absolute',
    left: 58,
    top: 0,
    width: 2,
    height: 70,
    backgroundColor: '#BFDBFE', // Clear light blue line
    transform: [{ rotate: '36deg' }],
  },

  rightSlantConnector: {
    position: 'absolute',
    right: 58,
    top: 0,
    width: 2,
    height: 70,
    backgroundColor: '#BFDBFE', // Clear light blue line
    transform: [{ rotate: '-36deg' }],
  },

  visualRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
  },

  nodeText: {
    color: '#1E3A8A', // Deep blue text for nodes
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  glowTop: {
    position: 'absolute',
    top: -200,
    left: -200,
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: '#BAE6FD', // Sky-200 glow
    opacity: 0.45,
    zIndex: 1,
  },

  glowBottom: {
    position: 'absolute',
    bottom: -220,
    right: -220,
    width: 550,
    height: 550,
    borderRadius: 275,
    backgroundColor: '#7DD3FC', // Sky-300 glow
    opacity: 0.3,
    zIndex: 1,
  },

  loaderContainer: {
    marginTop: 40,
  },
});