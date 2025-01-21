import React from 'react'
import BoxLoader from './BoxLoader'

const ProductLoading = () => {
    return (
        <div className="w-12/12  mx-2 flex flex-col justify-center z-50 mt-8 md:mt-6 min-h-96">
            <BoxLoader className="h-4 w-8/12 md:w-80" />
            <div className="flex flex-col lg:flex-row gap-4 mt-8 mx-6">
                <div className="w-12/12 lg:w-9/12">
                    <div className="w-12/12 flex flex-col lg:flex-row gap-4">
                        <div className=" h-full w-full lg:w-4/12 flex flex-col justify-center  text-center">
                            <BoxLoader className="h-[240px] w-12/12  lg:h-[318px] lg:w-10/12" />
                            <div className='flex flex-row gap-4 w-full mt-4'>
                                <BoxLoader className="h-[74px] w-3/12 hidden lg:block" />
                                <BoxLoader className="h-[74px] w-3/12 hidden lg:block" />
                                <BoxLoader className="h-[74px] w-3/12 hidden lg:block" />
                            </div>
                        </div>
                        <div className="w-full lg:w-8/12 flex flex-col gap-y-2">
                            <BoxLoader className="h-5 w-6/12  sm:h-10 sm:w-64" />
                            <BoxLoader className="h-10 w-9/12" />
                            <BoxLoader className="h-16 w-full" />
                            <BoxLoader className="h-28 w-full" />
                            <BoxLoader className="h-4 w-10/12 mt-10" />
                            <div>
                                <div className='flex flex-row gap-2'>
                                    <BoxLoader className="sm:h-32 sm:w-4/12 h-24 w-6/12" />
                                    <BoxLoader className="sm:h-32 sm:w-4/12 h-24 w-6/12" />
                                    <BoxLoader className="h-32 w-4/12 hidden sm:block" />
                                </div>
                            </div>
                            {/* <div className="hidden sm:block">
                                <div className='flex flex-row gap-2'>
                                    <BoxLoader className="h-32 w-4/12" />
                                    <BoxLoader className="h-32 w-4/12" />
                                    <BoxLoader className="h-32 w-4/12" />
                                </div>
                            </div> */}
                            <BoxLoader className="h-32 w-full" />
                        </div>
                    </div>
                    <BoxLoader className="h-32 sm:h-20 w-full my-4" />
                    <BoxLoader className="h-40 md:h-52 w-full my-4" />
                </div>
                {/* <BoxLoader className="h-60 w-3/12 hidden md:block  mt-10" /> */}
            </div>
            {/* <BoxLoader className="h-14 w-full" />
            <BoxLoader className="h-32 md:h-64 w-full my-4" /> */}
            {/* <BoxLoader className="h-32 md:h-64 w-full my-4" /> */}
            {/* <BoxLoader className="h-32 md:h-64 w-full my-4" /> */}
        </div>
    )
}

export default ProductLoading