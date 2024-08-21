import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const CategoryItems = () => {
  return (
    <Link href="/category/product" className="group">
    <div className="flex flex-col justify-center items-center aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7 lg:pb-4 relative">
      <Image
        src="/images/product-image.jpg"
        width={100}
        height={100}
        alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
        className="h-full w-full object-cover object-center group-hover:opacity-75"
      />
      <h3 className="absolute bottom-3 text-center text-xs font-bold text-gray-700 bg-white w-[90%] rounded-lg">
        لباس آستین کوتاه
      </h3>
    </div>
  </Link>
  )
}

export default CategoryItems