'use client';
import { useParams, useSearchParams } from 'next/navigation';
import React from 'react';

export default function Page() {
  const router = useParams();
  const action = router.product;
  const id = useSearchParams();
  if (!['editproduct', 'addproduct'].includes(action as any)) {
    return <div className="text-black">Invalid action</div>;
  }

  return (
    <>
      {action && (
        <div className="text-black">
          {action == 'editproduct'
            ? `Your Editing Product Number: ${id.get('id')}`
            : action}
        </div>
      )}
    </>
  );
}
