const DeliveryCard = ({ deliveryId, name, handleOpen, handleDeliveryId }) => {
  return (
    <div className="h-full max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow :border-gray-700 flex flex-col">
      <div className="flex w-full row justify-between text-sm flex-1">
        <p>نام</p>
        <p className="font-normal text-gray-700">{name}</p>
      </div>
      <div className="justify-between mt-4 gap-2 grid-cols-2 grid">
        <div className="w-full">
          <button
            className="inline-flex justify-center items-center px-3 py-2 text-xs font-medium text-center text-white bg-blue-700 rounded-lg w-full"
            onClick={() => {
              handleDeliveryId(deliveryId);
              handleOpen();
            }}
          >
            ویرایش
          </button>
        </div>
        <div className="w-full">
          <button className="inline-flex justify-center items-center px-3 py-2 text-sm font-medium text-center text-white bg-primary rounded-lg w-full">
            حذف
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryCard;
