import BoxLoader from '@/components/base/loaders/BoxLoader';

const GroupSliderLoading = ({ length }) => {
    return [...Array(length)].map((_, index) => (
        <div
            className="relative group gap-x-3  w-full h-full flex flex-col rounded-xl "
            key={index}
        >
            <div className="h-full flex flex-col justify-center items-center align-middle">
                <BoxLoader className="w-11/12 h-[344px] my-8" key={index} />
            </div>
        </div>
    ));
};

export default GroupSliderLoading;
