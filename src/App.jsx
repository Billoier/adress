import React, { useState } from "react";
import DesignerReference from "./components/DesignerReference";
import CountrySelector from "./components/CountrySelector";
import AddressFormStructure from "./components/AddressFormStructure";
import AddressExample from "./components/AddressExample";
import { countries } from "./data/countries";

function App() {
  const [selectedCountry, setSelectedCountry] = useState("US");
  const [language, setLanguage] = useState("en");

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header Section */}
        <div className="mb-6 pb-0">
          <div className="flex flex-row items-end justify-between mb-6">
            <h1 className="text-5xl font-bold text-gray-900">Global Address Forms</h1>
            <p className="text-xl text-gray-600 ml-8 whitespace-nowrap">Each country has its own address format. Choose yours to get started.</p>
          </div>
          <div className="border-b border-gray-200 mb-10"></div>
          {/* Country Selector */}
          <CountrySelector
            selectedCountry={selectedCountry}
            onSelect={setSelectedCountry}
            countries={countries}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-10">
          {/* Left Column - Address Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 p-10">
              <AddressFormStructure
                countryCode={selectedCountry}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          </div>

          {/* Right Column - Examples and References */}
          <div className="space-y-10">
            <div className="bg-white border border-gray-200 p-8">
              <AddressExample
                countryCode={selectedCountry}
                language={language}
              />
            </div>
            <div className="bg-white border border-gray-200 p-8">
              <DesignerReference countryCode={selectedCountry} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-2">Designed by Yuxin Wang</p>
          <div className="text-gray-400 text-sm">
            <a href="mailto:yuxin.wang.sd@gmail.com" className="hover:text-gray-600 transition-colors">yuxin.wang.sd@gmail.com</a>
            <span className="mx-2">—</span>
            <a href="https://behance.net/yuxindesign" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">behance.net/yuxindesign</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
