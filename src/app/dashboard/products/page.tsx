'use client';
import ProductTable from '@/components/pages/product-list/ProductTable';
import { Button } from '@material-tailwind/react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <div className="text-black">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-xl">لیست محصولات</h1>
        <Button
          className="bg-cyan-700"
          onClick={() => router.push('/dashboard/products/add-product')}
        >
          محصول جدید
        </Button>
      </div>
      <ProductTable />
    </div>
  );
}
