'use client';
import ProductTable from '@/components/pages/product-list/ProductTable';
import appConfig from '@/config/appConfig';
import { Button } from '@material-tailwind/react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <div className="text-black">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-xl">لیست محصولات</h1>
        <Button
          className={`${appConfig.colors.background}`}
          onClick={() => router.push('/dashboard/products/add-product')}
        >
          محصول جدید
        </Button>
      </div>
      <div className="w-12/12 bg-white shadow-lg rounded-lg p-6 h-[calc(100vh-)] min-h-[calc(100vh-190px)] border border-gray-100 flex flex-col mt-6">
        <ProductTable />
      </div>
    </div>
  );
}
