
import React from 'react'
import { useState } from 'react'


function Prectisetoggleform() {
    const [isOpen, setIsOpen] = useState(false);
    return (

        <React.Fragment>
            <button onClick={() => setIsOpen(!isOpen)} className={` ${isOpen ? 'hide' : 'show'}`} >click me</button>

            {isOpen && (<div className="w-[99%] h-full  bg-transparent opacity-60 ">
                <div className='m-auto align-middle bg-white/30 '>
                    <div className='w-[40%] h-[50%] bg-white/90 rounded-lg shadow-lg p-6 flex flex-col justify-center items-center '>
                        <form >
                            <h2 className='text-2xl font-bold mb-4'>Enroll in Course</h2>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Machine Learning</label>
                                <input
                                    type="checkbox"
                                    required="true"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Artificial Intelligence</label>
                                <input
                                    type="checkbox"
                                    required="true"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <button
                                type="submit"
                                className={`w-full px-4 py-2 text-white font-semibold rounded-md bg-blue-600 hover:bg-blue-700`}
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>)}
        </React.Fragment>

    )
}

export default Prectisetoggleform