
import React from 'react';
import { Separator } from "../../components/ui2/Separator";

export function Stddetails({ ProgramName, className = "", Department }) {
  return (
    <div
      className={`${className} w-full rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 text-gray-900 dark:text-white p-6 sm:p-8`}
    >
      <div className="w-full text-center mb-8 animate-fade-in-up">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 italic ">
          Personal Details
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 animate-fade-in-up delay-100">
        <div className="flex-1 transform transition-transform duration-300 hover:scale-[1.01]">
          <h3 className="text-lg sm:text-xl font-medium text-gray-500 dark:text-gray-400">
            Program:
          </h3>
          <p className="text-xl sm:text-2xl font-semibold text-indigo-600 dark:text-indigo-400 transition-colors duration-300 hover:text-indigo-800 dark:hover:text-indigo-300">
            {ProgramName}
          </p>
        </div>

        <Separator orientation="vertical" className="hidden sm:block h-12 mx-4" />

        <div className="flex-1 transform transition-transform duration-300 hover:scale-[1.01]">
          <h3 className="text-lg sm:text-xl font-medium text-gray-500 dark:text-gray-400">
            Department:
          </h3>
          <p className="text-xl sm:text-2xl font-semibold text-green-600 dark:text-green-400 transition-colors duration-300 hover:text-green-800 dark:hover:text-green-300">
            {Department}
          </p>
        </div>
      </div>

      <Separator 
        orientation="horizontal" 
        className="mb-6 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-600 h-0.5"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 animate-fade-in-up delay-200">
        <div className="space-y-4">
          <InfoItem label="Student Name" value="RAJ RATIBHAI PATOLIYA" />
          <InfoItem label="Student ID" value="123456789" />
          <InfoItem label="Phone" value="9635824599" />
        </div>

        <div className="space-y-4">
          <InfoItem label="DOB" value="24/08/2002" />
          <InfoItem label="Email" value="test248@gmail.com" />
          <InfoItem label="Gender" value="Male" />
        </div>

        <div className="space-y-4">
          <InfoItem label="City" value="Surat" />
          <InfoItem label="State" value="Gujarat" />
          <InfoItem
            label="Address"
            value="123, Doctor House, Ring Road, Surat, Gujarat"
            fullWidth
          />
        </div>
      </div>
    </div>
  );
}

const InfoItem = ({ label, value, fullWidth = false }) => (
  <div className={`${fullWidth ? 'md:col-span-2 lg:col-span-3' : ''} transform transition-all duration-300 hover:translate-x-1`}>
    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
      {label}:
    </h4>
    <p className="text-lg font-semibold text-gray-700 dark:text-gray-200 transition-colors duration-300   cursor-pointer transform transition-transform hover:scale-[1.01]">
      {value}
    </p>
  </div>
);
