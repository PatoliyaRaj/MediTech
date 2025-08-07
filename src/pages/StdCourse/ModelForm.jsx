import React, { useState } from 'react'


function ModelForm() {
    const [isChecked , setIsChecked] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isClosed, setIsClosed] = useState(false);


    const handelSubmit = (e) =>{
        e.preventDefault();
        if(isChecked){
            alert("Form submitted successfully!");
        } else {
            alert("Please agree to the terms and conditions.");
        }
    }

  return (
    <React.Fragment>
        <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setIsOpen(false)}>X</div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Enroll in Course</h2>
            <form onSubmit={handelSubmit}>
                <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Machine Learning</label>
                <input
                    type="checkbox"
                    required="true"
                    // className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>
                <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Artificial Intelligence</label>
                <input
                    type="checkbox"
                    required="true"
                    // className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>
                <div className="mb-4">
                <label className="flex items-center">
                    <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                    className="mr-2"
                    />
                    I agree to the terms and conditions
                </label>
                </div>
                <button
                type="submit"
                className={`w-full px-4 py-2 text-white font-semibold rounded-md ${isChecked ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
                disabled={!isChecked}
                >
                Submit
                </button>
            </form>
            </div>
        </div>

    </React.Fragment>
  )
}

export default ModelForm