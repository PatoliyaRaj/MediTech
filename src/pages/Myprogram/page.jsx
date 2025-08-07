
import React from 'react'
import InsideLayout from '../../shared/insideLayout'
import Poster from './poster'
import ProgramList from './programList';
import { LucideBookOpen } from 'lucide-react';

function Myprogram() {
  return (
    <>
      <InsideLayout className="p-0">
        <div className='bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300'>
          <div className="relative">
            <Poster />
          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300">

            <div className="px-4 sm:px-6 pt-8 pb-6">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 dark:bg-blue-500 rounded-lg mb-4">
                    <LucideBookOpen className='text-white scale-150  animate-fade-in animate-duration-1000 animate-ease-in-out '  />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 transition-colors duration-300">
                    Course Syllabus
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
                    Comprehensive curriculum designed to build your expertise step by step
                  </p>
                </div>
              </div>
            </div>

            <ProgramList course_id={105} />
          </div>
        </div>
      </InsideLayout>
    </>
  );
}

export default Myprogram;