import BoxLoader from '@/components/base/loaders/BoxLoader';

const ProductDetail = ({ noneEffectiveParameter, loading }) => {
  return (
    <div className="min-h-64">
      {loading ? (
        <BoxLoader width="item" variant="item" />
      ) : (
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
          <thead className="text-sm text-gray-700 bg-gray-50 border border-1 border-gray-300 rounded-lg shadow">
            <tr>
              <th
                scope="col"
                className="text-xs sm:text-sm px-6 py-3 text-start"
              >
                عنوان
              </th>
              <th
                scope="col"
                className="text-xs sm:text-sm px-6 py-3 text-start"
              >
                توضیحات
              </th>
            </tr>
          </thead>
          <tbody>
            {noneEffectiveParameter?.map(
              ({ Title, SetDetail, SelectedValues }) => {
                const value = SetDetail
                  ? SetDetail.map(({ Name }) => Name)?.join('-')
                  : SelectedValues;
                return (
                  <tr
                    className="bg-white border-b md:border-gray-300"
                    key={Title}
                  >
                    <td className="text-xs sm:text-sm px-6 py-4 w-2/12 text-start">
                      {Title}
                    </td>
                    <td className="text-xs sm:text-sm px-6 py-4 text-start">
                      {value}
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductDetail;
