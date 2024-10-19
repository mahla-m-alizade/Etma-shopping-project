import { FC, useEffect } from 'react';

type Props = {
  range: any;
  setPage: any;
  page: any;
  slice: any;
};

const TableFooter: FC<Props> = ({ range, setPage, page, slice }) => {
  useEffect(() => {
    if (slice.length < 1 && page !== 1) {
      setPage(page - 1);
    }
  }, [slice, page, setPage]);
  return (
    <div className="bg-gray-100 py-2 font-medium text-left text-base text-[#2c3e50] flex items-center justify-center w-full min-w-[1280px] grow max-h-14 rounded-sm">
      {range.map((el: any, index: number) => (
        <button
          key={index}
          className={`border-none py-2 px-4 rounded-lg cursor-pointer mx-1 text-xs font-bold ${
            page === el
              ? 'text-white bg-primary'
              : 'text-[#2c3e50] bg-[#f9f9f9]'
          }`}
          onClick={() => setPage(el)}
        >
          {el}
        </button>
      ))}
    </div>
  );
};

export default TableFooter;
