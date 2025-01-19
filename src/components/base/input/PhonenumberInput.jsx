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
        className="block text-md font-normal text-right leading-6 text-gray-900"
      >
        لطفا شماره موبایل خود را وارد کنید
      </label>
      <div className={`flex flex-row mt-2 rounded-md shadow-sm ${className || ''}`}>
        <input
          name="phone-number"
          type="text"
          placeholder="912999999"
          value={inputValue} // Controlled input
          onChange={handleInputChange} // Updated handler
          className="w-full placeholder:text-slate-400 text-left text-lg px-3 py-2 focus:outline-none focus:ring-0 focus:border-none border-none"
        />
      </div>
    </div>
  );
}