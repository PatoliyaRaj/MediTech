// import React from "react";
// import InsideLayout from "../../../shared/insideLayout";
// import { Accordion } from "../../../components/ui2/Accordian";
// import { Data } from "../../../lib/temp";
// import { motion } from "framer-motion";

// function VideoLectures() {
//   // Animation variants for staggered animations
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         type: "spring",
//         stiffness: 100,
//         damping: 12,
//       },
//     },
//   };

//   return (
//     <InsideLayout>
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="main w-full rounded-xl flex flex-col gap-6 xl:gap-8 h-auto mt-6 md:mt-8 px-4 sm:px-6 md:px-8"
//       >
//         <div className="title-section relative mb-2">
//           <div className="relative flex flex-col items-center mb-10">
//             <motion.h1
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.7 }}
//               className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
//             >
//               Video Lectures
//             </motion.h1>
//             <motion.div
//               initial={{ width: 0 }}
//               animate={{ width: "100px" }}
//               transition={{ delay: 0.3, duration: 0.8 }}
//               className="mt-2 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"
//             />
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.5, duration: 0.7 }}
//               className="mt-4 text-center text-gray-600 max-w-2xl mx-auto px-4"
//             >
//               Access our comprehensive collection of educational video lectures
//               organized by course and chapter for optimal learning experience.
//             </motion.p>
//           </div>
//         </div>
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="coursenames w-full flex flex-col gap-4 md:gap-6 rounded-xl"
//         >
//           {Data().map((Data, courseCode) => (
//             <motion.div
//               key={courseCode}
//               variants={itemVariants}
//               className="course-item"
//             >
//               <Accordion
//                 title={Data.courseTitle}
//                 className="shadow-sm hover:shadow-md mb-[10px] transition-all duration-300 border-l-4 border-l-primary/70"
//               >
//                 {Data.chapters.map((chapter, chapterCode) => (
//                   <Accordion
//                     key={chapterCode}
//                     title={chapter.chapterTitle}
//                     className="ml-4 md:ml-6 mb-[20px] bg-muted/50 hover:bg-muted/70 transition-all duration-300 my-4 border-l-2 border-l-secondary/50"
//                   >
//                     <div className="videos grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-4 md:p-6">
//                       {chapter.videos.map((video, videoIndex) => (
//                         <div
//                           key={videoIndex}
//                           className="video-item group overflow-hidden rounded-xl hover:-translate-y-1 transition-all duration-300"
//                         >
//                           <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300 border border-border/40">
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
//                             <iframe
//                               width="100%"
//                               height="180"
//                               src={video.url}
//                               title={video.title}
//                               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                               allowFullScreen
//                               className="w-full aspect-video rounded-xl transform group-hover:scale-[1.03] transition-transform duration-300"
//                             />
//                           </div>
//                           <h3 className="mt-3 font-medium text-foreground text-sm md:text-base px-1 line-clamp-2 group-hover:text-primary transition-colors duration-300">
//                             {video.title}
//                           </h3>
//                         </div>
//                       ))}
//                     </div>
//                   </Accordion>
//                 ))}
//               </Accordion>
//             </motion.div>
//           ))}
//         </motion.div>
//       </motion.div>
//       <div className="w-full h-[40vh]"></div>
//     </InsideLayout>
//   );
// }

// export default VideoLectures;

import React from "react";
import InsideLayout from "../../../shared/insideLayout";
import { Accordion } from "../../../components/ui2/Accordian";
import { Data } from "../../../lib/temp";
import { motion } from "framer-motion";
import { VideoCard } from "./Videocard";

function VideoLectures() {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <InsideLayout>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="main w-full rounded-xl flex flex-col gap-6 xl:gap-8 h-auto mt-6 md:mt-8 px-4 sm:px-6 md:px-8"
      >
        <div className="title-section relative mb-2">
          <div className="relative flex flex-col items-center mb-10">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
            >
              Video Lectures
            </motion.h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-2 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-4 text-center text-gray-600 max-w-2xl mx-auto px-4"
            >
              Access our comprehensive collection of educational video lectures
              organized by course and chapter for optimal learning experience.
            </motion.p>
          </div>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="coursenames w-full flex flex-col gap-4 md:gap-6 rounded-xl"
        >
          {Data().map((Data, courseCode) => (
            <motion.div
              key={courseCode}
              variants={itemVariants}
              className="course-item"
            >
              <Accordion
                title={Data.courseTitle}
                className="shadow-sm hover:shadow-md mb-[10px] transition-all duration-300 border-l-4 border-l-primary/70"
              >
                {Data.chapters.map((chapter, chapterCode) => (
                  <Accordion
                    key={chapterCode}
                    title={chapter.chapterTitle}
                    className="ml-4 md:ml-6 mb-[20px] bg-muted/50 hover:bg-muted/70 transition-all duration-300 my-4 border-l-2 border-l-secondary/50"
                  >
                    <div className="videos grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-4 md:p-6">
                      {chapter.videos.map((video, videoIndex) => (
                        <div
                          key={videoIndex}
                          className="video-item group overflow-hidden rounded-xl hover:-translate-y-1 transition-all duration-300"
                        >

                          <VideoCard url={video.url} title={video.title} />
                          <h3 className="mt-3 font-medium text-foreground text-sm md:text-base px-1 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                            {video.title}
                          </h3>
                        </div>
                      ))}

                      {/* {chapter.videos.map((video, videoIndex) => (
                        <div
                          key={videoIndex}
                          className="video-item group bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                        >
                          <VideoCard url={video.url} title={video.title} />
                          <div className="p-3">
                            <h3 className="mt-2 font-semibold text-gray-800 dark:text-gray-100 text-sm md:text-base px-1 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                              {video.title}
                            </h3>
                          </div>
                        </div>
                      ))} */}
                    </div>
                  </Accordion>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      <div className="w-full h-[40vh]"></div>
    </InsideLayout>
  );
}

export default VideoLectures;

