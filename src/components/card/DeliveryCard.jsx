const DeliveryCard = ({ deliveryId, name, handleOpen, handleDeliveryId }) => {
  return (
    <div className="w-4/12 h-fit max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <div className="flex row justify-between text-sm mb-3">
        <p>نام</p>
        <p className="font-normal text-gray-700 dark:text-gray-400">{name}</p>
      </div>
      <div className="flex gap-2 justify-between mt-4">
        <button
          className="inline-flex items-center px-3 py-2 text-xs font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          onClick={() => {
            handleDeliveryId(deliveryId);
            handleOpen();
          }}
        >
          ویرایش
        </button>
        <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">
          حذف
        </button>
      </div>
    </div>
  );
};

export default DeliveryCard;
