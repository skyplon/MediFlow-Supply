import React from 'react';
import { Package, User, FileText, Check, AlertCircle, Trash2, Calculator, Info, Search, ShoppingCart, ArrowLeft, Printer, Plus } from 'lucide-react';

export const Header: React.FC = () => (
  <header className="bg-gradient-to-r from-teal-700 to-teal-500 text-white h-[120px] shadow-md flex items-center justify-between px-8 relative z-10">
    <div className="flex items-center gap-4">
      <div className="w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center shadow-inner">
        <span className="text-teal-700 text-3xl font-bold">M</span>
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight">MediFlow Supply</h1>
        <p className="text-sm italic text-teal-50 opacity-90">Streamlining Patient Care</p>
      </div>
    </div>
    <div className="text-right hidden md:block">
      <p className="text-lg font-medium opacity-90">Order Management System</p>
      <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full mt-1">
        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
        <span className="text-xs font-medium tracking-wide">Sprint 1: Core Order Entry & Calculation Engine</span>
      </div>
    </div>
  </header>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger-outline';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', fullWidth, icon, isLoading, className = '', disabled, ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-teal-700 to-teal-500 text-white hover:-translate-y-0.5 hover:shadow-lg focus:ring-teal-500",
    secondary: "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 hover:shadow-md focus:ring-gray-400",
    outline: "bg-transparent border-2 border-teal-600 text-teal-700 hover:bg-teal-50 focus:ring-teal-500",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-400",
    'danger-outline': "bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 focus:ring-red-500"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {!isLoading && icon}
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isValid?: boolean;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ 
  label, error, isValid, helperText, className = '', required, ...props 
}, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-gray-700 flex items-center justify-between">
        <span>{label} {required && <span className="text-red-500">*</span>}</span>
        {isValid && <Check className="w-4 h-4 text-green-500" />}
        {error && <AlertCircle className="w-4 h-4 text-red-500" />}
      </label>
      <input
        ref={ref}
        className={`px-3 py-2.5 rounded-lg border bg-white transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-offset-1
          ${error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
            : isValid 
              ? 'border-gray-300 focus:border-green-500 focus:ring-green-100' // Flash green handling handled by parent usually, but here we just use stable valid state
              : 'border-gray-300 focus:border-teal-500 focus:ring-teal-100'
          }
          disabled:bg-gray-100 disabled:text-gray-500
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-500 font-medium animate-pulse" role="alert">{error}</p>}
      {!error && helperText && <p className="text-xs text-gray-500">{helperText}</p>}
    </div>
  );
});
Input.displayName = 'Input';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
  isValid?: boolean;
  helperText?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ 
  label, options, error, isValid, helperText, className = '', required, ...props 
}, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-gray-700 flex items-center justify-between">
        <span>{label} {required && <span className="text-red-500">*</span>}</span>
        {isValid && <Check className="w-4 h-4 text-green-500" />}
        {error && <AlertCircle className="w-4 h-4 text-red-500" />}
      </label>
      <div className="relative">
        <select
          ref={ref}
          className={`w-full px-3 py-2.5 rounded-lg border bg-white transition-colors duration-200 appearance-none
            focus:outline-none focus:ring-2 focus:ring-offset-1
            ${error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
              : isValid 
                ? 'border-gray-300 focus:border-green-500 focus:ring-green-100'
                : 'border-gray-300 focus:border-teal-500 focus:ring-teal-100'
            }
          `}
          {...props}
        >
          <option value="" disabled>Select...</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
      {error && <p className="text-xs text-red-500 font-medium" role="alert">{error}</p>}
      {!error && helperText && <p className="text-xs text-gray-500">{helperText}</p>}
    </div>
  );
});
Select.displayName = 'Select';
