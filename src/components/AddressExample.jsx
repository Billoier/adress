import React from "react";
import { addressExamples } from "../data/addressExamples";

const AddressExample = ({ countryCode, language = "en" }) => {
  const countryExamples = addressExamples[countryCode];
  
  if (!countryExamples) {
    return (
      <div className="text-center text-gray-500 py-4">
        Address examples not available for this country.
      </div>
    );
  }

  const example = countryExamples.examples[0]; // Show only first example
  const displayText = language === "en" ? example.en : example.local;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">
        Address Example
      </h3>
      
      <div className="bg-gray-50 p-6">
        <div className="text-sm text-gray-900 whitespace-pre-line leading-relaxed">
          {displayText}
        </div>
      </div>
    </div>
  );
};

export default AddressExample; 