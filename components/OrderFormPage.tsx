import React, { useState, useEffect, useRef } from 'react';
import { User, FileText, Package, Trash2, Plus, Calculator, Check, Info, AlertTriangle, Sparkles } from 'lucide-react';
import { Button, Input, Select } from './Shared';
import { PRODUCTS, US_STATES, PAYERS, INITIAL_PATIENT_INFO, INITIAL_INSURANCE_INFO } from '../constants';
import { formatCurrency, formatPhone, calculateFinancials, getProductById, generateOrderId, getCurrentDateFormatted } from '../utils';
import { PatientInfo, InsuranceInfo, OrderItem, FormErrors, Order } from '../types';

interface OrderFormPageProps {
  onCancel: () => void;
  onSubmitSuccess: (order: Order) => void;
}

export const OrderFormPage: React.FC<OrderFormPageProps> = ({ onCancel, onSubmitSuccess }) => {
  // --- State ---
  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT_INFO);
  const [insurance, setInsurance] = useState<InsuranceInfo>(INITIAL_INSURANCE_INFO);
  const [items, setItems] = useState<OrderItem[]>([{ productId: '', quantity: 1 }]);
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{[key: string]: boolean}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSummarySpinner, setShowSummarySpinner] = useState(false);
  
  // Refs for scrolling to errors
  const errorRefs = useRef<{[key: string]: HTMLElement | null}>({});

  // --- Calculations ---
  const financials = calculateFinancials(items, insurance.payer);

  // --- Effects ---
  // Debounce spinner for calculation simulation
  useEffect(() => {
    if (items.some(i => i.productId) && insurance.payer) {
      setShowSummarySpinner(true);
      const timer = setTimeout(() => setShowSummarySpinner(false), 400);
      return () => clearTimeout(timer);
    }
  }, [items, insurance.payer]);

  // --- Validation Logic ---
  const validateField = (name: string, value: any): string => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) return `${name === 'firstName' ? 'First' : 'Last'} name is required`;
        if (!/^[a-zA-Z\s]*$/.test(value)) return 'Letters and spaces only';
        return '';
      case 'dob':
        if (!value) return 'Date of birth is required';
        if (new Date(value) > new Date()) return 'Please enter a valid past date';
        return '';
      case 'phone':
        if (!value) return 'Phone number is required';
        const digits = value.replace(/\D/g, '');
        if (digits.length !== 10) return 'Phone must be 10 digits (numbers only)';
        return '';
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email (must include @ and domain)';
        return '';
      case 'address':
        if (!value.trim()) return 'Address is required';
        return '';
      case 'city':
        if (!value.trim()) return 'City is required';
        return '';
      case 'state':
        if (!value) return 'State is required';
        return '';
      case 'zip':
        if (!value) return 'ZIP code is required';
        if (!/^\d{5}$/.test(value)) return 'ZIP code must be 5 digits';
        return '';
      case 'payer':
        if (!value) return 'Please select a payer';
        return '';
      case 'memberId':
        if (!value) return 'Member ID is required (5-20 characters)';
        if (value.length < 5 || value.length > 20) return 'Member ID must be 5-20 characters';
        return '';
      default:
        return '';
    }
  };

  const validateItems = (): {[key: string]: string} => {
    const itemErrors: {[key: string]: string} = {};
    items.forEach((item, index) => {
      if (!item.productId) itemErrors[`item_${index}_product`] = 'Please select a product';
      if (item.quantity < 1 || item.quantity > 99 || !Number.isInteger(item.quantity)) {
        itemErrors[`item_${index}_quantity`] = 'Quantity must be between 1 and 99';
      }
    });
    return itemErrors;
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    // Patient
    Object.keys(patient).forEach(key => {
      const error = validateField(key, (patient as any)[key]);
      if (error) newErrors[key] = error;
    });

    // Insurance
    const payerErr = validateField('payer', insurance.payer);
    if (payerErr) newErrors.payer = payerErr;
    
    const memberIdErr = validateField('memberId', insurance.memberId);
    if (memberIdErr) newErrors.memberId = memberIdErr;

    // Items
    const itemErrors = validateItems();
    Object.assign(newErrors, itemErrors);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Check Validity for Button State ---
  const isFormComplete = () => {
    // Check patient fields
    const patientFields: (keyof PatientInfo)[] = ['firstName', 'lastName', 'dob', 'phone', 'email', 'address', 'city', 'state', 'zip'];
    for (const field of patientFields) {
      if (validateField(field, patient[field])) return false;
    }
    
    // Check insurance fields
    if (validateField('payer', insurance.payer)) return false;
    if (validateField('memberId', insurance.memberId)) return false;
    
    // Check items
    const itemErrors = validateItems();
    if (Object.keys(itemErrors).length > 0) return false;
    
    return true;
  };

  const canSubmit = isFormComplete();

  // --- Handlers ---
  const handleBlur = (field: string, value: any) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, value);
    setErrors(prev => {
      const newErr = { ...prev };
      if (error) newErr[field] = error;
      else delete newErr[field];
      return newErr;
    });
  };

  const handlePatientChange = (field: keyof PatientInfo, value: string) => {
    let finalValue = value;
    if (field === 'phone') finalValue = formatPhone(value);
    
    setPatient(prev => ({ ...prev, [field]: finalValue }));
    
    // Real-time validation if already touched or error exists
    if (touched[field] || errors[field]) {
       const error = validateField(field, finalValue);
       setErrors(prev => {
         const newErr = { ...prev };
         if (error) newErr[field] = error;
         else delete newErr[field];
         return newErr;
       });
    }
  };

  const handleInsuranceChange = (field: keyof InsuranceInfo, value: string) => {
    setInsurance(prev => ({ ...prev, [field]: value }));
    if (touched[field] || errors[field]) {
       const error = validateField(field, value);
       setErrors(prev => {
         const newErr = { ...prev };
         if (error) newErr[field] = error;
         else delete newErr[field];
         return newErr;
       });
    }
  };

  const handleItemChange = (index: number, field: keyof OrderItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
    
    // Clear item specific error immediately on change for better UX
    const errKey = `item_${index}_${field === 'productId' ? 'product' : 'quantity'}`;
    if (errors[errKey]) {
      setErrors(prev => {
        const n = { ...prev };
        delete n[errKey];
        return n;
      });
    }
  };

  const addItem = () => setItems([...items, { productId: '', quantity: 1 }]);
  
  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const loadDemoData = () => {
    const demoPatient: PatientInfo = {
      firstName: 'Sarah',
      lastName: 'Martinez',
      dob: '1978-03-15',
      phone: '(786) 555-0142',
      email: 'sarah.martinez@email.com',
      address: '245 Coral Way',
      city: 'Miami',
      state: 'FL',
      zip: '33145'
    };

    const demoInsurance: InsuranceInfo = {
      payer: 'Medicare',
      memberId: '1AA2BB3CC44',
      groupId: ''
    };

    const demoItems: OrderItem[] = [
      { productId: 'P001', quantity: 2 },
      { productId: 'P002', quantity: 1 }
    ];

    setPatient(demoPatient);
    setInsurance(demoInsurance);
    setItems(demoItems);
    
    // Mark all as touched so they show valid state immediately
    const allTouched: {[key: string]: boolean} = {};
    Object.keys(demoPatient).forEach(k => allTouched[k] = true);
    Object.keys(demoInsurance).forEach(k => allTouched[k] = true);
    setTouched(allTouched);
    
    // Clear errors
    setErrors({});
  };

  const handleSubmit = async () => {
    // Mark all as touched
    const allTouched: {[key: string]: boolean} = {};
    Object.keys(patient).forEach(k => allTouched[k] = true);
    Object.keys(insurance).forEach(k => allTouched[k] = true);
    setTouched(allTouched);

    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        const newOrder: Order = {
          id: generateOrderId(),
          date: getCurrentDateFormatted(),
          patient,
          insurance,
          items,
          financials
        };
        onSubmitSuccess(newOrder);
      }, 1000);
    } else {
      // Scroll to first error
      const firstErrorKey = Object.keys(errors)[0];
      // Logic to find which section the error belongs to is implicit in HTML order, 
      // but simple window scroll to top is effective enough for this prototype or we scroll to specific ref.
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- Render Helpers ---
  const renderProductDetails = (productId: string) => {
    const p = getProductById(productId);
    if (!p) return null;
    return (
      <div className="mt-2 ml-1 p-3 bg-gray-50 border-l-4 border-amber-400 rounded-r-md text-sm text-gray-600 grid grid-cols-2 gap-x-4 gap-y-1">
        <div><span className="font-semibold">Vendor:</span> {p.vendor}</div>
        <div><span className="font-semibold">HCPCS:</span> {p.hcpcs}</div>
        <div><span className="font-semibold">Unit Cost:</span> {formatCurrency(p.cost)}</div>
        <div><span className="font-semibold">Category:</span> {p.category}</div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Breadcrumb & Demo Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <nav className="text-sm text-gray-500">
          <span className="hover:text-teal-600 cursor-pointer" onClick={onCancel}>Home</span> &gt; <span className="font-semibold text-gray-900">Create Order</span>
        </nav>
        <Button 
          variant="ghost" 
          onClick={loadDemoData}
          className="text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 text-sm py-2 px-4"
          icon={<Sparkles className="w-4 h-4" />}
        >
          Load Demo Data
        </Button>
      </div>

      {/* Global Error Toast */}
      {Object.keys(errors).length > 0 && Object.keys(touched).length > 3 && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-red-50 border border-red-200 text-red-700 px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">Please complete all required fields</span>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* LEFT COLUMN: FORM */}
        <div className="w-full lg:w-2/3 space-y-8">
          
          {/* Section 1: Patient */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-teal-50 px-6 py-4 border-b border-teal-100 flex items-center gap-3">
              <div className="bg-teal-100 p-2 rounded-full"><User className="w-5 h-5 text-teal-700" /></div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Patient Information</h3>
                <p className="text-sm text-gray-500">Enter patient demographics and contact details</p>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="First Name" required 
                value={patient.firstName} 
                onChange={e => handlePatientChange('firstName', e.target.value)}
                onBlur={() => handleBlur('firstName', patient.firstName)}
                error={touched.firstName ? errors.firstName : undefined}
                isValid={touched.firstName && !errors.firstName}
                placeholder="Sarah"
              />
              <Input 
                label="Last Name" required 
                value={patient.lastName}
                onChange={e => handlePatientChange('lastName', e.target.value)}
                onBlur={() => handleBlur('lastName', patient.lastName)}
                error={touched.lastName ? errors.lastName : undefined}
                isValid={touched.lastName && !errors.lastName}
                placeholder="Martinez"
              />
              <Input 
                label="Date of Birth" type="date" required 
                value={patient.dob}
                onChange={e => handlePatientChange('dob', e.target.value)}
                onBlur={() => handleBlur('dob', patient.dob)}
                error={touched.dob ? errors.dob : undefined}
                isValid={touched.dob && !errors.dob}
              />
              <Input 
                label="Phone" type="tel" required
                value={patient.phone}
                onChange={e => handlePatientChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone', patient.phone)}
                error={touched.phone ? errors.phone : undefined}
                isValid={touched.phone && !errors.phone}
                placeholder="(555) 123-4567"
                helperText="10 digits, e.g., (786) 555-0142"
              />
              <Input 
                label="Email" type="email" required
                value={patient.email}
                onChange={e => handlePatientChange('email', e.target.value)}
                onBlur={() => handleBlur('email', patient.email)}
                error={touched.email ? errors.email : undefined}
                isValid={touched.email && !errors.email}
                placeholder="patient@example.com"
                className="md:col-span-2"
              />
              <Input 
                label="Address" required
                value={patient.address}
                onChange={e => handlePatientChange('address', e.target.value)}
                onBlur={() => handleBlur('address', patient.address)}
                error={touched.address ? errors.address : undefined}
                isValid={touched.address && !errors.address}
                placeholder="123 Main Street"
                className="md:col-span-2"
              />
              <Input 
                label="City" required
                value={patient.city}
                onChange={e => handlePatientChange('city', e.target.value)}
                onBlur={() => handleBlur('city', patient.city)}
                error={touched.city ? errors.city : undefined}
                isValid={touched.city && !errors.city}
                placeholder="Miami"
              />
              <Select 
                label="State" required
                options={US_STATES.map(s => ({ value: s, label: s }))}
                value={patient.state}
                onChange={e => handlePatientChange('state', e.target.value)}
                onBlur={() => handleBlur('state', patient.state)}
                error={touched.state ? errors.state : undefined}
                isValid={touched.state && !errors.state}
              />
              <Input 
                label="ZIP Code" required
                value={patient.zip}
                onChange={e => handlePatientChange('zip', e.target.value)}
                onBlur={() => handleBlur('zip', patient.zip)}
                error={touched.zip ? errors.zip : undefined}
                isValid={touched.zip && !errors.zip}
                placeholder="12345"
              />
            </div>
          </section>

          {/* Section 2: Insurance */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-purple-50 px-6 py-4 border-b border-purple-100 flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-full"><FileText className="w-5 h-5 text-purple-700" /></div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Insurance Information</h3>
                <p className="text-sm text-gray-500">Select the patient's insurance provider</p>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select 
                label="Payer" required
                options={PAYERS.map(p => ({ value: p, label: p }))}
                value={insurance.payer}
                onChange={e => handleInsuranceChange('payer', e.target.value)}
                onBlur={() => handleBlur('payer', insurance.payer)}
                error={touched.payer ? errors.payer : undefined}
                isValid={touched.payer && !errors.payer}
              />
              <Input 
                label="Member ID" required
                value={insurance.memberId}
                onChange={e => handleInsuranceChange('memberId', e.target.value)}
                onBlur={() => handleBlur('memberId', insurance.memberId)}
                error={touched.memberId ? errors.memberId : undefined}
                isValid={touched.memberId && !errors.memberId}
                placeholder="ABC123456789"
              />
              <Input 
                label="Group ID" 
                value={insurance.groupId}
                onChange={e => handleInsuranceChange('groupId', e.target.value)}
                placeholder="GRP987654"
                helperText={
                  insurance.payer === 'Medicare' ? 'Not required for Medicare' :
                  insurance.payer === 'Self-Pay' ? 'Not required for Self-Pay' : 
                  'Group ID if applicable'
                }
              />
            </div>
          </section>

          {/* Section 3: Order Items */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-amber-50 px-6 py-4 border-b border-amber-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-2 rounded-full"><Package className="w-5 h-5 text-amber-600" /></div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Order Items</h3>
                  <p className="text-sm text-gray-500">Select products and quantities</p>
                </div>
              </div>
              <Button variant="ghost" onClick={addItem} icon={<Plus className="w-4 h-4" />} className="text-amber-700 bg-amber-100 hover:bg-amber-200">
                Add Item
              </Button>
            </div>
            <div className="p-6 space-y-6">
              {items.map((item, index) => (
                <div key={index} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0 animate-fadeIn">
                  <div className="flex flex-col md:flex-row gap-4 items-start">
                    <div className="flex-grow w-full">
                      <Select 
                        label={`Product #${index + 1}`} required
                        options={PRODUCTS.map(p => ({ value: p.id, label: `${p.name} (${p.hcpcs})` }))}
                        value={item.productId}
                        onChange={e => handleItemChange(index, 'productId', e.target.value)}
                        error={errors[`item_${index}_product`]}
                      />
                      {renderProductDetails(item.productId)}
                    </div>
                    <div className="w-full md:w-32 shrink-0">
                      <Input 
                        label="Quantity" type="number" min="1" max="99" required
                        value={item.quantity}
                        onChange={e => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)}
                        error={errors[`item_${index}_quantity`]}
                      />
                    </div>
                    <div className="mt-8">
                       <Button 
                        variant="danger-outline" 
                        onClick={() => removeItem(index)} 
                        disabled={items.length === 1}
                        className="px-3"
                       >
                         <Trash2 className="w-5 h-5" />
                       </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: CALCULATIONS */}
        <div className="w-full lg:w-1/3 sticky top-6">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100 flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full"><Calculator className="w-5 h-5 text-green-700" /></div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>
                <p className="text-sm text-gray-500">Real-time calculations</p>
              </div>
            </div>
            
            <div className="p-6 space-y-6 relative">
              {showSummarySpinner && (
                <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
                </div>
              )}

              {!items.some(i => i.productId) ? (
                 <div className="text-center py-8 text-gray-400 italic">
                   Add products to see calculations
                 </div>
              ) : (
                <>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                    <span className="text-gray-500 font-medium">Total Cost</span>
                    <span className="text-lg font-bold text-gray-800">{formatCurrency(financials.totalCost)}</span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                    <span className="text-gray-500 font-medium">Insurance Allowable</span>
                    <span className="text-lg font-bold text-gray-800">
                      {insurance.payer ? formatCurrency(financials.insuranceAllowable) : '—'}
                    </span>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                    <span className="block text-green-700 text-sm font-bold mb-1">Margin</span>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-bold text-green-700">
                         {insurance.payer ? formatCurrency(financials.margin) : '—'}
                      </span>
                      {insurance.payer && (
                        <span className="text-green-600 font-medium mb-1">{financials.marginPercent.toFixed(1)}%</span>
                      )}
                    </div>
                    {!insurance.payer && <span className="text-xs text-green-600/60">Select payer to calculate</span>}
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <span className="block text-blue-800 text-sm font-bold mb-1">Patient Responsibility</span>
                    <span className="block text-3xl font-bold text-blue-900">
                      {insurance.payer ? formatCurrency(financials.patientResponsibility) : '—'}
                    </span>
                    <p className="text-xs text-blue-700 mt-2">
                       {!insurance.payer ? 'Select payer to calculate' : 
                        insurance.payer === 'Self-Pay' ? 'Full MSRP (Self-Pay)' : '20% Patient Coinsurance'}
                    </p>
                  </div>
                </>
              )}

              <div className="pt-2">
                <Button 
                  fullWidth 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !canSubmit} 
                  isLoading={isSubmitting}
                  icon={<Check className="w-5 h-5" />}
                  className={!canSubmit ? "!bg-gray-200 !text-gray-400 !from-gray-200 !to-gray-200 shadow-none hover:!transform-none" : ""}
                >
                  {isSubmitting ? 'Creating Order...' : 'Create Order'}
                </Button>
              </div>

              {/* Sprint Note */}
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-md p-3 flex gap-2">
                 <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                 <p className="text-xs text-amber-800 leading-relaxed">
                   Sprint 1 - MediFlow Supply: This demo shows the core calculation engine. 
                   Document generation, DocuSign integration, and vendor email automation will be added in future sprints.
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Actions */}
      <div className="mt-12 flex justify-between max-w-4xl">
         <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>

    </div>
  );
};