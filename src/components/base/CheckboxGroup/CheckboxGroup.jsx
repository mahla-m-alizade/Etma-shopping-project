import { IoIosArrowDown } from "react-icons/io";


const CheckboxGroup = ({ title, items, filters, toggleFilter }) => (
    <div className="py-4">
        <div
            className="flex justify-between items-center cursor-pointer"
            onClick={title.onToggle}
        >
            <div className="text-gray-700 text-sm font-normal">{title.label}</div>
            <IoIosArrowDown />
        </div>
        {title.isVisible && (
            <div className="w-full mt-2 flex flex-col divide-y divide-gray-100">
                {items.map((item) => (
                    <div key={item.key} className="flex gap-2 items-center py-4">
                        <input
                            type="checkbox"
                            id={item.key}
                            checked={filters[item.key]}
                            onChange={() => toggleFilter(item.key)}
                            className="border-2 rounded-sm mr-2"
                        />
                        <label htmlFor={item.key} className="text-gray-700 text-sm">
                            {item.label}
                        </label>
                    </div>
                ))}
            </div>
        )}
    </div>
);


export default CheckboxGroup;