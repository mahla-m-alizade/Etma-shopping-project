import React from 'react';
import { FaCheck } from 'react-icons/fa';

const Steps = ({ label, completed, step, isFirstItem }) => {
  return (
    <li
      className={`flex items-center justify-right gap-1 ${completed ? 'text-primary' : ''}`}
    >
      <div
        className={`flex flex-row gap-2‍‍‍ ${completed ? 'text-green-500' : 'text-gray-500 '}`}
      >
        <span
          className="font-semibold text-base  flex justify-start items-center rounded-full shrink-0 sm:flex px-2"
          dir="ltr"
        >
          {completed ? <FaCheck /> : step}
        </span>
        <span className="flex justify-center items-center">{label}</span>
      </div>
      {!isFirstItem && (
        <span className="flex justify-center items-center font-black px-2">
          /
        </span>
      )}
    </li>
  );
};

export default Steps;
