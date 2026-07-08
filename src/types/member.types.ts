export interface Member {
  id: string;
  name: string;
  dob: string;
  phone?: string;
  address?: string;
  gender?: string;
  fatherId?: string;
  motherId?: string;
  spouseId?: string;
  isSpouse?: boolean;
}