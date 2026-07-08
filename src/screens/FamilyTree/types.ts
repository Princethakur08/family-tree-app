import { Member } from '../../types/member.types';

// Re-export for convenience so consumers only import from this module
export type { Member };

// Props for the recursive TreeNode component
export interface TreeNodeProps {
  member: Member;
  members: Member[];
  onNodePress: (member: Member) => void;
}

// Shared dynamic sizing object passed down from the screen
export interface DynamicStyles {
  cardStyle: {
    maxWidth: number;
    borderRadius: number;
    padding: number;
    marginTop: number;
  };
  formCardStyle: {
    maxWidth: number;
    borderRadius: number;
    padding: number;
    marginTop: number;
  };
  avatarStyle: {
    width: number;
    height: number;
    borderRadius: number;
    top: number;
  };
  nameStyle: {
    marginTop: number;
    fontSize: number;
  };
  dividerStyle: {
    marginVertical: number;
  };
  rowStyle: {
    paddingVertical: number;
    paddingHorizontal: number;
  };
  gridStyle: {
    marginBottom: number;
  };
  buttonHeight: {
    height: number;
  };
}
