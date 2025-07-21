import React from "react";
import { addressFields } from "../data/addressFields";

const AddressFormStructure = ({ countryCode, language = "en", onLanguageChange }) => {
  const countryFields = addressFields[countryCode];
  
  if (!countryFields) {
    return (
      <div className="text-center text-gray-500 py-8">
        Address structure not available for this country.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with Title and Language Switcher */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">
          {countryCode} Address Form
        </h2>
        
        {/* Language Switcher */}
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-gray-700">Language:</span>
          <div className="flex bg-gray-100 p-1">
            <button
              onClick={() => onLanguageChange("en")}
              className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                language === "en"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              English
            </button>
            <button
              onClick={() => onLanguageChange("local")}
              className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                language === "local"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              Local
            </button>
          </div>
        </div>
      </div>
      
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {countryFields.fields.map((field, index) => {
            const isFullWidth = field.key === 'address1' || field.key === 'address2';
            const fieldLabel = language === "en" ? field.en : field.local;
            
            return (
              <div key={field.key} className={isFullWidth ? "md:col-span-2" : ""}>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  {fieldLabel}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                
                {getInputField(field, fieldLabel)}
                
                {field.key === 'address2' && (
                  <p className="mt-2 text-sm text-gray-500">(Optional)</p>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-4 px-8 font-medium hover:bg-gray-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 text-lg"
          >
            Save Address
          </button>
        </div>
      </form>
    </div>
  );
};

// 辅助函数：根据字段类型返回对应的输入组件
const getInputField = (field, label) => {
  const baseClasses = "w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 text-gray-900 placeholder-gray-400 transition-all duration-200";
  
  switch (field.key) {
    case 'firstName':
    case 'lastName':
      return (
        <input
          type="text"
          placeholder={`Enter ${label.toLowerCase()}`}
          className={baseClasses}
        />
      );
      
    case 'address1':
    case 'address2':
      return (
        <input
          type="text"
          placeholder={`Enter ${label.toLowerCase()}`}
          className={baseClasses}
        />
      );
      
    case 'city':
      return (
        <input
          type="text"
          placeholder="Enter city"
          className={baseClasses}
        />
      );
      
    case 'state':
    case 'province':
      return (
        <select className={baseClasses}>
          <option value="">Select {label.toLowerCase()}</option>
          <option value="ny">New York</option>
          <option value="ca">California</option>
          <option value="tx">Texas</option>
          <option value="fl">Florida</option>
        </select>
      );
      
    case 'postalCode':
      return (
        <input
          type="text"
          placeholder="Enter postal code"
          className={baseClasses}
        />
      );
      
    case 'phone':
      return (
        <input
          type="tel"
          placeholder="Enter phone number"
          className={baseClasses}
        />
      );
      
    case 'neighborhood':
      return (
        <input
          type="text"
          placeholder="Enter neighborhood"
          className={baseClasses}
        />
      );
      
    case 'number':
      return (
        <input
          type="number"
          placeholder="Enter number"
          className={baseClasses}
        />
      );
      
    case 'complement':
      return (
        <input
          type="text"
          placeholder="Enter complement"
          className={baseClasses}
        />
      );
      
    case 'county':
      return (
        <select className={baseClasses}>
          <option value="">Select county</option>
          <option value="manhattan">Manhattan</option>
          <option value="brooklyn">Brooklyn</option>
          <option value="queens">Queens</option>
          <option value="bronx">Bronx</option>
        </select>
      );
      
    default:
      return (
        <input
          type="text"
          placeholder={`Enter ${label.toLowerCase()}`}
          className={baseClasses}
        />
      );
  }
};

export default AddressFormStructure; 