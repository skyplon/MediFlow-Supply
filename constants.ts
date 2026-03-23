import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'P001',
    name: 'Compression Sleeve - Arm (20-30mmHg)',
    vendor: 'Medi',
    cost: 45.00,
    msrp: 120.00,
    hcpcs: 'A6549',
    category: 'Compression',
    allowable: 89.50
  },
  {
    id: 'P002',
    name: 'Compression Gauntlet (20-30mmHg)',
    vendor: 'Medi',
    cost: 38.00,
    msrp: 95.00,
    hcpcs: 'A6548',
    category: 'Compression',
    allowable: 71.20
  },
  {
    id: 'P003',
    name: 'Lymphedema Pump - Standard',
    vendor: 'Tactile Medical',
    cost: 850.00,
    msrp: 2400.00,
    hcpcs: 'E0652',
    category: 'DME',
    allowable: 1850.00
  },
  {
    id: 'P004',
    name: 'Compression Stocking - Thigh High',
    vendor: 'Jobst',
    cost: 52.00,
    msrp: 145.00,
    hcpcs: 'A6545',
    category: 'Compression',
    allowable: 105.80
  },
  {
    id: 'P005',
    name: 'Breast Prosthesis - Standard',
    vendor: 'Amoena',
    cost: 180.00,
    msrp: 450.00,
    hcpcs: 'L8000',
    category: 'Prosthetic',
    allowable: 325.00
  }
];

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

export const PAYERS = [
  'Medicare',
  'Blue Cross Blue Shield',
  'Aetna',
  'UnitedHealthcare',
  'Self-Pay'
];

export const INITIAL_PATIENT_INFO = {
  firstName: '',
  lastName: '',
  dob: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  zip: ''
};

export const INITIAL_INSURANCE_INFO = {
  payer: '',
  memberId: '',
  groupId: ''
};