import React, { useState, useEffect } from "react";
import { Calendar } from "lucide-react";

function Timer({ time }) {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [timeLeft, setTimeLeft] = useState(time);
  const [isCountdownFinished, setIsCountdownFinished] = useState(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setCurrentTime(`${h}:${m}:${s}`);

      const d = String(now.getDate()).padStart(2, "0");
      const mo = String(now.getMonth() + 1).padStart(2, "0");
      const y = now.getFullYear();
      setCurrentDate(`${d}/${mo}/${y}`);
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsCountdownFinished(true);
      return;
    }
    const countdown = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(countdown);
  }, [timeLeft]);

  const hours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-3 sm:p-6 font-[Segoe UI] animate-fade-in-down">
      <div className="bg-gradient-to-br flex flex-col lg:flex-row justify-between items-center w-full from-blue-50 to-white dark:from-sky-800 dark:to-sky-950 rounded-xl p-4 sm:p-6 lg:p-8 shadow-[0_0_25px_rgba(14,165,233,0.2)] text-slate-700 dark:text-sky-100 transition-all duration-500 ease-in-out hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(14,165,233,0.3)] animate-pop-in backdrop-blur-3xl">
        <div
          className={`bg-gradient-to-br from-blue-100 to-white dark:from-sky-700 dark:to-sky-900 rounded-xl p-4 sm:p-6 shadow-[0_0_15px_rgba(14,165,233,0.2)] text-slate-700 dark:text-sky-100 text-center transition-all duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(14,165,233,0.3)] w-full lg:w-3/5 mb-6 lg:mb-0 ${isCountdownFinished ? "from-teal-100 to-blue-100 dark:from-sky-600 dark:to-sky-800" : ""}`}
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 flex items-center justify-center animate-bounce-slow">
            <span className="mr-2 text-sky-500">⏳</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-sky-500 dark:from-sky-300 dark:to-blue-200">Study Time Remaining</span>
          </h2>
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-mono font-bold my-2 sm:my-4 animate-pulse py-2 sm:py-4 px-1 sm:px-2 rounded-lg bg-white/70 dark:bg-sky-950/40 backdrop-blur-sm">
            <span className="inline-block w-12 sm:w-16 md:w-20 text-center mx-1 py-1 sm:py-2 px-1 bg-blue-100 dark:bg-sky-600 rounded-md shadow-inner text-blue-700 dark:text-sky-100">{hours}</span>
            <span className="text-blue-500 dark:text-sky-400 animate-pulse">:</span>
            <span className="inline-block w-12 sm:w-16 md:w-20 text-center mx-1 py-1 sm:py-2 px-1 bg-blue-100 dark:bg-sky-600 rounded-md shadow-inner text-blue-700 dark:text-sky-100">{minutes}</span>
            <span className="text-blue-500 dark:text-sky-400 animate-pulse">:</span>
            <span className="inline-block w-12 sm:w-16 md:w-20 text-center mx-1 py-1 sm:py-2 px-1 bg-blue-100 dark:bg-sky-600 rounded-md shadow-inner text-blue-700 dark:text-sky-100">{seconds}</span>
          </div>
          {isCountdownFinished && (
            <p className="text-base sm:text-lg md:text-xl font-semibold flex items-center justify-center animate-bounce mt-2 sm:mt-4 py-1 sm:py-2 px-3 sm:px-4 bg-blue-100 dark:bg-sky-700/50 text-blue-700 dark:text-sky-100 rounded-full">
              <span className="mr-2 hidden sm:inline"><Calendar size={16} /></span>
              Study Session Complete!
              <span className="ml-2">❄️</span>
            </p>
          )}
        </div>
        
        <div className="flex flex-row lg:flex-col justify-center items-center lg:items-stretch space-x-4 sm:space-x-6 lg:space-x-0 lg:space-y-6 w-full lg:w-2/5 lg:pl-6">
          <div className="flex-1 animate-fade-in-up backdrop-blur-xl bg-gradient-to-r from-blue-100/50 to-white/70 dark:from-sky-800/40 dark:to-sky-900/30 rounded-lg p-3 sm:p-4 hover:bg-blue-100/60 dark:hover:bg-sky-700/30 transition-all duration-300 ease-in-out shadow-md">
            <p className="opacity-70 text-xs sm:text-sm font-medium uppercase tracking-wider mb-1 text-blue-600 dark:text-sky-300">❄️ Current Date</p>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-blue-600 dark:from-sky-200 dark:to-sky-400">{currentDate}</h2>
          </div>
          <div className="flex-1 animate-fade-in-up backdrop-blur-xl bg-gradient-to-r from-blue-100/50 to-white/70 dark:from-sky-800/40 dark:to-sky-900/30 rounded-lg p-3 sm:p-4 hover:bg-blue-100/60 dark:hover:bg-sky-700/30 transition-all duration-300 ease-in-out shadow-md">
            <p className="opacity-70 text-xs sm:text-sm font-medium uppercase tracking-wider mb-1 text-blue-600 dark:text-sky-300">❄️ Current Time</p>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-blue-600 dark:from-sky-200 dark:to-sky-400">{currentTime}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timer;