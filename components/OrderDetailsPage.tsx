import React from 'react';
import { ArrowLeft, Printer, Plus, User, FileText, Package, Calculator } from 'lucide-react';
import { Button } from './Shared';
import { Order } from '../types';
import { formatCurrency, getProductById } from '../utils';

interface OrderDetailsPageProps {
  order: Order;
  onBack: () => void;
  onCreateNew: () => void;
}

export const OrderDetailsPage: React.FC<OrderDetailsPageProps> = ({ order, onBack, onCreateNew }) => {
  
  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 fade-in">
      <nav className="text-sm mb-6 text-gray-500">
        <span className="hover:text-teal-600 cursor-pointer" onClick={onBack}>Home</span> &gt; <span className="hover:text-teal-600 cursor-pointer">Orders</span> &gt; <span className="font-semibold text-gray-900">#{order.id}</span>
      </nav>

      <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order #{order.id}</h1>
          <p className="text-gray-500 mt-1">Created: {order.date}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>Print</Button>
        </div>
      </div>

      <div className="space-y-8">
        
        {/* Section 1: Patient */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden border-l-4 border-l-teal-500">
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-teal-600" /> Patient Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Name</span>
                <span className="font-medium text-gray-900">{order.patient.firstName} {order.patient.lastName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Date of Birth</span>
                <span className="font-medium text-gray-900">{order.patient.dob} (Age: {calculateAge(order.patient.dob)})</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Phone</span>
                <span className="font-medium text-gray-900">{order.patient.phone || '—'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Email</span>
                <span className="font-medium text-gray-900">{order.patient.email || '—'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2 md:col-span-2">
                <span className="text-gray-500">Address</span>
                <span className="font-medium text-gray-900 text-right">
                  {order.patient.address}<br/>
                  {order.patient.city}, {order.patient.state} {order.patient.zip}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Insurance */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden border-l-4 border-l-purple-500">
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-600" /> Insurance Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Payer</span>
                <span className="font-medium text-gray-900">{order.insurance.payer}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Member ID</span>
                <span className="font-medium text-gray-900">{order.insurance.memberId}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Group ID</span>
                <span className="font-medium text-gray-900">{order.insurance.groupId || '—'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden border-l-4 border-l-amber-500">
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-600" /> Order Items
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 uppercase font-semibold">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">#</th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">HCPCS</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-right">Unit Cost</th>
                    <th className="px-4 py-3 text-right rounded-tr-lg">Allowable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {order.items.map((item, idx) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    // Determine which rate to show
                    const rate = order.insurance.payer === 'Self-Pay' ? product.msrp : product.allowable;

                    return (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-500">{idx + 1}</td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">Vendor: {product.vendor}</div>
                        </td>
                        <td className="px-4 py-3 font-mono text-gray-600">{product.hcpcs}</td>
                        <td className="px-4 py-3 text-center font-medium">{item.quantity}</td>
                        <td className="px-4 py-3 text-right text-gray-600">{formatCurrency(product.cost)}</td>
                        <td className="px-4 py-3 text-right font-medium text-gray-900">{formatCurrency(rate * item.quantity)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 4: Financials */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden border-l-4 border-l-green-500">
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-green-600" /> Financial Summary
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Left Column labels - hidden on mobile, effectively handled by flex row in single col layout for mobile */}
               <div className="space-y-3">
                  <div className="flex justify-between items-center text-lg text-gray-600">
                    <span>Total Cost:</span>
                    <span className="md:hidden font-bold text-gray-900">{formatCurrency(order.financials.totalCost)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg text-gray-600">
                    <span>Insurance Allowable:</span>
                    <span className="md:hidden font-bold text-gray-900">{formatCurrency(order.financials.insuranceAllowable)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg text-gray-600">
                    <span>Margin:</span>
                    <span className="md:hidden font-bold text-green-600">
                      {formatCurrency(order.financials.margin)} ({order.financials.marginPercent.toFixed(1)}%)
                    </span>
                  </div>
               </div>

               {/* Right Column Values for Desktop */}
               <div className="space-y-3 hidden md:block text-right">
                  <div className="text-lg font-bold text-gray-900">{formatCurrency(order.financials.totalCost)}</div>
                  <div className="text-lg font-bold text-gray-900">{formatCurrency(order.financials.insuranceAllowable)}</div>
                  <div className="text-xl font-bold text-green-600">
                    {formatCurrency(order.financials.margin)} <span className="text-sm font-normal text-green-500">({order.financials.marginPercent.toFixed(1)}%)</span>
                  </div>
               </div>
            </div>

            <div className="my-6 border-t border-gray-200"></div>

            <div className="flex flex-col md:flex-row justify-between items-center bg-blue-50 p-6 rounded-lg border border-blue-100">
              <span className="text-blue-900 font-bold text-lg mb-2 md:mb-0">PATIENT RESPONSIBILITY:</span>
              <div className="text-right">
                <span className="block text-3xl font-bold text-blue-800">{formatCurrency(order.financials.patientResponsibility)}</span>
                <span className="text-sm text-blue-600 font-medium">
                  {order.insurance.payer === 'Self-Pay' ? 'Full MSRP (Self-Pay)' : '20% coinsurance'}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
           <Button variant="outline" onClick={onBack} icon={<ArrowLeft className="w-4 h-4"/>}>Back to Home</Button>
           <Button variant="outline" onClick={() => window.print()} icon={<Printer className="w-4 h-4"/>}>Print Order</Button>
           <Button onClick={onCreateNew} icon={<Plus className="w-4 h-4"/>}>Create New Order</Button>
        </div>

      </div>
    </div>
  );
};
