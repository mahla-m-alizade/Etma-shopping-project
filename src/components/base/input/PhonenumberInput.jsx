import { useState } from 'react';

export default function PhoneNumberInput({ setPhoneNumber, className }) {
  const [inputValue, setInputValue] = useState('');

  const replacePlusWithZero = (inputString) => {
    if (typeof inputString !== 'string') return '';
    // Replace all "+" with "0"
    let updatedString = inputString.replace(/\+/g, '0');
    // Replace "00" at the start with "0"
    updatedString = updatedString.replace(/^00/, '0');
    return updatedString;
  };

  const handleInputChange = (e) => {
    const value = replacePlusWithZero(e.target.value); // Process input
    setInputValue(value); // Update local state
    setPhoneNumber(value); // Update parent state
  };

  return (
    <div>
      <label
        htmlFor="phone-number"
        className="block text-sm font-normal text-right leading-6 text-gray-700"
      >
        شماره موبایل
      </label>
      <div className={`flex flex-row mt-2 rounded-md  ${className || ''} `}>
        <input
          name="phone-number"
          type="text"
          placeholder="شماره موبایل را وارد نمایید"
          value={inputValue} // Controlled input
          onChange={handleInputChange} // Updated handler
          className="w-full placeholder:text-slate-400 text-right text-lg px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-50  leading-tight  text-gray-700 appearance-none focus:border-primary-500 focus:shadow-lg"
        />
      </div>
    </div>

  );
}