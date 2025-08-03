import { amountParser } from '@/utils/utils';

const DeliveryCard = ({
  handleEditOpen,
  handleDeleteOpen,
  handleId,
  sendingMethodProduct
}) => {
  const {
    id,
    sendingMethodName,
    supplyRangeName,
    addressName,
    periodSending,
    cost
  } = sendingMethodProduct;
  const titleStyle = 'text-gray-800 text-sm';
  const textStyle = 'text-gray-500 text-sm';
  return (
    <div className="h-60 max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow :border-gray-700 flex flex-col">
      <div className="flex w-full row justify-between flex-1">
        <p className={titleStyle}>روش ارسال</p>
        <p className={textStyle}>{sendingMethodName || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p className={titleStyle}>محدوده عرضه</p>
        <p className={textStyle}>{supplyRangeName || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p className={titleStyle}>آدرس</p>
        <p className={textStyle}>{addressName || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p className={titleStyle}>زمان ارسال</p>
        <p className={textStyle}>{periodSending || '-'}</p>
      </div>
      <div className="flex w-full row justify-between flex-1">
        <p className={titleStyle}>هزینه</p>
        <p className={textStyle}>{amountParser(cost) || '-'}</p>
      </div>
      <div className="justify-between mt-4 gap-2 grid-cols-2 grid">
        <div className="w-full">
          <button
            className="inline-flex justify-center items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-900 rounded-lg w-full"
            onClick={() => {
              handleId(id);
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
              handleId(id);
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

export default DeliveryCard;
