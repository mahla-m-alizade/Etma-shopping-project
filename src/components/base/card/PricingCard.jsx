const PricingCard = ({
  priceId,
  AccountProductCode,
  Count,
  OrginalPrice,
  Price,
  handleEditOpen,
  handleDeleteOpen,
  handlePriceId
}) => {
  const titleStyle = 'text-gray-800 text-sm';
  const textStyle = 'text-gray-500 text-sm';
  return (
    <div className="h-84 max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow :border-gray-700 flex flex-col">
      <div className="flex w-full row justify-between flex-1">
        <p>کد محصول</p>
        <p className="font-normal text-gray-700">{AccountProductCode || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p>تعداد</p>
        <p className="font-normal text-gray-700">{Count || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p>قیمت</p>
        <p className="font-normal text-gray-700">{OrginalPrice || '-'} تومن</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p className="w-fit">قیمت با تخفیف</p>
        <p className="font-normal text-gray-700">{Price || '-'} تومن</p>
      </div>
      <div className="justify-between mt-4 gap-2 grid-cols-2 grid">
        <div className="w-full">
          <button
            className="inline-flex justify-center items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-900 rounded-lg w-full"
            onClick={() => {
              handlePriceId(priceId);
              handleEditOpen();
            }}
          >
            ویرایش
          </button>
        </div>
        <div className="w-full">
          <button
            className="inline-flex justify-center items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-400 rounded-lg w-full"
            onClick={() => {
              handlePriceId(priceId);
              handleDeleteOpen();
            }}
          >
            حذف
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
