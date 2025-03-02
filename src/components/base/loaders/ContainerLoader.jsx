import BoxLoader from "./BoxLoader";


const ContainerLoader = () => {
    return (
        <div className="text-black flex flex-col h-full">
            <div className="flex items-center justify-between">
                <BoxLoader className="w-60 h-10" />
                <BoxLoader className="w-56 h-10" />
            </div>
            <BoxLoader className="w-full h-full p-6 mt-6 flex-1 rounded-lg" />
        </div>
    )
}

export default ContainerLoader;