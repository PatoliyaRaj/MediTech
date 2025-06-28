
import React from 'react';
import { Separator } from "../../../components/ui2/Separator";

export function Stddetails({ ProgramName, className = "", Department }) {
  return (
    <>
      <div
        className={`${className} w-full rounded-xl shadow-md hover:shadow-xl mt-4 transition-shadow duration-300 ease-in-out bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-4 sm:p-6 md:p-8`}
     >
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h1 className="text-lg sm:text-xl font-semibold">
            Program:{" "}
            <span className="text-gray-800 dark:text-blue-400 cursor-pointer">
              {ProgramName}
            </span>
          </h1>
          <h1 className="text-lg sm:text-xl font-semibold">
            Department:{" "}
            <span className="text-green-600 dark:text-green-400 cursor-pointer">
              {Department}
            </span>
          </h1>
        </div>



        <div className="mt-9 mb-6 flex flex-row justify-between">
          <h1 className="text-base sm:text-lg font-medium">
            Student Name:{" "}
            <span className="font-bold text-gray-600 hover:text-indigo-600 dark:text-indigo-400 cursor-pointer transition duration-300">
              RAJ RATIBHAI PATOLIYA
            </span>
          </h1>
          <h1 className="text-base sm:text-lg font-medium ">
            Student ID:{" "}
            <span className="font-bold text-gray-600 hover:text-indigo-600 dark:text-indigo-400 cursor-pointer transition duration-300">
              123456789
            </span>
          </h1>
        </div>
        <Separator orientation="horizontal" className="mb-6" />

      </div>
    </>
  );
}


