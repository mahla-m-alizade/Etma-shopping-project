
'use client';

import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from '@/components/pages/layout/header/search/SearchResultContent';
import { useState } from 'react';
import BaseSearchModal from '@/components/pages/layout/header/search/BaseSearchModal';
import { Drawer } from '@material-tailwind/react';


export default function modalSearchDesktop({ open, setOpen }) {

    const [searchValue, setSearchValue] = useState('');

    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    return (
        <BaseSearchModal open={open} setOpen={setOpen}>
            <div className="w-full h-auto">
                <div className="w-full flex justify-center">
                    <div className='w-full flex flex-col gap-y-4'>
                        <div>
                            <div className='w-full'>
                                <input
                                    type="search"
                                    value={searchValue}
                                    onChange={handleSearchChange}
                                    id="default-search"
                                    className="w-full text-xs text-gray-900 bg-white lg:text-base border-0 border-b-2 border-gray-900 focus:ring-0 focus:border-gray-900"
                                    placeholder="جستجو"
                                    autoComplete="off"
                                />
                            </div>
                        </div>
                        <div className="w-full h-96 overflow-y-scroll">
                            <div className="w-full overflow-y-scroll">
                                <SearchResultContent />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </BaseSearchModal>
    );
}

