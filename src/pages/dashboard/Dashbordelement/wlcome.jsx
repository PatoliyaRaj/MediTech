import React from 'react'
import handsvg from '../../../shared/svgicons/waving-hand.svg';
export function Wlcome({ children, className = "" }) {
    return (
        <>
        <div className={`flex flex-col  sm:px-6 sm:py-6 md:px-8 md:py-8   ${className}`}>
            <div className={`flex items-center gap-4 animate-fade-in-down`}>
                <div  className="w-[52px] min-w-[52px] animate-bounce-slow">
                    <img src={handsvg} alt="waving hand" width={52} className="drop-shadow-sm" />
                </div>
                <div className='className="text-left '>
                    <h1 className='text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white'> Good to see you,{children}</h1>
                </div>
            </div>
            <div className='mt-3 sm:mt-4 ml-14 sm:ml-16 animate-fade-in-up'>
                <h1 className='text-sm sm:text-base font-medium text-gray-500 dark:text-gray-400 '><p>Let’s level up today with knowledge and care 💡🩺</p></h1>
            </div>
         </div>
        </>
    )
}

