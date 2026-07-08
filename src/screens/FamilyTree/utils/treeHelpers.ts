import { Member } from '../types';

/**
 * Returns the spouse Member record for a given member, or null if none.
 * Extracted from FamilyTreeScreen (was an inline closure).
 */
export const getSpouse = (member: Member | null, members: Member[]): Member | null => {
  if (!member || !member.spouseId) return null;
  return members.find(m => m.id === member.spouseId) || null;
};

/**
 * Returns the father Member record for a given member, or null if none.
 */
export const getFather = (member: Member | null, members: Member[]): Member | null => {
  if (!member || !member.fatherId) return null;
  return members.find(m => m.id === member.fatherId) || null;
};

/**
 * Returns the mother Member record for a given member, or null if none.
 */
export const getMother = (member: Member | null, members: Member[]): Member | null => {
  if (!member || !member.motherId) return null;
  return members.find(m => m.id === member.motherId) || null;
};

/**
 * Returns direct children of a member (non-spouse records where
 * the member is listed as father or mother).
 */
export const getChildren = (member: Member, members: Member[]): Member[] => {
  return members.filter(
    m => (m.fatherId === member.id || m.motherId === member.id) && !m.isSpouse
  );
};

/**
 * Returns the root members of the tree — non-spouse members with no parents.
 * Falls back to the first lineage member if no true roots are found.
 */
export const getRootMembers = (members: Member[]): Member[] => {
  const lineageMembers = members.filter(m => !m.isSpouse);
  const roots = lineageMembers.filter(m => !m.fatherId && !m.motherId);
  if (roots.length > 0) return roots;
  if (lineageMembers.length > 0) return [lineageMembers[0]];
  return [];
};


export const isRootMember = (member: Member) => {
    return !member.fatherId && !member.motherId;
};
