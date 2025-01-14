


const BoxLoader = ({ width = "default", variant = "default" }) => {
    const heights = {
        full: "h-full",
        item: 'h-72',
        list: 'h-32',
        text: 'h-6',
        imgList: 'h-52',
        default: 'h-14'
    };

    const widths = {
        item: 'w-full',
        list: 'w-52',
        text: 'w-32',
        smTitle: 'w-24',
        xsTitle: 'w-12',
        default: ''
    };

    return (
        <div
            className={`animate-pulse bg-gray-200 rounded ${widths[width]} ${heights[variant]}`}
        ></div>
    );
};

export default BoxLoader;