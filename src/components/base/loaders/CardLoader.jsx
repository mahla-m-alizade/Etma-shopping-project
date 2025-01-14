import BoxLoader from "./BoxLoader";



const CardLoader = ({ length }) => {
    return (
        [...Array(length)].map((_, index) => (
            <div key={index} className="group  border-b border-r border-gray-200 my-8 p-2 py-6 relative flex flex-row sm:flex-col   hover:shadow-2xl">
                <BoxLoader width='item' variant='imgList' />
                <div className="mt-8 space-y-2">
                    <BoxLoader width='item' variant='text' />
                    <BoxLoader width='list' variant='text' />
                </div>
            </div>
        ))
    )
}

export default CardLoader;