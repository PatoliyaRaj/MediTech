
import React from 'react';
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from '../../../components/ui2/card';
import { TimerIcon ,BookCheckIcon ,PenBoxIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Separator } from '../../../components/ui2/Separator';

export function LArningsatus({ className = "" }) {
  return (
<div className={`w-full flex justify-center flex-wrap  md:flex-wrap sm:flex-row sm:flex-wrap lg:flex-wrap xl:flex-nowrap xxl:flex-nowrap gap-6 ${className}`}>

      <Card className="flex min-w-[250px] hover:shadow-lg transition-shadow duration-300 ease-in-out">
        
        <CardContent className="flex items-center gap-5 p-5 w-full">
          <div className="flex-shrink-0 bg-red-100 dark:bg-indigo-950 p-3 rounded-full">
            <TimerIcon className="w-6 h-6 text-[#740643] dark:text-indigo-400" />
          </div>
<Separator orientation='vertical' />         
          <div className="flex flex-col">
            <CardTitle className="text-base sm:text-lg font-semibold text-[#740643] dark:text-indigo-300">
              Learning Hours
            </CardTitle>
            <CardDescription className="text-sm text-gray-500 dark:text-gray-300">
              Tracked study time
            </CardDescription>
            <p className="text-md font-bold mt-1 text-gray-700 dark:text-gray-200">
              12h 45m
            </p>
          </div>
        </CardContent>
      </Card>
     
    
      <Card className="flex min-w-[250px] hover:shadow-lg transition-shadow duration-300 ease-in-out">
        <CardContent className="flex items-center gap-5 p-5 w-full">
          <div className="flex-shrink-0 bg-green-100 dark:bg-green-950 p-3 rounded-full">
            <BookCheckIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>

          <Separator orientation='vertical' />         
          <div className="flex flex-col">
            <CardTitle className="text-base sm:text-lg font-semibold text-green-700 dark:text-green-300">
              Assetment Status
            </CardTitle>
            <CardDescription className="text-sm text-gray-500 dark:text-gray-300">
              Assetment Status
            </CardDescription>
            <p className="text-md font-bold mt-1 text-gray-700 dark:text-gray-200">
              Completed  100%  
            </p>
          </div>
        </CardContent>
      </Card>
      <Card className="flex min-w-[250px] hover:shadow-lg transition-shadow duration-300 ease-in-out">
        <CardContent className="flex items-center gap-5 p-5 w-full">
          <div className="flex-shrink-0 bg-yellow-100 dark:bg-yellow-950 p-3 rounded-full">
            < PenBoxIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <Separator orientation='vertical' />         

          <div className="flex flex-col">
            <CardTitle className="text-base sm:text-lg font-semibold text-yellow-700 dark:text-white-300">
              Redirected course
            </CardTitle>
            <CardDescription className="text-sm text-gray-500 dark:text-gray-300">
              Redirected course
            </CardDescription>
            <p className="text-md font-bold mt-1 text-gray-700 dark:text-gray-200">
              04
            </p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}


