import { useEffect, useRef } from "react";
import { Award, Calendar, BarChart3, X } from "lucide-react";
import { gsap } from "gsap";

const CertificatePreview = ({ certificate, isOpen, onClose }) => {
  const modalRef = useRef(null);
  const certificateRef = useRef(null);

  useEffect(() => {
    if (isOpen && modalRef.current && certificateRef.current) {
      const tl = gsap.timeline();

      // Fade in backdrop with blur effect
      tl.fromTo(
        modalRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );

      // Scale in modal with bounce effect
      tl.fromTo(
        modalRef.current,
        { scale: 0.8, rotate: -5 },
        { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.2"
      );

      // Staggered certificate elements animation
      const elements = certificateRef.current.querySelectorAll(".cert-element");
      tl.fromTo(
        elements,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.4"
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 "
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-gray-900 rounded-lg sm:rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-2xl md:max-w-3xl lg:max-w-4xl max-h-[90vh] overflow-auto "
      // style={{height:"full"}}
      >
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
            Certificate Preview
          </h3>
          <button
            onClick={onClose}
            className="p-1 sm:p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all duration-200 group"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-300 group-hover:rotate-90 transition-transform duration-200" />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800" style={{ height: "100vh", width: "auto" }}>

          <div
            ref={certificateRef}
            className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 border-4 sm:border-8 border-double border-blue-300 dark:border-blue-500 rounded-lg p-4 sm:p-6 md:p-8 text-center shadow-inner relative z-100"

            style={{ height: "auto" }}
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-10 dark:opacity-5">
              <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full animate-pulse"></div>
              <div
                className="absolute bottom-10 right-10 w-16 h-16 bg-purple-400 rounded-full animate-bounce"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute top-1/2 right-20 w-12 h-12 bg-green-400 rounded-full animate-ping"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>

            {/* Header */}
            <div className="cert-element mb-4 sm:mb-6 md:mb-8 relative ">
              <div className="flex justify-center mb-2 sm:mb-4 group">
                <Award className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 dark:text-blue-300 mb-1 sm:mb-2 tracking-wide">
                CERTIFICATE
              </h1>
              <p className="text-base sm:text-lg text-blue-600 dark:text-blue-400 font-medium">
                OF COMPLETION
              </p>
            </div>

            {/* Recipient */}
            <div className="cert-element mb-4 sm:mb-6 md:mb-8 relative ">
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-1 sm:mb-2">
                This is to certify that
              </p>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2 sm:mb-4 border-b-2 border-blue-300 dark:border-blue-500 pb-1 sm:pb-2 inline-block hover:scale-105 transition-transform duration-300">
                Student Name
              </h2>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
                has successfully completed
              </p>
            </div>

            {/* Course Details */}
            <div className="cert-element mb-4 sm:mb-6 md:mb-8 relative ">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-300 mb-2 sm:mb-4 hover:text-blue-600 dark:hover:text-blue-200 transition-colors duration-300">
                {certificate?.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                {certificate?.description}
              </p>
            </div>

            {/* Course Info */}
            <div className="cert-element mb-4 sm:mb-6 md:mb-8 relative ">
              <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 md:gap-8 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center justify-center group">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  Duration: {certificate?.duration}
                </div>
                <div className="flex items-center justify-center group">
                  <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Level: {certificate?.level}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="cert-element relative ">
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 sm:gap-0">
                <div className="text-center sm:text-left group">
                  <div className="border-t-2 border-gray-400 dark:border-gray-500 pt-2 mb-1 sm:mb-2 w-24 sm:w-32 group-hover:border-blue-400 transition-colors duration-300">
                    <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-100">
                      John Doe
                    </p>
                    <p className="text-2xs sm:text-xs text-gray-600 dark:text-gray-400">
                      Director
                    </p>
                  </div>
                  <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400">
                    TechCorp Education
                  </p>
                </div>

                <div className="order-first sm:order-none group">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center mb-1 sm:mb-2 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400">
                    Official Seal
                  </p>
                </div>

                <div className="text-center sm:text-right">
                  <p className="text-xs sm:text-sm font-semibold mb-1 text-gray-800 dark:text-gray-100">
                    Certificate No.
                  </p>
                  <p className="text-2xs sm:text-xs text-gray-600 dark:text-gray-400">
                    TC-{certificate?.id}2024-{Math.floor(Math.random() * 1000)}
                  </p>
                  <p className="text-2xs sm:text-xs text-gray-500 dark:text-gray-400 mt-1 sm:mt-2">
                    Issued: {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;