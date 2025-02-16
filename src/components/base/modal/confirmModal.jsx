import Modal from "./Modal"
import { useRouter } from "next/navigation";



export const ConfirmModal = ({ open, setOpen }) => {

    const router = useRouter();



    return (
        <Modal
            title='تایید پرداخت سفارش'
            open={open}
            setOpen={setOpen}
        >
            <div className="w-full ">
                <div className="w-full flex  justify-center">
                    <p className="text-base  font-bold  text-gray-700">
                        {` از تکمیل سفارش خود مطمئن هستید ؟  `}
                    </p>
                </div>
                <div className="w-full flex  justify-center  mt-5 text-left sm:ml-10 sm:mt-10 sm:flex sm:pl-4 gap-4">
                    <button
                        onClick={() => router.push("/checkout/stepTwo")}
                        type="button"
                        className="inline-flex w-full justify-center rounded-md bg-green-500 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-200 hover:text-green-500 sm:w-2/12 px-4"
                    >
                        بله
                    </button>
                    <button
                        type="button"
                        data-autofocus
                        onClick={() => setOpen(false)}
                        className="mt-3 inline-flex w-full justify-center rounded-md bg-red-500 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-gray-300  hover:bg-red-200 hover:text-red-500 sm:ml-3 sm:mt-0 sm:w-2/12 px-4"
                    >
                        خیر
                    </button>
                </div>
            </div>

        </Modal>
    )

}