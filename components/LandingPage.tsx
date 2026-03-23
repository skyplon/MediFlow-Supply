import React from 'react';
import { Package, Plus, User, FileText, ShoppingCart, CheckCircle } from 'lucide-react';
import { Button } from './Shared';

interface LandingPageProps {
  onCreateOrder: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onCreateOrder }) => {
  return (
    <div className="min-h-[calc(100vh-120px)] flex flex-col items-center justify-center p-6 fade-in">
      <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 max-w-3xl w-full p-12 text-center border border-gray-100">
        <div className="mx-auto w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-8">
          <Package className="w-12 h-12 text-teal-600" />
        </div>
        
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Welcome to MediFlow Supply</h2>
        <div className="h-1 w-32 bg-teal-500 mx-auto rounded-full mb-6"></div>
        
        <p className="text-lg text-gray-500 max-w-lg mx-auto mb-10">
          Start by creating your first medical supply order.
          Fill in patient information, insurance details, and select the products needed.
        </p>

        <div className="max-w-md mx-auto mb-12">
          <Button 
            onClick={onCreateOrder} 
            fullWidth 
            className="text-lg py-4 shadow-teal-200 shadow-lg"
            icon={<Plus className="w-6 h-6" />}
          >
            Create New Order
          </Button>
        </div>

        <div className="border-t border-gray-100 pt-10">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">Quick Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Step 1: Patient Info</h4>
                <p className="text-sm text-gray-500 mt-1">Fill in basic patient demographics and contact details.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Step 2: Insurance</h4>
                <p className="text-sm text-gray-500 mt-1">Select payer and provide member ID for coverage.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <ShoppingCart className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Step 3: Select Products</h4>
                <p className="text-sm text-gray-500 mt-1">Choose items from catalog with quantities.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Step 4: Review & Submit</h4>
                <p className="text-sm text-gray-500 mt-1">System auto-calculates costs and creates order.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 bg-white/50 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-2 text-sm text-gray-500 flex items-center gap-4">
        <span className="font-semibold text-gray-700">Sprint 1 Features:</span>
        <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-teal-500" /> Patient Entry</span>
        <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-teal-500" /> Product Selection</span>
        <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-teal-500" /> Real-Time Calc</span>
      </div>
    </div>
  );
};
