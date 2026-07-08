import { useState, useEffect } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { getMembers } from '../../../services/memberService';
import { Member } from '../types';

/**
 * Manages family member data loading and refresh lifecycle.
 *
 * Extracted from FamilyTreeScreen.tsx:
 *   - members state (line 84)
 *   - loadMembers function (lines 183–186)
 *   - useEffect watching isFocused (lines 177–181)
 *
 * Usage:
 *   const { members, loadMembers } = useFamilyTree();
 */
const useFamilyTree = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadMembers();
    }
  }, [isFocused]);

  const loadMembers = async () => {
    const list = await getMembers();
    setMembers(list);
  };

  return { members, loadMembers };
};

export default useFamilyTree;
