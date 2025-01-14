import { useEffect, useState } from "react";
import ProductStatus from "./ProductStatus";
import BoxLoader from "@/components/base/loaders/BoxLoader";

const ProductInfo = ({ name, id, isAvailable, loading }) => {

  return (
    <div className="gap-4  sm:justify-start text-base">
      <h1 className=" text-gray-800 text-center text-sm md:text-base md:text-right">
        {loading ? <BoxLoader width='item' variant='text' /> : name}
      </h1>
      <hr className="mt-4" />
      <div className="w-10/12  lg:w-8/12 flex flex-row  text-sm  justify-between mt-4 text-center md:text-right ">
        <div className="flex  flex-row  justify-center md:justify-start gap-2 text-xs">
          {
            loading ? <BoxLoader width='list' variant='text' /> :
              <>
                <p className="text-sm  text-gray-600">
                  کد محصول  {" "} :
                </p>
                <p className="text-sm text-gray-600">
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
