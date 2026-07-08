import { Member } from '../types';

/**
 * Builds the display name shown at the top of the Member Details card.
 * - Male member with spouse  → "John (H/O: Jane)"
 * - Female member with spouse → "Jane (W/O: John)"
 * - Unknown gender with spouse → "John & Jane"
 * - No spouse → member's name unchanged
 *
 * Extracted verbatim from the IIFE inside the details card JSX
 * (FamilyTreeScreen.tsx lines 903–916).
 */
export const getDisplayName = (member: Member, members: Member[]): string => {
  const spouse = members.find(m => m.id === member.spouseId);
  if (spouse) {
    const gender = member.gender?.trim().toLowerCase();
    if (gender === 'male') {
      return `${member.name} (H/O: ${spouse.name})`;
    } else if (gender === 'female') {
      return `${member.name} (W/O: ${spouse.name})`;
    } else {
      return `${member.name} & ${spouse.name}`;
    }
  }
  return member.name;
};

/**
 * When the user opens the Add Spouse form, pre-selects the opposite gender
 * based on the selected member's gender (matching original inline logic,
 * FamilyTreeScreen.tsx lines 969–976).
 */
export const resolveSpouseGender = (memberGender: string | undefined): string => {
  const gender = memberGender?.trim().toLowerCase();
  if (gender === 'male') return 'Female';
  if (gender === 'female') return 'Male';
  return '';
};

/**
 * Returns whether the given member is the father role for a child.
 */
export const isFatherRole = (member: Member): boolean => {
  return member.gender?.trim().toLowerCase() !== 'female';
};

/**
 * Returns the parent label names for the Add Child form:
 * { fatherName, motherName }
 * The selected member may be father or mother depending on their gender.
 */
export const getParentNames = (
  selectedMember: Member,
  spouseRecord: Member | null
): { fatherName: string; motherName: string } => {
  const isFemale = selectedMember.gender?.trim().toLowerCase() === 'female';
  return {
    fatherName: isFemale ? spouseRecord?.name || 'Unknown' : selectedMember.name,
    motherName: isFemale ? selectedMember.name : spouseRecord?.name || 'Unknown',
  };
};
