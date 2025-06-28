import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Introduction = () => {
  const introRef = useRef(null);

  useEffect(() => {
    const intro = introRef.current;

    gsap.fromTo(
      intro.querySelector("h1"),
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    gsap.fromTo(
      intro.querySelectorAll("p"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.3,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <section
      ref={introRef}
      className="bg-gradient-to-r from-blue-500 rounded-xl to-purple-600 dark:from-blue-800 dark:to-purple-900 py-16 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      <div className="container mx-auto px-4 relative ">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Professional Certification Program
        </h1>
        <p className="text-xl md:text-2xl mb-6">
          Elevate your career with our industry-recognized certifications
        </p>
        <p className="text-lg md:text-xl max-w-3xl">
          Our certification programs are designed to validate your skills and
          knowledge in various domains, helping you stand out in today's
          competitive job market.
        </p>
      </div>
    </section>
  );
};

export default Introduction;