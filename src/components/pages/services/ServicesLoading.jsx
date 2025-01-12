import BoxLoader from '@/components/base/loaders/BoxLoader';
import React from 'react';

const ServicesLoading = ({ length = 4 }) => {
    return (
        <>
            {Array.from({ length }).map((_, index) => (
                <BoxLoader key={index} width="item" variant="item" />
            ))}
        </>
    );
};

export default ServicesLoading;
