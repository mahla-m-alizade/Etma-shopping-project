import { useEffect, useState } from "react";
import ProductStatus from "./ProductStatus";
// add skeleton
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
const ProductInfo = ({ name, id, isAvailable }) => {

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (name && id && isAvailable) {
      setLoading(false)
    }
  }, [name, id, isAvailable])


  return (
    <div className="gap-4  sm:justify-start text-base">
      {
        loading ? (
          <>

            <Skeleton className="w-6/12 md:text-1xl md:text-right" baseColor="#e0e0e0" highlightColor="#FAFAFA" />
            <hr className="mt-4" />

            <div className="w-10/12 lg:w-6/12 flex flex-row  justify-between mt-4 text-center md:text-right  text-sm ">
              <Skeleton width={100} height={20} baseColor="#e0e0e0" highlightColor="#FAFAFA" />
              <Skeleton width={100} height={20} baseColor="#e0e0e0" highlightColor="#FAFAFA" />

            </div>
          </>

        ) : (
          <>

            <h1 className=" text-gray-800 text-center text-base md:text-1xl md:text-right">
              {name}
            </h1>
            <hr className="mt-4" />

            <div className="w-10/12 lg:w-6/12 flex flex-row  justify-between mt-4 text-center md:text-right  text-sm ">
              <div className="flex flex-row justify-center md:justify-start gap-2 xs:text-xs">
                <p className="text-gray-600 xs:text-xs">
                  کد محصول:
                </p>
                <p className="text-gray-600 xs:text-xs">
                  {id}
                </p>
              </div>
              <ProductStatus isAvailable={isAvailable} />

            </div>
          </>
        )
      }
    </div>
  );
};

export default ProductInfo;
