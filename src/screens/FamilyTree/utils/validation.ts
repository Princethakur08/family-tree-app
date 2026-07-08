/**
 * Centralised validation helpers for the FamilyTree screen.
 *
 * These rules are extracted verbatim from handleSaveChild,
 * handleSaveSpouse, and handleSaveChanges in FamilyTreeScreen.tsx.
 * The logic is identical — no business rules changed.
 *
 * Each function returns an error string on failure, or '' on success.
 * This makes them easy to use with useState error fields:
 *
 *   const err = validateName(value);
 *   if (err) { setNameError(err); return; }
 */

/**
 * Validates a required name field.
 * Returns an error message if blank, otherwise ''.
 */
export const validateName = (name: string): string => {
  if (!name.trim()) return 'Name is required';
  return '';
};

/**
 * Validates a phone number field.
 * Phone is optional — if empty the field is skipped.
 * If provided it must be exactly 10 numeric digits.
 * Returns an error message on failure, otherwise ''.
 */
export const validatePhone = (phone: string): string => {
  if (phone.length === 0) return '';
  const clean = phone.replace(/[^0-9]/g, '');
  if (phone.length !== 10 || clean.length !== 10) {
    return 'Phone number must be exactly 10 digits';
  }
  return '';
};

/**
 * Inline phone-error helper used during onChange (shows a shorter message
 * to the user as they type, matching the original behaviour).
 */
export const validatePhoneInline = (phone: string): string => {
  if (phone.length === 0) return '';
  const clean = phone.replace(/[^0-9]/g, '');
  if (phone.length !== 10 || clean.length !== 10) {
    return 'Must be exactly 10 digits';
  }
  return '';
};
