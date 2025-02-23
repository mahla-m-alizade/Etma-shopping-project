'use client'

import { Transition } from '@headlessui/react'
import { useEffect, useState } from 'react'

export default function Notification({ message, isSuccess }) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        if (message) {
            setShow(true)
            const timer = setTimeout(() => {
                setShow(false)
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [message, isSuccess])

    return (
        <>
            <div
                aria-live="assertive"
                className="pointer-events-none fixed inset-0 top-20 flex items-end px-4 py-6 sm:items-start sm:p-6 z-50"
            >
                <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
                    <Transition
                        show={show}
                        enter="transition ease-out duration-300 transform"
                        enterFrom="opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-2"
                        enterTo="opacity-100 translate-y-0 sm:translate-x-0"
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-2"
                    >
                        <div className={`pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 ${isSuccess ? 'bg-green-400' : 'bg-red-400'}`}>
                            <div className="p-4">
                                <div className="flex items-center">
                                    <div className="flex w-0 flex-1 justify-between">
                                        <p className="w-0 flex-1 text-sm font-medium text-white">{message}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Transition>
                </div>
            </div>
        </>
    )
}
