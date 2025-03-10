"use client"
import { useRouter } from "next/navigation";


export default function Inaccessibility() {

    const router = useRouter()

    const handleRouter = () => {
        router.push('/')
    }


    return (
        <div className="h-full flex flex-col justify-center items-center gap-y-4">
            <h2> شما به این صفحه دسترسی ندارید</h2>
            <div className="">
                <button
                    key="add-product"
                    className="bg-primary text-white px-3 py-2 shadow-lg"
                    onClick={handleRouter}
                >
                    فروشگاه
                </button>
            </div>
        </div>
    )
}
