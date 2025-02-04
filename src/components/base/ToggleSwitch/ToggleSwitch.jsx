
const ToggleSwitch = ({ label, isActive, onToggle }) => (
    <div className="flex items-center justify-between py-4">
        <span className="text-gray-700 text-sm font-normal">{label}</span>
        <button
            onClick={onToggle}
            className={`w-12 h-6 rounded-full flex items-center transition ${isActive ? "bg-blue-500 pr-2" : "bg-gray-200 pl-1"}`}
        >
            <div
                className={`w-4 h-4 bg-white rounded-full shadow-md transform transition ${isActive ? "translate-x-1" : "translate-x-0"}`}
            ></div>
        </button>
    </div>
);

export default ToggleSwitch;