import React from 'react';
import { MdKeyboardDoubleArrowLeft } from 'react-icons/md';

const Steps = ({ label, number, isLastItem }) => {
  return (
    <li class="flex items-center justify-center gap-1">
      <div className="flex flex-row">
        <span
          class="items-center justify-center w-5 h-5 text-xs border rounded-full shrink-0 hidden sm:flex "
          dir="ltr"
        >
          {number}
        </span>
        <span class="sm:ms-2">{label}</span>
      </div>
      {!isLastItem && <MdKeyboardDoubleArrowLeft size={20} />}
    </li>
  );
};

export default Steps;
