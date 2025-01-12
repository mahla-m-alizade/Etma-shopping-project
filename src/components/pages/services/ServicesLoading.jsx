import BoxLoader from '@/components/base/loaders/BoxLoader';

const ServicesLoading = ({ length }) => {
    return (
        [...Array(length)].map((_, index) => (
            <div className="relative group gap-x-3  w-full h-full flex flex-col rounded-xl " key={index}>
                <div className="h-full flex flex-col justify-center">
                    <BoxLoader width="list" variant="list" key={index} />
                </div>
            </div>
        ))
    );

    // return (
    //     [...Array(length)].map((_, index) => (
    //         <BoxLoader width="list" variant="list" key={index} />
    //     ))
    // )
};

export default ServicesLoading;
