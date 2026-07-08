import AsyncStorage from '@react-native-async-storage/async-storage';
import { Member } from '../types/member.types';

const STORAGE_KEY = 'family_tree_members';

// ---------- Helpers ----------

const loadFromStorage = async (): Promise<Member[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as Member[];
    }
    return [];
  } catch {
    return [];
  }
};

const saveToStorage = async (members: Member[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  } catch {
    // silently fail - data already in memory
  }
};

// ---------- Public API ----------

export const getMembers = async (): Promise<Member[]> => {
  return await loadFromStorage();
};

export const addMember = async (member: Omit<Member, 'id'>): Promise<Member> => {
  const members = await loadFromStorage();

  // Generate a unique numeric-style ID
  const maxId = members.reduce((acc, m) => Math.max(acc, parseInt(m.id, 10) || 0), 0);
  const newMember: Member = {
    ...member,
    id: (maxId + 1).toString(),
  };

  members.push(newMember);
  await saveToStorage(members);
  return newMember;
};

export const updateMember = async (
  id: string,
  updatedData: Partial<Member>,
): Promise<Member | null> => {
  const members = await loadFromStorage();
  const index = members.findIndex(m => m.id === id);
  if (index !== -1) {
    members[index] = { ...members[index], ...updatedData };
    await saveToStorage(members);
    return members[index];
  }
  return null;
};

export const deleteMember = async (id: string): Promise<void> => {
  const members = await loadFromStorage();
  const filtered = members.filter(m => m.id !== id);
  await saveToStorage(filtered);
};

export const clearMembers = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};