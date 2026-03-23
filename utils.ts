import { PRODUCTS } from './constants';
import { Financials, OrderItem, Product } from './types';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

export const formatPhone = (value: string): string => {
  const phone = value.replace(/\D/g, '');
  if (phone.length < 4) return phone;
  if (phone.length < 7) return `(${phone.slice(0, 3)}) ${phone.slice(3)}`;
  return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6, 10)}`;
};

export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find(p => p.id === id);
};

export const calculateFinancials = (items: OrderItem[], payer: string): Financials => {
  let totalCost = 0;
  let insuranceAllowable = 0;

  items.forEach(item => {
    const product = getProductById(item.productId);
    if (!product || item.quantity <= 0) return;

    totalCost += product.cost * item.quantity;

    if (payer === 'Self-Pay') {
      insuranceAllowable += product.msrp * item.quantity;
    } else if (payer) {
      // Insurance logic
      insuranceAllowable += product.allowable * item.quantity;
    }
  });

  const margin = payer ? insuranceAllowable - totalCost : 0;
  const marginPercent = (payer && insuranceAllowable > 0) 
    ? (margin / insuranceAllowable) * 100 
    : 0;

  let patientResponsibility = 0;
  if (payer === 'Self-Pay') {
    patientResponsibility = insuranceAllowable;
  } else if (payer) {
    patientResponsibility = insuranceAllowable * 0.20;
  }

  return {
    totalCost,
    insuranceAllowable,
    margin,
    marginPercent,
    patientResponsibility
  };
};

export const generateOrderId = (): string => {
  return 'ORD-' + Math.floor(100000 + Math.random() * 900000).toString();
};

export const getCurrentDateFormatted = (): string => {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};