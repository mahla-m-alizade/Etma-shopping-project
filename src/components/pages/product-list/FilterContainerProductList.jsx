import CloseIcon from '@/components/base/icons/CloseIcon';
import OpenIcon from '@/components/base/icons/OpenIcon';
import { useState } from 'react';

const FilterContainerProductList = ({
    children,
    mainTitle = 'مرتب بر اساس'
}) => {
    const [isOpen, setOpen] = useState(false);

    return (
        <div className={`border-t border-gray-200 py-4 px-5 ${isOpen ? 'pb-4' : ''}`}>
            <h3
                className="flex flex-row w-full justify-between cursor-pointer"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-sm font-extrabold">{mainTitle}</span>
                <span className="flex items-center">
                    {!isOpen ? <OpenIcon /> : <CloseIcon />}
                </span>
            </h3>
            <div className="mt-4">
                {isOpen && children /* Render children directly */}
            </div>
        </div>
    );
};

export default FilterContainerProductList;
