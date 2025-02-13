import React from 'react';
import { FaCheck } from 'react-icons/fa';
import { MdKeyboardDoubleArrowLeft } from 'react-icons/md';

const Steps = ({ label, completed, step, isFirstItem }) => {
  return (
    <li
      className={`flex items-center justify-center text-gray-500 ${completed ? 'text-primary' : ''}`}
    >
      <div className="flex flex-row gap-2">
        <span
          className="font-semibold text-base border border-gray-700 flex justify-center items-center rounded-full shrink-0 sm:flex px-2"
          dir="ltr"
        >
          {completed ? <FaCheck /> : step}
        </span>
        <span className="flex justify-center items-center">{label}</span>
        <span className="flex justify-center items-center">
          <MdKeyboardDoubleArrowLeft size={20} />
        </span>
      </div>
    </li>
  );
};

export default Steps;
