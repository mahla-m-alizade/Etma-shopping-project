import React from 'react'
import BoxLoader from './BoxLoader'

const ProductLoading = () => {
    return (
        <div className="w-12/12  mx-2 flex flex-col justify-center  mt-8 md:mt-6 min-h-96">
            <BoxLoader className="h-4 w-80" />
            <div className="flex flex-col lg:flex-row gap-4 mt-8 mx-6">
                <div className="w-12/12 lg:w-9/12">
                    <div className="w-12/12 flex flex-col lg:flex-row gap-4">
                        <div className="w-full lg:w-4/12 flex flex-col h-auto text-center">
                            <BoxLoader className="h-[318px] w-10/12" />
                            <div className='flex flex-row gap-4 w-full mt-4'>
                                <BoxLoader className="h-[74px] w-3/12" />
                                <BoxLoader className="h-[74px] w-3/12" />
                                <BoxLoader className="h-[74px] w-3/12" />
                            </div>
                        </div>
                        <div className="w-full lg:w-8/12 flex flex-col gap-y-2">
                            <BoxLoader className="h-10 w-64" />
                            <BoxLoader className="h-10 w-9/12" />
                            <BoxLoader className="h-24 w-full" />
                            <BoxLoader className="h-20 w-full" />
                            <BoxLoader className="h-4 w-64 mt-10" />
                            <div className='flex flex-row gap-2'>
                                <BoxLoader className="h-32 w-4/12" />
                                <BoxLoader className="h-32 w-4/12" />
                                <BoxLoader className="h-32 w-4/12" />
                            </div>
                            <div className='flex flex-row gap-2'>
                                <BoxLoader className="h-32 w-4/12" />
                                <BoxLoader className="h-32 w-4/12" />
                                <BoxLoader className="h-32 w-4/12" />
                            </div>
                            <BoxLoader className="h-32 w-full" />
                        </div>
                    </div>
                    <BoxLoader className="h-32 w-full my-4" />
                    <BoxLoader className="h-32 w-full my-4" />
                </div>
                <BoxLoader className="h-80 w-96" />
            </div>
            <BoxLoader className="h-14 w-full" />
            <BoxLoader className="h-64 w-full my-4" />
            <BoxLoader className="h-64 w-full my-4" />
            <BoxLoader className="h-64 w-full my-4" />
        </div>
    )
}

export default ProductLoading