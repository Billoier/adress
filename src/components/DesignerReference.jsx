import React from "react";
import { designerReferences } from "../data/designerReferences";

const DesignerReference = ({ countryCode }) => {
  const ref = designerReferences[countryCode];
  if (!ref) {
    return (
      <div className="text-gray-400 text-center py-4">
        No reference available
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">Design References</h3>
      <div className="space-y-4">
        <div className="bg-gray-50 p-6 border border-gray-200">
          <div className="font-medium text-gray-700 mb-3 text-sm">Official Standards</div>
          <ul className="space-y-2">
            {ref.standards.map((item, idx) => (
              <li key={idx}>
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-50 p-6 border border-gray-200">
          <div className="font-medium text-gray-700 mb-3 text-sm">E-commerce Platforms</div>
          <ul className="space-y-2">
            {ref.ecommerce.map((item, idx) => (
              <li key={idx}>
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DesignerReference; 