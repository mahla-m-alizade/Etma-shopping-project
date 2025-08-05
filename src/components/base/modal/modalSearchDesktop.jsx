'use client';

import BaseSearchModal from '@/components/pages/layout/header/search/BaseSearchModal';
import SearchResultContent from '@/components/pages/layout/header/search/SearchResultContent';
import InputTypeBase from '../input/InputTypeBase';

export default function ModalSearchDesktop({
  open,
  handleOpen,
  onChange,
  value
}) {
  return (
    <BaseSearchModal open={open} setOpen={() => handleOpen(false)}>
      <div className="w-full !z-50 bg-transparent  ">
        <div className="w-full flex justify-center">
          <div className="w-full flex flex-col gap-y-4">
            <div>
              <div className="w-full">
                <InputTypeBase
                  type="text"
                  value={value}
                  onChange={onChange}
                  id="default-search"
                  className="w-full text-xs text-gray-900 bg-white lg:text-base border-0 border-b-2 border-gray-900 focus:ring-0 focus:border-gray-900 relative !z-50"
                  placeholder="جستجو"
                  autoComplete="off"
                />
              </div>
            </div>
            <div className="w-full h-auto max-h-96 overflow-y-scroll">
              <div className="w-full ">
                <SearchResultContent
                  value={value}
                  handelOpen={() => handleOpen(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseSearchModal>
  );
}
