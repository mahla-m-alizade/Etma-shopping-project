import React from 'react';
import { FaCheck } from 'react-icons/fa';

const Steps = ({ label, icon, completed, step, isFirstItem }) => {
  return (
    <>
      {!isFirstItem && (
        <div className="absolute left-0 top-2/4 h-0.5 w-full -translate-y-2/4 bg-gray-700 transition-all duration-500 "></div>
      )}

      <div
        className={`relative z-10 grid w-10 h-10 font-bold  transition-all duration-300  rounded-full place-items-center ${completed ? ' bg-gray-900 text-white' : 'bg-gray-300 text-gray-700'}`}
      >
        <div className="">{icon}</div>
        <div className="absolute -bottom-[2.5rem] w-max text-center">
          <p className="block font-sans text-base antialiased font-normal leading-relaxed text-gray-700">
            {label}
          </p>
        </div>
      </div>
    </>
  );
};

export default Steps;
