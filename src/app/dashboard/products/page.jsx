'use client';
import ProductTable2 from '@/components/base/pages/store/product-list/ProductTable2';
import { Button } from '@material-tailwind/react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <div className="text-black flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-2xl">لیست محصولات</h1>
        <Button
          className="bg-primary"
          onClick={() => router.push('/dashboard/products/add-product')}
        >
          محصول جدید
        </Button>
      </div>
      <div className="bg-white shadow-lg rounded-lg border border-gray-100 p-6 mt-6 flex-1 mb-10">
        <ProductTable2 />
      </div>
    </div>
  );
}
