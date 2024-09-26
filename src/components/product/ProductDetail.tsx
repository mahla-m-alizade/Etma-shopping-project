const ProductDetail = ({ noneEffectiveParameter }: any) => {
  console.log({ noneEffectiveParameter });
  return (
    <div className="min-h-64">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-sm text-gray-700 bg-gray-50 border border-1 border-gray-300 rounded-lg shadow">
          <tr>
            <th scope="col" className="px-6 py-3 text-start">
              عنوان
            </th>
            <th scope="col" className="px-6 py-3 text-start">
              توضیحات
            </th>
          </tr>
        </thead>
        <tbody>
          {noneEffectiveParameter?.map(({ Title }: any) => (
            <tr
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
              key={Title}
            >
              <td className="px-6 py-4 w-2/12 text-start">{Title}</td>
              <td className="px-6 py-4 text-start">$2999</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductDetail;
