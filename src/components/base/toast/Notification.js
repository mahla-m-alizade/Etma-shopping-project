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
            }, 30000)
            return () => clearTimeout(timer)
        }
    }, [message, isSuccess])

    return (
        <>
            <div dir="rtl" aria-live="assertive" className="pointer-events-none fixed inset-0 right-4 top-24 flex items-start px-4 py-6 sm:items-start sm:p-6 z-50">
                <div className="flex w-full flex-col items-end space-y-4 sm:items-end">
                    <div className={`pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 ${isSuccess ? 'bg-green-400' : 'bg-red-400'}`}>
                        <div className="p-4">
                            <div className="flex items-center">
                                <div className="flex w-0 flex-1 justify-between">
                                    <p className="w-0 flex-1 text-sm font-medium text-white text-right">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
