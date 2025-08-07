import { useState, useEffect, useRef } from "react";
import { Award } from "lucide-react";
import { gsap } from "gsap";
import CertificateCard from "./CertificateCard";
import CertificatePreview from "./CertificatePreview ";
import { certificatesData } from "./certificatesData";

const CertificateSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateHeader();
            gsap.delayedCall(0.4, animateCards);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateHeader = () => {
    if (headerRef.current) {
      const elements = headerRef.current.querySelectorAll(".header-element");
      gsap.fromTo(
        elements,
        { opacity: 0, y: -30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        }
      );
    }
  };

  const animateCards = () => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll(".certificate-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.9, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        }
      );
    }
  };

  const handlePreview = (cert) => {
    setSelectedCert(cert);
    setIsPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setTimeout(() => setSelectedCert(null), 300);
  };

  const handleDownload = (cert) => {
    const link = document.createElement("a");
    link.href = "#";
    link.download = `${cert.title.replace(/\s+/g, "_")}_Certificate.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert(`🎉 Certificate "${cert.title}" download started!`);
  };

  const handleShare = async (cert) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${cert.title} Certificate`,
          text: `Check out my ${cert.title} certificate!`,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("🔗 Certificate link copied to clipboard!");
    }
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 min-h-screen relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 dark:bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-400 dark:bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-400 dark:bg-pink-600 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative ">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="header-element inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4 sm:mb-6 group hover:scale-110 transition-transform duration-300">
              <Award className="w-5 h-5 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <h2 className="header-element text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-3 sm:mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Professional Certifications
            </h2>
            <p className="header-element text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Advance your career with industry-recognized certificates designed by
              experts and trusted by top companies worldwide.
            </p>
          </div>

          {/* Category-wise Scrollable Flex Sections */}
          {(() => {
            // Group certificates by category
            const grouped = certificatesData.reduce((acc, cert) => {
              acc[cert.category] = acc[cert.category] || [];
              acc[cert.category].push(cert);
              return acc;
            }, {});
            return Object.entries(grouped).map(([category, certs]) => (
              <div key={category} className="mb-10">
                <h3 className="text-lg sm:text-xl font-semibold text-blue-700 dark:text-blue-300 mb-3 capitalize pl-2 tracking-tight">{category} Certificates</h3>
                <div
                  ref={cardsRef}
                  className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto pb-2 pt-1 px-1 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-blue-100 dark:scrollbar-thumb-blue-400 dark:scrollbar-track-blue-900 rounded-lg hover:scrollbar-thumb-blue-700 transition-all duration-300"
                  style={{ WebkitOverflowScrolling: 'touch' }}
                >
                  {certs.map((cert) => (
                    <div key={cert.id} className="certificate-card min-w-[220px] max-w-xs sm:min-w-[300px] sm:max-w-sm md:min-w-[340px] md:max-w-md flex-shrink-0">
                      <CertificateCard
                        certificate={cert}
                        onPreview={handlePreview}
                        onDownload={handleDownload}
                        onShare={handleShare}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ));
          })()}
        </div>
      </section>

      {/* Certificate Preview Modal */}
      <CertificatePreview
        certificate={selectedCert}
        isOpen={isPreviewOpen}
        onClose={handleClosePreview}
      />
    </>
  );
};

export default CertificateSection;


