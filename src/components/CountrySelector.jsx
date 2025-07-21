import React from "react";

const CountrySelector = ({ countries, selectedCountry, onSelect }) => (
  <div className="flex gap-4 overflow-x-auto pb-2">
    {countries.map((country) => {
      const isSelected = country.code === selectedCountry;
      
      return (
        <button
          key={country.code}
          onClick={() => onSelect(country.code)}
          className={`relative flex flex-col items-center justify-center w-32 h-32 border-2 transition-all duration-300
            ${isSelected 
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-800 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }
            focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2`}
        >
          {/* 国旗 */}
          <span className="text-3xl mb-3">{country.flag}</span>
          
          {/* 国家名称 */}
          <span className="font-medium text-sm text-center leading-tight px-2">
            {country.name}
          </span>
          
          {/* 选中状态指示器 */}
          {isSelected && (
            <div className="absolute top-3 right-3 bg-white p-1.5">
              <svg 
                className="w-4 h-4 text-gray-900" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M5 13l4 4L19 7" 
                />
              </svg>
            </div>
          )}
        </button>
      );
    })}
  </div>
);

export default CountrySelector;
