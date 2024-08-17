import Image from 'next/image';

export default function Store() {
  return (
    <div className="w-8/12 mx-auto flex justify-center mt-20 min-h-96 gap-10">
      <div className="auto w-6/12">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                Product name
              </th>
              <th scope="col" className="px-6 py-3">
                Color
              </th>
              <th scope="col" className="px-6 py-3">
                Category
              </th>
              <th scope="col" className="px-6 py-3">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Apple MacBook Pro 17
              </th>
              <td className="px-6 py-4">Silver</td>
              <td className="px-6 py-4">Laptop</td>
              <td className="px-6 py-4">$2999</td>
            </tr>
            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Microsoft Surface Pro
              </th>
              <td className="px-6 py-4">White</td>
              <td className="px-6 py-4">Laptop PC</td>
              <td className="px-6 py-4">$1999</td>
            </tr>
            <tr className="bg-white dark:bg-gray-800">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                Magic Mouse 2
              </th>
              <td className="px-6 py-4">Black</td>
              <td className="px-6 py-4">Accessories</td>
              <td className="px-6 py-4">$99</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="w-4/12">
        <div className="h-32 w-32">
          <Image
            src="/images/product-image.jpg"
            fill
            className="rounded-lg"
            alt=""
          />
        </div>
        <div className="flex flex-row gap-4 w-full justify-between">
          <div>
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-auto max-w-full rounded-lg"
              alt=""
            />
          </div>
          <div>
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-auto max-w-full rounded-lg"
              alt=""
            />
          </div>
          <div>
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-auto max-w-full rounded-lg"
              alt=""
            />
          </div>
          <div>
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-auto max-w-full rounded-lg"
              alt=""
            />
          </div>
          <div>
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-auto max-w-full rounded-lg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
