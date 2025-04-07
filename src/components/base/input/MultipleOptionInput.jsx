import React from 'react';

const MultipleOptionInput = ({ value, onChange, className = '' }) => {
  return (
    <div className={className || 'flex flex-col space-y-2'}>
      {['Option 1', 'Option 2', 'Option 3'].map((opt, index) => (
        <label key={index} className="inline-flex items-center">
          <input
            type="checkbox"
            value={opt}
            checked={value.includes(opt)}
            onChange={(e) => {
              const selected = [...value];
              if (e.target.checked) {
                selected.push(opt);
              } else {
                const idx = selected.indexOf(opt);
                if (idx > -1) selected.splice(idx, 1);
              }
              onChange(selected);
            }}
            className="form-checkbox h-5 w-5 text-blue-600"
          />
          <span className="ml-2 text-gray-700">{opt}</span>
        </label>
      ))}
    </div>
  );
};

export default MultipleOptionInput;
