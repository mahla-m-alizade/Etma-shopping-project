import ProductTable from '@/components/dashboard/product-list/ProductTable';
import Link from 'next/link';
import { IoMdAddCircle } from 'react-icons/io';

export default function Page() {
  return (
    <div className="text-black">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-lg">لیست محصولات</h1>
        <Link href="products/addproduct">
          <IoMdAddCircle size={26} className=" text-green-600" />
        </Link>
      </div>
      <ProductTable />
    </div>
  );
}
