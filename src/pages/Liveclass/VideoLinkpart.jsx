
import { Separator } from "../../components/ui2/Separator";
import React from "react";
import { motion } from "framer-motion";

export function VideoLinkparts() {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const hoverVariants = {
    hover: {
      scale: 1.03,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      y: -8,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  const pulseVariants = {
    initial: { scale: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };

  const logoVariants = {
    initial: { rotate: 0 },
    hover: { 
      rotate: 360,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  return (
    <motion.div
      className="flex flex-wrap gap-8 justify-start items-stretch w-full pt-6 lg:pt-10 px-4 md:px-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div
        className="w-full flex flex-col md:flex-row items-start md:items-center 
                  bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900
                  text-gray-800 dark:text-white 
                  rounded-2xl p-6 md:p-8
                  border border-gray-100 dark:border-gray-700
                  shadow-lg hover:shadow-2xl
                  transition-all duration-300 ease-in-out
                  gap-6 md:gap-8"
        variants={itemVariants}
        whileHover="hover"
        variants2={hoverVariants}
      >
        <motion.div 
          className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 
                    text-white rounded-full w-16 h-16 md:w-20 md:h-20
                    shadow-md"
          whileHover="hover"
          variants={logoVariants}
        >
          <span className="text-2xl font-bold">GH</span>
        </motion.div>

        <Separator orientation="vertical" className="hidden md:block h-24" />

        <div className="flex flex-col gap-4 md:px-6 flex-1">
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 
                      dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            General Health & Wellness
          </motion.h2>
          
          <motion.h3 
            className="text-lg font-semibold text-gray-700 dark:text-gray-300"
            variants={itemVariants}
          >
            Dr. John Doe
          </motion.h3>
          
          <motion.p 
            className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed"
            variants={itemVariants}
          >
            Stay ahead in your medical journey with our Live Medical Lectures,
            designed to bring the classroom to your screen with expert insights.
          </motion.p>
        </div>

        <Separator orientation="vertical" className="hidden md:block h-24" />

        <div className="w-full md:w-auto pt-2 self-center md:self-center">
          <motion.a
            href="https://meet.google.com/wmr-otqe-xxi"
            target="_blank"
            rel="noopener noreferrer"
            initial="initial"
            animate="pulse"
            variants={pulseVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.97 }}
          >
            <button
              className="w-full md:w-auto px-8 py-3
                       bg-gradient-to-r from-blue-500 to-purple-600
                       hover:from-blue-600 hover:to-purple-700
                       text-white font-medium md:font-semibold rounded-lg
                       shadow-md hover:shadow-lg
                       transition-all duration-300
                       focus:outline-none focus:ring-2
                       focus:ring-offset-2
                       focus:ring-blue-500"
            >
              Join Session
            </button>
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className="w-full flex flex-col md:flex-row items-start md:items-center 
                  bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900
                  text-gray-800 dark:text-white 
                  rounded-2xl p-6 md:p-8
                  border border-gray-100 dark:border-gray-700
                  shadow-lg hover:shadow-2xl
                  transition-all duration-300 ease-in-out
                  gap-6 md:gap-8"
        variants={itemVariants}
        whileHover="hover"
        variants2={hoverVariants}
      >
        {/* Logo Section */}
        <motion.div 
          className="flex items-center justify-center bg-gradient-to-r from-green-500 to-teal-600 
                    text-white rounded-full w-16 h-16 md:w-20 md:h-20
                    shadow-md"
          whileHover="hover"
          variants={logoVariants}
        >
          <span className="text-2xl font-bold">ML</span>
        </motion.div>

        <Separator orientation="vertical" className="hidden md:block h-24" />

        <div className="flex flex-col gap-4 md:px-6 flex-1">
          <motion.h2 
            className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 
                      dark:from-green-400 dark:to-teal-400 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            Medical Lecture Series
          </motion.h2>
          
          <motion.p 
            className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed"
            variants={itemVariants}
          >
            Stay ahead in your medical journey with our Live Medical Lectures,
            designed to bring the classroom to your screen with cutting-edge research and practical insights.
          </motion.p>
        </div>

        <Separator orientation="vertical" className="hidden md:block h-24" />

        <div className="w-full md:w-auto pt-2 self-center md:self-center">
          <motion.a
            href="https://meet.google.com/wmr-otqe-xxi"
            target="_blank"
            rel="noopener noreferrer"
            initial="initial"
            animate="pulse"
            variants={pulseVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.97 }}
          >
            <button
              className="w-full md:w-auto px-8 py-3
                       bg-gradient-to-r from-green-500 to-teal-600
                       hover:from-green-600 hover:to-teal-700
                       text-white font-medium md:font-semibold rounded-lg
                       shadow-md hover:shadow-lg
                       transition-all duration-300
                       focus:outline-none focus:ring-2
                       focus:ring-offset-2
                       focus:ring-green-500"
            >
              Join Session
            </button>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}