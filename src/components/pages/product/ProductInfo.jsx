import { useEffect, useState } from "react";
import ProductStatus from "./ProductStatus";
import BoxLoader from "@/components/base/loaders/BoxLoader";

const ProductInfo = ({ name, id, isAvailable, loading }) => {

  return (
    <div className="gap-4  sm:justify-start text-base">
      <h1 className=" text-gray-800 text-center text-base md:text-1xl md:text-right">
        {loading ? <BoxLoader width='item' variant='text' /> : name}
      </h1>
      <hr className="mt-4" />
      <div className="w-10/12 lg:w-8/12 flex flex-row  justify-between mt-4 text-center md:text-right  text-sm ">
        <div className="flex flex-row justify-center md:justify-start gap-2 xs:text-xs">
          {
            loading ? <BoxLoader width='list' variant='text' /> :
              <>
                <p className="text-gray-600 xs:text-xs">
                  کد محصول:
                </p>
                <p className="text-gray-600 xs:text-xs">
                  {id}
                </p>
              </>
          }
        </div>
        <ProductStatus isAvailable={isAvailable} loading={loading} />
      </div>
    </div>
  );
};

export default ProductInfo;
