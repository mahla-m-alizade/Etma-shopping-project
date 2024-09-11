'use client';
import { useParams } from 'next/navigation';
import React from 'react';

export default function Page() {
  const router = useParams();
  const action = router.product;

  if (!['editproduct', 'addproduct'].includes(action as any)) {
    return <div className='text-black'>Invalid action</div>;
  }


  return <>{action && <div className='text-black'>{action}</div>}</>;
}
