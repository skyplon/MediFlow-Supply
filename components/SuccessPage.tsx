import React, { useEffect, useState } from 'react';
import { Check, ArrowRight, FileText, CheckCircle } from 'lucide-react';
import { Button } from './Shared';
import { Order } from '../types';
import { formatCurrency } from '../utils';

interface SuccessPageProps {
  order: Order;
  onCreateNew: () => void;
  onViewDetails: () => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({ order, onCreateNew, onViewDetails }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  return (
    <div className="min-h-[calc(100vh-120px)] flex flex-col items-center justify-center p-6">
      <style>{`
        @keyframes bump {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-bump {
          animation: bump 2s infinite ease-in-out;
        }
      `}</style>

      <div className={`bg-white rounded-2xl shadow-xl shadow-gray-200/50 max-w-3xl w-full p-12 text-center border border-gray-100 transition-all duration-700 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        
        {/* Success Icon Animation */}
        <div className="relative mx-auto w-24 h-24 mb-8 animate-bump">
           <div className={`absolute inset-0 bg-green-100 rounded-full transition-transform duration-500 delay-200 ${animate ? 'scale-100' : 'scale-0'}`}></div>
           <div className="absolute inset-0 flex items-center justify-center">
             <Check className={`w-12 h-12 text-green-600 transition-all duration-500 delay-500 ${animate ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} strokeWidth={4} />
           </div>
        </div>

        <h2 className="text-3xl font-bold text-green-600 mb-2">Order Created Successfully!</h2>
        <p className="text-gray-500 mb-10">Your order has been saved to the system</p>

        {/* Order Summary Card */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-left max-w-xl mx-auto mb-10">
          <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-3">
            <h3 className="font-bold text-gray-800 uppercase text-sm tracking-wide">Order Summary</h3>
            <span className="text-teal-700 font-mono font-medium text-sm">#{order.id}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-y-2 text-sm mb-6">
            <span className="text-gray-500">Date:</span>
            <span className="text-gray-900 font-medium text-right">{order.date}</span>
            
            <span className="text-gray-500">Patient:</span>
            <span className="text-gray-900 font-medium text-right">{order.patient.firstName} {order.patient.lastName}</span>
            
            <span className="text-gray-500">Insurance:</span>
            <span className="text-gray-900 font-medium text-right">{order.insurance.payer}</span>
            
            <span className="text-gray-500">Items:</span>
            <span className="text-gray-900 font-medium text-right">{order.items.length} products</span>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Financial Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Cost:</span>
                <span className="font-medium">{formatCurrency(order.financials.totalCost)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance Allowable:</span>
                <span className="font-medium">{formatCurrency(order.financials.insuranceAllowable)}</span>
              </div>
               <div className="flex justify-between text-green-700">
                <span>Margin:</span>
                <span className="font-bold">{formatCurrency(order.financials.margin)} ({order.financials.marginPercent.toFixed(1)}%)</span>
              </div>
              <div className="pt-2 border-t border-gray-100 flex justify-between items-center mt-2">
                <span className="text-blue-800 font-bold">PATIENT OWES:</span>
                <div className="text-right">
                  <span className="block text-blue-800 font-bold text-lg">{formatCurrency(order.financials.patientResponsibility)}</span>
                  <span className="text-xs text-blue-600">
                    {order.insurance.payer === 'Self-Pay' ? 'Full MSRP' : '20% coinsurance'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-10 max-w-xl mx-auto text-left">
           <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
             <FileText className="w-4 h-4" /> What Happens Next
           </h4>
           <ul className="space-y-2 text-sm text-amber-900/80">
             <li className="flex items-center gap-2 text-green-700 font-bold bg-green-50 p-2 rounded-md border border-green-200 -ml-2 -mr-2 shadow-sm">
                <CheckCircle className="w-5 h-5 text-green-600 fill-green-100" />
                Order saved to system
             </li>
             <li className="flex items-center gap-3 pl-1 opacity-75">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                Documents will be generated (Sprint 2)
             </li>
             <li className="flex items-center gap-3 pl-1 opacity-75">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                Invoice sent via DocuSign (Sprint 5)
             </li>
             <li className="flex items-center gap-3 pl-1 opacity-75">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                Vendor order placed automatically (Sprint 5)
             </li>
           </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={onCreateNew}>Create Another Order</Button>
          <Button variant="secondary" onClick={onViewDetails}>View Order Details</Button>
        </div>

      </div>
    </div>
  );
};