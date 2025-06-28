import React from "react";
import { Stddetails } from "./Stddetails";
import InsideLayout from "../../shared/insideLayout";
import { VideoLinkparts } from './VideoLinkpart';
import { Poster } from "./Poster";
import Timer from "./Timer";
import { Separator } from "../../components/ui2/Separator";

function Liveclass() {
  return (
    <InsideLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Timer Section */}
        <section className="mb-8 animate-fade-in-down">
          <h2 className="sr-only">Session Timer</h2>
          <Timer time={3600} />
        </section>

        <Separator 
          orientation="horizontal" 
          className="my-6 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-600 h-0.5"
        />

        {/* Student Details Section */}
        <section className="mb-8 animate-fade-in">
          <h2 className="sr-only">Student Information</h2>
          <Stddetails
            ProgramName="Bachelor of Medicine and Bachelor of Surgery (MBBS)"
            Department="Department of Medical Sciences"
          />
        </section>

        {/* Course Material Section */}
        <section className="mb-10 animate-fade-in-up">
          <h2 className="sr-only">Course Material</h2>
          <Poster />
        </section>

        {/* Video Links Section */}
        <section className="mb-8 animate-fade-in-up delay-100">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center sm:text-left">
            Live Session Links
          </h2>
          <VideoLinkparts />
        </section>
      </div>
    </InsideLayout>
  );
}

export default Liveclass;
