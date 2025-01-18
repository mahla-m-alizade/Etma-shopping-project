import BoxLoader from '@/components/base/loaders/BoxLoader'
import React from 'react'

const CategoryLoading = () => {
    return (
        <>
            <BoxLoader className="w-11/12 h-[344px] my-8 px-8" />
            <BoxLoader className="w-11/12 h-[344px] my-8 px-8" />
            <BoxLoader className="w-11/12 h-[344px] my-8 px-8" />
        </>
    )
}

export default CategoryLoading