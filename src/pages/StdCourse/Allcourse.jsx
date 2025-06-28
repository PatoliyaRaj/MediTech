
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui2/card";
import InsideLayout from "../../shared/insideLayout";
import { ArrowUpRight } from "lucide-react";

export default function Allcourse() {
  return (
    <InsideLayout>
      <div className="relative overflow-hidden w-full py-4 mb-6 px-4 sm:px-6 md:px-8">
        <h1 className="flex flex-col items-center justify-center w-full font-extrabold text-2xl sm:text-3xl md:text-4xl text-gray-800 dark:text-gray-100 relative z-10 text-center">
          <span className="relative pb-3">
            My Courses
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-24 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></span>
          </span>
        </h1>

        <div className="hidden dark:block">
          <div className="absolute -top-12 -left-12 w-36 h-36 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-gradient-to-br from-pink-600/20 via-purple-600/20 to-indigo-600/20 rounded-full blur-3xl animate-float [animation-delay:2000ms]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/5 via-purple-900/5 to-pink-900/5 backdrop-blur-sm rounded-xl"></div>
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm rounded-xl"></div>
        </div>
      </div>
      {/* Course Cards Container with improved layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 mt-6 px-4 max-w-7xl mx-auto">
        {/* BDS Card */}
        <div className="animate-fade-in-up [animation-delay:100ms]">
          <Card className="h-full overflow-hidden relative bg-gradient-to-br from-white to-indigo-50 dark:from-gray-900 dark:to-indigo-950 border-0 shadow-md transition-all duration-500 hover:shadow-xl hover:shadow-indigo-200/50 dark:hover:shadow-indigo-900/50 hover:-translate-y-2 group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-indigo-600 transform origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
            <CardHeader className="relative z-10">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl sm:text-2xl font-bold text-black-700 dark:text-indigo-500 group-hover:text-indigo-800 dark:group-hover:text-indigo-300 transition-colors duration-300">BDS</CardTitle>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 animate-pulse-hover">Dental</span>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 pb-14">
              <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 text-sm sm:text-base">
                BDS stands for Bachelor of Dental Surgery, an undergraduate degree program 
                in the field of dental science and surgery.
              </p>
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <span className="text-xs text-indigo-600 dark:text-indigo-400 opacity-0 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">Learn more</span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center transition-all duration-500 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800 group-hover:rotate-12 group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 dark:text-indigo-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-90 " />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 bg-indigo-200/20 dark:bg-indigo-800/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </CardContent>
          </Card>
        </div>

        {/* BAMS Card */}
        <div className="animate-fade-in-up [animation-delay:200ms]">
          <Card className="h-full overflow-hidden relative bg-gradient-to-br from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-950 border-0 shadow-md transition-all duration-500 hover:shadow-xl hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50 hover:-translate-y-2 group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 transform origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
            <CardHeader className="relative z-10">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors duration-300">BAMS</CardTitle>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 animate-pulse-hover">Ayurvedic</span>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 pb-14">
              <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 text-sm sm:text-base">
                BAMS stands for Bachelor of Ayurvedic Medicine and Surgery, an 
                undergraduate degree program in the field of ayurvedic medicine.
              </p>
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 opacity-0 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">Learn more</span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center transition-all duration-500 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800 group-hover:rotate-12 group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-90" />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 bg-emerald-200/20 dark:bg-emerald-800/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </CardContent>
          </Card>
        </div>

        {/* BHMS Card */}
        <div className="animate-fade-in-up [animation-delay:300ms]">
          <Card className="h-full overflow-hidden relative bg-gradient-to-br from-white to-amber-50 dark:from-gray-900 dark:to-amber-950 border-0 shadow-md transition-all duration-500 hover:shadow-xl hover:shadow-amber-200/50 dark:hover:shadow-amber-900/50 hover:-translate-y-2 group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
            <CardHeader className="relative z-10">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl sm:text-2xl font-bold text-amber-700 dark:text-amber-400 group-hover:text-amber-800 dark:group-hover:text-amber-300 transition-colors duration-300">BHMS</CardTitle>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 animate-pulse-hover">Homoeopathic</span>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 pb-14">
              <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300 text-sm sm:text-base">
                BHMS stands for Bachelor of Homoeopathic Medicine and Surgery, an
                undergraduate degree program in the field of homoeopathy.
              </p>
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <span className="text-xs text-amber-600 dark:text-amber-400 opacity-0 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">Learn more</span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center transition-all duration-500 group-hover:bg-amber-200 dark:group-hover:bg-amber-800 group-hover:rotate-12 group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-90" />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 bg-amber-200/20 dark:bg-amber-800/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Animated Footer Element */}
      <div className="w-full flex justify-center mt-12 mb-6 px-4">
        <div className="relative group cursor-pointer">
          <div className="px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-gray-700 dark:text-gray-200 font-medium flex items-center gap-2 transition-all duration-300 group-hover:shadow-md">
            <span className="text-sm">Explore more courses</span>
            <ArrowUpRight className="w-4 h-4 transform rotate-45 transition-transform duration-300 group-hover:translate-x-3 " />
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-300 -z-10"></div>
        </div>
      </div>
    </InsideLayout>
  );
}

