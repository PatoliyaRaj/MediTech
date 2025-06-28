import { useRef } from "react";
import { Award, Calendar, BarChart3, Eye, Download, Share2 } from "lucide-react";
import { gsap } from "gsap";

const CertificateCard = ({ certificate, onPreview, onDownload, onShare }) => {
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -15,
      scale: 1.03,
      rotateY: 5,
      boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      rotateY: 0,
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const getGradientClasses = (color) => {
    const gradientMap = {
      blue: "from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700",
      purple: "from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700",
      green: "from-green-500 to-green-600 dark:from-green-600 dark:to-green-700",
      yellow: "from-yellow-500 to-yellow-600 dark:from-yellow-600 dark:to-yellow-700",
    };
    return gradientMap[color] || gradientMap.blue;
  };

  const getBorderClasses = (color) => {
    const borderMap = {
      blue: "border-blue-200 dark:border-blue-700 hover:border-blue-300 dark:hover:border-blue-600",
      purple: "border-purple-200 dark:border-purple-700 hover:border-purple-300 dark:hover:border-purple-600",
      green: "border-green-200 dark:border-green-700 hover:border-green-300 dark:hover:border-green-600",
      yellow: "border-yellow-200 dark:border-yellow-700 hover:border-yellow-300 dark:hover:border-yellow-600",
    };
    return borderMap[color] || borderMap.blue;

  };

  return (
    <div
      ref={cardRef}
      className={`bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg border-2 ${getBorderClasses(
        certificate.color
      )} overflow-hidden transition-all duration-500 ease-out cursor-pointer group perspective-1000`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: "translateY(0) scale(1) rotateY(0deg)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Image Header */}
      <div className="relative h-40 sm:h-48 md:h-44 lg:h-48 xl:h-52 overflow-hidden">
        <img
          src={certificate.image}
          alt={certificate.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-115 group-hover:rotate-2"
          loading="lazy"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${getGradientClasses(
            certificate.color
          )} opacity-80 group-hover:opacity-70 transition-opacity duration-300`}
        ></div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"></div>
          <div
            className="absolute top-8 right-6 w-1 h-1 bg-white rounded-full animate-pulse"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 transform group-hover:translate-y-1 transition-transform duration-300">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 line-clamp-2 group-hover:text-gray-100 transition-colors duration-300">
            {certificate.title}
          </h3>
          <div className="flex items-center text-white text-xs sm:text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300">
            <Award className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 animate-pulse" />
            <span>Professional Certificate</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 md:p-6">
        <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 line-clamp-3 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
          {certificate.description}
        </p>

        {/* Stats */}
        <div className="flex justify-between items-center mb-4 sm:mb-6 p-2 sm:p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg group-hover:bg-gray-100 dark:group-hover:bg-gray-700 transition-colors duration-300">
          <div className="flex items-center text-xs sm:text-sm text-gray-600 dark:text-gray-300 group">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-blue-500 dark:text-blue-400 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-medium">{certificate.duration}</span>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-gray-600 dark:text-gray-300 group">
            <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-purple-500 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
            <span className="font-medium">{certificate.level}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={() => onPreview(certificate)}
            className="flex-1 flex items-center justify-center px-3 py-2 sm:px-4 sm:py-3 bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:-translate-y-1 text-xs sm:text-sm font-medium group"
          >
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 group-hover:scale-110 transition-transform duration-300" />
            Preview
          </button>

          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={() => onDownload(certificate)}
              className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-3 bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:-translate-y-1 text-xs sm:text-sm font-medium group"
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4 group-hover:animate-bounce" />
              <span className="hidden xs:inline ml-1 sm:ml-2">Download</span>
            </button>

            <button
              onClick={() => onShare(certificate)}
              className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-3 bg-purple-500 hover:bg-purple-600 dark:bg-purple-600 dark:hover:bg-purple-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:-translate-y-1 text-xs sm:text-sm font-medium group"
            >
              <Share2 className="w-3 h-3 sm:w-4 sm:h-4 group-hover:rotate-12 transition-transform duration-300" />
              <span className="hidden xs:inline ml-1 sm:ml-2">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateCard;