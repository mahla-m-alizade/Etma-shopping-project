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
  return (
    <div className="w-4/12 h-fit max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow :border-gray-700">
      <div className="flex row justify-between text-xs font-thin mb-3">
        <p>کد محصول</p>
        <p className="font-normal text-gray-700">{AccountProductCode}</p>
      </div>
      <div className="flex row justify-between text-xs font-thin mb-3">
        <p>تعداد</p>
        <p className="font-normal text-gray-700">{Count}</p>
      </div>
      <div className="flex row justify-between text-xs font-thin mb-3">
        <p>قیمت</p>
        <p className="font-normal text-gray-700">{OrginalPrice} تومن</p>
      </div>
      <div className="flex row justify-between text-xs font-thin mb-3">
        <p className="w-fit">قیمت با تخفیف</p>
        <p className="font-normal text-gray-700">{Price} تومن</p>
      </div>
      <div className="flex gap-2 justify-between mt-4">
        <button
          className="inline-flex items-center px-3 py-2 text-xs font-medium text-center text-white bg-blue-900 rounded-lg"
          onClick={() => {
            handlePriceId(priceId);
            handleEditOpen();
          }}
        >
          ویرایش
        </button>
        <button
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-400 rounded-lg"
          onClick={() => {
            handlePriceId(priceId);
            handleDeleteOpen();
          }}
        >
          حذف
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
