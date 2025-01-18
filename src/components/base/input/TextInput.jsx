
const TextInput = ({ label, required, error, value, onChange, className }) => {
  return (
    <div className={`text-right ${className}`}>
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-sm font-semibold flex flex-row gap-1"
        >
          <span>{label}</span>
          <span className="text-primary">{required && '*'}</span>
        </label>
        <p className="text-primary text-xs">{error}</p>
      </div>
      <input
        className="bg-gray-50 text-gray-900 w-full rounded-md border-gray-300 border-2 active:border-none hover:border-none"
        value={!isNaN(value) ? value?.toLocaleString('en-US') : value}
        onChange={onChange}
      />
    </div>
  );
};

export default TextInput;
