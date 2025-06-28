
import React, { useEffect, useRef } from "react";
import { FaCertificate, FaSpinner, FaCheckCircle, FaCalendarAlt, FaTasks, FaStar } from "react-icons/fa";

function AchievementSummary() {
  
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  // Mock animation library (since GSAP isn't available)
  useEffect(() => {
    const cards = cardsRef.current;
    
    // Animate cards on mount
    cards.forEach((card, index) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
          card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });

    const icons = document.querySelectorAll('.floating-icon');
    icons.forEach((icon, index) => {
      setTimeout(() => {
        icon.style.animation = `float 3s ease-in-out infinite`;
        icon.style.animationDelay = `${index * 0.2}s`;
      }, 500);
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };



  const achievements = [
    {
      icon: FaCertificate,
      title: "Total Certificates",
      value: "12",
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20",
      iconColor: "text-pink-500",
      trend: "+2 this month"
    },
    {
      icon: FaSpinner,
      title: "In Progress",
      value: "3",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
      iconColor: "text-amber-500",
      trend: "Active learning",
      spinning: true
    },
    {
      icon: FaCheckCircle,
      title: "Completed",
      value: "9",
      color: "from-emerald-500 to-green-500",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20",
      iconColor: "text-emerald-500",
      trend: "75% success rate"
    },
    {
      icon: FaStar,
      title: "Points Earned",
      value: "2,450",
      color: "from-violet-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20",
      iconColor: "text-violet-500",
      trend: "+150 this week"
    }
  ];

  const activities = [
    {
      icon: FaCalendarAlt,
      title: "Events Participated",
      value: "5",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
      iconColor: "text-blue-500",
      trend: "Last: Tech Summit 2024"
    },
    {
      icon: FaTasks,
      title: "Quizzes Attempted",
      value: "8",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
      iconColor: "text-indigo-500",
      trend: "85% average score"
    }
  ];

  return (
    <div className="rounded  shadow-lg">
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 5px rgba(168, 85, 247, 0.4); }
          50% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.6); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .floating-icon {
          animation: float 3s ease-in-out infinite;
        }
        
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .dark .hover-lift:hover {
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        
        .number-counter {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .dark .number-counter {
          background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
        <div className="container mx-auto px-4 py-6 sm:py-8 lg:py-12" ref={containerRef}>
          
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
            <div className="text-center sm:text-left mb-4 sm:mb-0">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                My Achievements
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                Track your learning journey and celebrate your progress
              </p>
            </div>
            
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {achievements.map((item, index) => (
              <div
                key={index}
                ref={addToRefs}
                className={`relative overflow-hidden rounded-2xl ${item.bgColor} backdrop-blur-sm border border-white/20 dark:border-gray-700/30 hover-lift hover:border-white/40 dark:hover:border-gray-600/50 group`}
              >
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm ${item.spinning ? 'pulse-glow' : ''}`}>
                      <item.icon className={`${item.iconColor} text-2xl sm:text-3xl floating-icon ${item.spinning ? 'animate-spin' : ''}`} />
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl sm:text-3xl lg:text-4xl font-bold number-counter mb-1`}>
                        {item.value}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        {item.trend}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200 mb-2">
                    {item.title}
                  </h3>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`} 
                         style={{width: `${Math.min(parseInt(item.value.replace(',', '')) / 30, 100)}%`}}>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Activity Summary Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {activities.map((item, index) => (
              <div
                key={index}
                ref={addToRefs}
                className={`relative overflow-hidden rounded-2xl ${item.bgColor} backdrop-blur-sm border border-white/20 dark:border-gray-700/30 hover-lift hover:border-white/40 dark:hover:border-gray-600/50 group`}
              >
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative p-4 sm:p-6">
                  <div className="flex items-center space-x-4 sm:space-x-6">
                    <div className="p-4 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                      <item.icon className={`${item.iconColor} text-3xl sm:text-4xl floating-icon`} />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
                        {item.title}
                      </h3>
                      <div className={`text-3xl sm:text-4xl font-bold number-counter mb-2`}>
                        {item.value}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
                        {item.trend}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`} 
                         style={{width: `${parseInt(item.value) * 10}%`}}>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Stats */}
          <div className="mt-8 sm:mt-12 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-white/20 dark:border-gray-700/30">
              <FaStar className="text-yellow-500 text-sm" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Keep up the great work! You're in the top 10% of learners.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AchievementSummary;