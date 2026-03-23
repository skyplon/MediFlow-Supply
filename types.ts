export interface Product {
  id: string;
  name: string;
  vendor: string;
  cost: number;
  msrp: number;
  hcpcs: string;
  category: string;
  allowable: number; // Insurance fee schedule rate
}

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface PatientInfo {
  firstName: string;
  lastName: string;
  dob: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface InsuranceInfo {
  payer: string;
  memberId: string;
  groupId: string;
}

export interface Financials {
  totalCost: number;
  insuranceAllowable: number;
  margin: number;
  marginPercent: number;
  patientResponsibility: number;
}

export interface Order {
  id: string;
  date: string;
  patient: PatientInfo;
  insurance: InsuranceInfo;
  items: OrderItem[];
  financials: Financials;
}

export type ViewState = 'LANDING' | 'FORM' | 'SUCCESS' | 'DETAILS';

export interface FormErrors {
  [key: string]: string;
}

export interface OrderItemError {
  productId?: string;
  quantity?: string;
}