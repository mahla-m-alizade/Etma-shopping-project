import BoxLoader from './BoxLoader';

const TableLoader = ({ tableHeader }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-300">
        <thead>
          <tr>
            {tableHeader?.map((_, i) => (
              <th key={i} className="px-3 py-2">
                <BoxLoader className="w-10/12 h-6" />
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="w-full divide-y divide-gray-300">
          {[...Array(tableHeader?.length)]?.map((_, i) => (
            <tr key={i} className="w-full">
              <td
                colSpan={tableHeader?.length}
                className="px-3 py-5 text-center text-gray-500"
              >
                <BoxLoader className="w-full h-6" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableLoader;
