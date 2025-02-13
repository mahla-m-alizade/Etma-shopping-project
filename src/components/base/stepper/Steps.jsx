import React from 'react';
import { FaCheck } from 'react-icons/fa';
import { MdKeyboardDoubleArrowLeft } from 'react-icons/md';

const Steps = ({ label, completed, step, isFirstItem }) => {
  return (
    <li
      className={`flex items-center justify-center gap-1 ${completed ? 'text-primary' : ''}`}
    >
      <div className="flex flex-row">
        {!isFirstItem && <MdKeyboardDoubleArrowLeft size={20} />}
        <span
          className="items-center justify-center w-5 h-5 font-semibold text-xs border rounded-full shrink-0 hidden sm:flex "
          dir="ltr"
        >
          {completed ? <FaCheck /> : step}
        </span>
        <span className="sm:ms-2">{label}</span>
      </div>
    </li>
  );
};

export default Steps;
