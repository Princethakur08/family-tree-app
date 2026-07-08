import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 2,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E3A8A',
    letterSpacing: 0.5,
  },

  headerSpacer: {
    width: 80,
  },

  dashboardBtn: {
    height: 36,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    borderRadius: 18,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'transparent',
    elevation: 0,
  },

  dashboardBtnText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#F0F4FF', // Blend with light blue screen background
  },

  emptyCardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#BFDBFE',
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#93C5FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  emptyIconEmoji: {
    fontSize: 36,
  },

  emptyCardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E3A8A',
    marginBottom: 10,
    letterSpacing: 0.2,
    textAlign: 'center',
  },

  emptyCardSubtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },

  emptyTreePreview: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 36,
  },

  emptyNode: {
    borderWidth: 2,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 180,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },

  emptyNodeParent: {
    opacity: 0.4,
  },

  emptyNodeChild: {
    opacity: 0.7,
  },

  emptyNodeGrandchild: {
    opacity: 1.0,
  },

  emptyNodeText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  emptyConnector: {
    width: 2,
    height: 20,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
  },

  centeredAddContainer: {
    alignItems: 'center',
  },

  emptyAddBtn: {
    height: 52,
    minWidth: 180,
    backgroundColor: '#2563EB',
    borderRadius: 26,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  treeScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  treeContainer: {
    alignItems: 'center',
    width: '100%',
  },

  generationSection: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 2,
  },

  genHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  genHeaderActive: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },

  genHeaderOlder: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EFF6FF',
    borderStyle: 'dashed',
  },

  genHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },

  genBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#BFDBFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  genBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.5)',
  },

  genBadgeText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#2563EB',
  },

  genBadgeTextActive: {
    color: '#FFFFFF',
  },

  genHeaderInfo: {
    flex: 1,
    gap: 2,
  },

  genHeaderTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E3A8A',
    letterSpacing: 0.2,
  },

  genHeaderTitleActive: {
    color: '#FFFFFF',
    fontSize: 15,
  },

  genHeaderTitleOlder: {
    color: '#94A3B8',
    fontWeight: '600',
    fontSize: 13,
  },

  genHeaderSub: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },

  genHeaderSubActive: {
    color: 'rgba(255,255,255,0.75)',
  },

  // kept for backward compat but unused now
  genHeaderText: {
    fontSize: 11,
    color: '#2563EB',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    flex: 1,
  },
  genHeaderTextActive: { color: '#FFFFFF', fontSize: 12, letterSpacing: 1 },
  genHeaderTextOlder: { color: '#94A3B8', fontWeight: '600' },

  genChevron: {
    fontSize: 11,
    color: '#94A3B8',
    marginLeft: 8,
  },

  genChevronActive: {
    color: '#FFFFFF',
  },

  nodesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
  },

  nodesColumn: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    paddingTop: 10,
    paddingBottom: 6,
  },

  connectorContainer: {
    alignItems: 'center',
    marginVertical: 4,
  },

  connectorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#BFDBFE',
  },

  verticalConnector: {
    width: 3,
    height: 28,
    backgroundColor: '#BFDBFE',
    borderRadius: 2,
  },

  floatingAddBtn: {
    alignSelf: 'center',
    marginTop: 28,
    marginBottom: 8,
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 30,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 7,
  },

  floatingAddBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Modal Backdrop 90% dimmed backdrop
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)', // 90% opacity Pure Black
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 500,
  },

  modalScrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    width: '100%',
  },

  modalCard: {
    width: '92%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    maxWidth: 450,
    position: 'relative',
    marginTop: 40, // offset for overlapping avatar badge
  },

  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 12,
    marginBottom: 16,
  },

  modalCardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E3A8A',
  },

  modalTopControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  modalTopRightControls: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    zIndex: 20,
  },

  modalTopLeftControls: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 20,
  },

  controlPillBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  controlCloseBtn: {
    backgroundColor: '#FEE2E2',
  },

  controlPillText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '700',
  },

  controlPillTextSave: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '700',
  },

  controlCloseText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '700',
  },

  controlDeleteBtn: {
    backgroundColor: '#FEE2E2',
  },

  controlDeleteText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '700',
  },

  detailsFormContainer: {
    marginBottom: 15,
  },

  detailsGrid: {
    marginBottom: 15,
  },

  detailRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  detailLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '700',
  },

  dividerLine: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },

  avatarContainer: {
    position: 'absolute',
    top: -46,
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#0284C7',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 10,
  },

  avatarContainerGreen: {
    backgroundColor: '#10B981',
  },

  avatarContainerPurple: {
    backgroundColor: '#8B5CF6',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
  },

  detailsName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginTop: 42,
  },

  detailsId: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  headerDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 18,
    width: '100%',
  },

  zebraGrid: {
    width: '100%',
    marginBottom: 20,
  },

  zebraRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 16,
    width: '100%',
  },

  zebraRowAlternate: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
  },

  zebraLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },

  zebraValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },

  inlineInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'right',
    paddingVertical: 0,
    paddingHorizontal: 0,
    minWidth: 120,
  },

  modalBottomActions: {
    flexDirection: 'column',
    width: '100%',
  },

  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
    marginBottom: 12,
  },

  actionBtnChild: {
    flex: 1,
    height: 48,
    backgroundColor: '#10B981',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionBtnSpouse: {
    flex: 1,
    height: 48,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionBtnViewSpouse: {
    flex: 1,
    height: 48,
    backgroundColor: 'transparent',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#8B5CF6',
  },

  actionBtnViewSpouseText: {
    color: '#8B5CF6',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  actionBtnDeleteMember: {
    width: '100%',
    height: 48,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FECACA',
  },

  actionBtnDeleteMemberText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  // Ancestor button — amber to signal "going upward in the tree"
  actionBtnAncestor: {
    width: '100%',
    height: 48,
    backgroundColor: '#F59E0B',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },

  actionBtnAncestorText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  actionBtnEdit: {
    width: '100%',
    height: 48,
    backgroundColor: '#475569',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  actionBtnClose: {
    width: '100%',
    height: 50,
    backgroundColor: '#0284C7',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  formSaveBtn: {
    alignSelf: 'stretch',
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },

  formSaveBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  relationFormBlock: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 16,
  },

  relationHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  relationTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E3A8A',
  },

  relationCancelText: {
    fontSize: 13,
    color: '#EF4444',
    fontWeight: '700',
  },

  prefilledRow: {
    flexDirection: 'column',
    gap: 8,
    marginBottom: 16,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  prefillPill: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },

  prefillLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },

  prefillValue: {
    fontSize: 11,
    color: '#0F172A',
    fontWeight: '800',
  },

  saveRelationBtn: {
    width: '100%',
    height: 48,
    backgroundColor: '#0284C7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  saveRelationText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  innerErrorText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '600',
    marginTop: -8,
    marginBottom: 8,
  },

  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  formColumn: {
    flex: 1,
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

  prefillCenterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },

  spouseUnionText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#8B5CF6',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  childPreviewText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#10B981',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  helperText: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: -8,
    marginBottom: 8,
    paddingHorizontal: 4,
  },

  helperTextSuccess: {
    color: '#10B981',
  },

  helperTextInfo: {
    color: '#64748B',
  },

  // Binary Tree layout styles
  horizontalTreeScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  treeWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 40,
    paddingBottom: 20,
  },

  treeNodeContainer: {
    alignItems: 'center',
    marginVertical: 4,
  },

  coupleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  spouseConnector: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F3E8FF',
    borderWidth: 1.5,
    borderColor: '#C084FC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  spouseConnectorText: {
    fontSize: 12,
    color: '#8B5CF6',
    fontWeight: 'bold',
  },

  childrenContainer: {
    alignItems: 'center',
    width: '100%',
  },

  parentConnectorLine: {
    width: 2,
    height: 16,
    backgroundColor: '#BFDBFE',
  },

  childrenRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 16,
  },

  childColumn: {
    alignItems: 'center',
  },

  connectorRow: {
    flexDirection: 'row',
    width: '100%',
    height: 16,
  },

  connectorHalf: {
    flex: 1,
  },

  // Custom Alert Modal Styles (Light Blue theme)
  alertBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.7)', // slate-900 with opacity
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: '86%',
    maxWidth: 340,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#BFDBFE', // light blue border accent
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },

  alertIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#93C5FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  alertIconText: {
    fontSize: 24,
  },

  alertTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E3A8A', // Deep brand blue
    marginBottom: 8,
    letterSpacing: 0.2,
  },

  alertSubtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 12,
  },

  alertWarningText: {
    fontSize: 11,
    color: '#64748B',
    backgroundColor: '#F0F9FF', // Light blue background block
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0F2FE',
    textAlign: 'center',
    marginBottom: 20,
    width: '100%',
  },

  alertButtonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },

  alertBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  alertBtnCancel: {
    backgroundColor: '#EFF6FF', // Light blue cancel
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },

  alertBtnDelete: {
    backgroundColor: '#EF4444', // Red delete for contrast/warning
  },

  alertBtnTextCancel: {
    color: '#2563EB', // Blue cancel text
    fontWeight: '800',
    fontSize: 14,
  },

  alertBtnTextDelete: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
});
