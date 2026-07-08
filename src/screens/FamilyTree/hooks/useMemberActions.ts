import {
  addMember,
  updateMember,
  deleteMember,
  getMembers,
} from '../../../services/memberService';
import { Member } from '../types';
import { getSpouse } from '../utils/treeHelpers';
import { validateName, validatePhone } from '../utils/validation';

export interface ChildFormData {
  name: string;
  dob: string;
  phone: string;
  address: string;
  gender: string;
}

export interface SpouseFormData {
  name: string;
  dob: string;
  address: string;
  phone: string;
  gender: string;
  fatherName: string;
  motherName: string;
}

export interface EditFormData {
  name: string;
  dob: string;
  gender: string;
  phone: string;
  address: string;
}

export interface AncestorFormData {
  name: string;
  dob: string;
  gender: string;
  phone: string;
  address: string;
  /** 'father' links newAncestor.id → child.fatherId; 'mother' → child.motherId */
  relationship: 'father' | 'mother';
}

/**
 * Encapsulates all CRUD member actions previously defined inside
 * FamilyTreeScreen.tsx. Each action returns a result object so the
 * caller can show a toast, close the modal, and reload data.
 *
 * Usage:
 *   const actions = useMemberActions(members, loadMembers, triggerToast);
 */
const useMemberActions = (
  members: Member[],
  loadMembers: () => Promise<void>,
  triggerToast: (msg: string) => void
) => {
  /**
   * Saves a new child for the selected member.
   * Extracted verbatim from handleSaveChild (lines 327–370).
   * Returns { success, nameError, phoneError, updatedMember? }
   */
  const saveChild = async (
    selectedMember: Member,
    data: ChildFormData
  ): Promise<{ success: boolean; nameError?: string; phoneError?: string }> => {
    const nameErr = validateName(data.name);
    if (nameErr) return { success: false, nameError: nameErr };

    const phoneErr = validatePhone(data.phone);
    if (phoneErr) return { success: false, phoneError: phoneErr };

    const spouseRecord = getSpouse(selectedMember, members);
    const isFemale = selectedMember.gender?.trim().toLowerCase() === 'female';

    const childData = {
      name: data.name,
      dob: data.dob,
      phone: data.phone,
      address: data.address,
      gender: data.gender,
      fatherId: isFemale ? spouseRecord?.id : selectedMember.id,
      motherId: isFemale ? selectedMember.id : spouseRecord?.id,
    };

    await addMember(childData);
    triggerToast('CHILD ADDED...');
    await loadMembers();
    return { success: true };
  };

  /**
   * Saves a new spouse for the selected member.
   * Extracted verbatim from handleSaveSpouse (lines 373–430).
   */
  const saveSpouse = async (
    selectedMember: Member,
    data: SpouseFormData
  ): Promise<{ success: boolean; nameError?: string; phoneError?: string }> => {
    const nameErr = validateName(data.name);
    if (nameErr) return { success: false, nameError: nameErr };

    const phoneErr = validatePhone(data.phone);
    if (phoneErr) return { success: false, phoneError: phoneErr };

    // Pre-match spouse parents if they already exist in the registry
    const fatherMatch = members.find(
      m => m.name.trim().toLowerCase() === data.fatherName.trim().toLowerCase()
    );
    const motherMatch = members.find(
      m => m.name.trim().toLowerCase() === data.motherName.trim().toLowerCase()
    );

    const spouseData = {
      name: data.name,
      dob: data.dob,
      address: data.address,
      phone: data.phone,
      gender: data.gender,
      fatherId: fatherMatch?.id,
      motherId: motherMatch?.id,
      spouseId: selectedMember.id,
      isSpouse: true,
    };

    const newSpouse = await addMember(spouseData);
    // Link original member back to the new spouse
    await updateMember(selectedMember.id, { spouseId: newSpouse.id });

    triggerToast('SPOUSE ADDED...');
    await loadMembers();
    return { success: true };
  };

  /**
   * Saves edits to an existing member.
   * Extracted verbatim from handleSaveChanges (lines 293–324).
   * Returns the updated Member on success, or an error object.
   */
  const saveChanges = async (
    selectedMember: Member,
    data: EditFormData
  ): Promise<{
    success: boolean;
    updatedMember?: Member;
    nameError?: string;
    phoneError?: string;
  }> => {
    const nameErr = validateName(data.name);
    if (nameErr) return { success: false, nameError: nameErr };

    const phoneErr = validatePhone(data.phone);
    if (phoneErr) return { success: false, phoneError: phoneErr };

    const updated = await updateMember(selectedMember.id, {
      name: data.name,
      dob: data.dob,
      gender: data.gender,
      phone: data.phone,
      address: data.address,
    });

    if (updated) {
      triggerToast('PROFILE SAVED');
      await loadMembers();
      return { success: true, updatedMember: updated };
    }

    return { success: false };
  };

  /**
   * Deletes a member and cleans up all family relationships.
   * Extracted verbatim from executeDelete (lines 192–219).
   */
  const executeDelete = async (member: Member): Promise<void> => {
    await deleteMember(member.id);

    // Clean up any references to the deleted member in other records
    const list = await getMembers();
    for (const m of list) {
      let updated = false;
      const changes: Partial<Member> = {};
      if (m.fatherId === member.id) { changes.fatherId = undefined; updated = true; }
      if (m.motherId === member.id) { changes.motherId = undefined; updated = true; }
      if (m.spouseId === member.id) { changes.spouseId = undefined; updated = true; }
      if (updated) {
        await updateMember(m.id, changes);
      }
    }

    triggerToast('MEMBER DELETED');
    await loadMembers();
  };

  /**
   * Creates a new ancestor (parent/grandparent/etc.) for an existing member.
   *
   * Step 1 — Add the ancestor as a brand-new member with no parents.
   * Step 2 — Update the selected child's fatherId or motherId.
   * Step 3 — Reload. getRootMembers() in TreeView automatically elevates
   *           the new ancestor to the top of the tree.
   */
  const saveAncestor = async (
    childMember: Member,
    data: AncestorFormData
  ): Promise<{ success: boolean; nameError?: string; phoneError?: string }> => {
    const nameErr = validateName(data.name);
    if (nameErr) return { success: false, nameError: nameErr };

    const phoneErr = validatePhone(data.phone);
    if (phoneErr) return { success: false, phoneError: phoneErr };

    // Step 1 — create the ancestor (no fatherId / motherId — unknown at this point)
    const newAncestor = await addMember({
      name: data.name,
      dob: data.dob,
      gender: data.gender,
      phone: data.phone,
      address: data.address,
    });

    // Step 2 — link child to the new ancestor
    const linkField = data.relationship === 'father' ? 'fatherId' : 'motherId';
    await updateMember(childMember.id, { [linkField]: newAncestor.id });

    triggerToast('ANCESTOR ADDED...');
    await loadMembers();
    return { success: true };
  };

  return { saveChild, saveSpouse, saveChanges, executeDelete, saveAncestor };
};

export default useMemberActions;
