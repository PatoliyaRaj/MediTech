import React from 'react'
import InsideLayout from './../../shared/insideLayout/index';
import ilus from '../../components/assets/imgs/ilstetorpng.png'
import { Button } from './../../components/ui2/Button';
import ModelForm from './ModelForm';

function Mycourses() {
    // const [isOpen, setIsOpen] = React.useState(false);

    return (
        <InsideLayout className="p-0">
            <div className="w-full min-h-[70vh] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-950 relative flex flex-col justify-center px-4 py-8 sm:py-12  rounded-xl">
                <div className="relative max-w-4xl mx-auto w-full  ">
                    <div className="text-center space-y-6 sm:space-y-8">
                        {/* Image container with responsive sizing */}
                        <div className="flex justify-center mb-6 sm:mb-8 filter drop-shadow-lg">
                            <div className="w-48 sm:w-56 md:w-64 lg:w-72 max-w-xs bg-transparent  backdrop-blur-xl rounded-lg drop-shadow-lg drop-shadow-red">
                                <img
                                    src={ilus}
                                    alt="Enrollment illustration"
                                    className="w-full h-auto object-contain drop-shadow-lg backdrop-blur-md bg-transparent  border-transparent border-blue-500"
                                />
                            </div>
                        </div>
                        <div className="pt-4 ">
                            <Button
                                variant="outline"
                                className="w-full sm:w-auto min-w-[200px]  text-sm sm:text-base border-2 border-blue-500/30 bg-blue-200/30 text-blue-500 hover:bg-blue-400/30 hover:text-blue-500 focus:ring-2 focus:ring-blue-200 active:bg-blue-700/30 transition-all duration-300 backdrop-blur-sm backdrop-brightness-110 rounded-md "
                                // onClick={() => setIsOpen(true)}
                            >
                                Enroll Now
                            </Button>

                            {/* <ModelForm 
                                
                            /> */}
                        </div>
                    </div>
                </div>
            </div>
        </InsideLayout>
    )
}

export default Mycourses